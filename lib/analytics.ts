/**
 * What Google Analytics may see on ohotool.com.
 *
 * Several URLs here are personal or secret: /c/<code> is an access link to a
 * shared card (names, message, photo, address, phone numbers) whose page title
 * is the recipient's name, /card/<occasion>?d=… carries the whole card in the
 * URL, /f/<id>#<key> is a Send link with the file's decryption key in the
 * fragment, and reset/unsubscribe links carry tokens. GA records the URL,
 * title and referrer of every event by default, so every value handed to it
 * goes through sanitizeUrl() first. Same design as Invitify's lib/analytics.ts.
 *
 * No imports, so tests/analytics.test.mjs can load it directly.
 */

/** Generic title reported for shared cards and Send links. */
export const PRIVATE_PAGE_TITLE = "Shared link";

/** Query parameters that may reach GA: campaign attribution and tool search. */
const KEEP_LIST = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id", "gclid", "ref", "q"];
const KEEP_PARAMS = new Set(KEEP_LIST);

/** Path prefixes collapsed to the bare prefix: everything after is a secret. */
const COLLAPSE = ["/c", "/f"];

export type SafePage = { location: string; title?: string };

/** Returns `title` only when the page's real title must not be sent. */
export function sanitizeUrl(href: string): SafePage {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return { location: "" };
  }
  const path = url.pathname;

  for (const prefix of COLLAPSE) {
    if (path === prefix || path.startsWith(`${prefix}/`)) return { location: `${url.origin}${prefix}/`, title: PRIVATE_PAGE_TITLE };
  }
  if (path === "/card" || path.startsWith("/card/")) {
    const occasion = path.split("/")[2] ?? "";
    return { location: `${url.origin}/card/${occasion}`, title: PRIVATE_PAGE_TITLE };
  }

  const kept = new URLSearchParams();
  url.searchParams.forEach((value, key) => {
    if (KEEP_PARAMS.has(key)) kept.append(key, value);
  });
  const query = kept.toString();
  return { location: `${url.origin}${path}${query ? `?${query}` : ""}` };
}

/** Our own pages go through sanitizeUrl; another site keeps only origin + path. */
export function sanitizeReferrer(referrer: string, ownOrigin: string): string | undefined {
  if (!referrer) return undefined;
  let url: URL;
  try {
    url = new URL(referrer);
  } catch {
    return undefined;
  }
  if (url.origin === ownOrigin) return sanitizeUrl(referrer).location || undefined;
  return `${url.origin}${url.pathname}`;
}

/**
 * sanitizeUrl as ES5 source, for the inline bootstrap: GA's automatic events
 * (enhanced-measurement site search, scroll, the first page_view on some
 * setups) fire while gtag.js processes `config`, before React has run, so the
 * sanitized location must already be in the config. Returns {l, t?} (location,
 * title). tests/analytics.test.mjs checks it agrees with sanitizeUrl.
 */
export const INLINE_SANITIZER =
  "function(h){var u;try{u=new URL(h)}catch(e){return{l:''}}" +
  `var p=u.pathname,T=${JSON.stringify(PRIVATE_PAGE_TITLE)},C=${JSON.stringify(COLLAPSE)},K=${JSON.stringify(KEEP_LIST)};` +
  "for(var i=0;i<C.length;i++){if(p===C[i]||p.indexOf(C[i]+'/')===0)return{l:u.origin+C[i]+'/',t:T}}" +
  "if(p==='/card'||p.indexOf('/card/')===0)return{l:u.origin+'/card/'+(p.split('/')[2]||''),t:T};" +
  "var q=new URLSearchParams();u.searchParams.forEach(function(v,n){if(K.indexOf(n)>=0)q.append(n,v)});" +
  "var s=q.toString();return{l:u.origin+p+(s?'?'+s:'')}}";

/**
 * Inline JS that configures GA with sanitized page_location / page_referrer
 * (and page_title on private pages) and automatic page views off. Runs after
 * the consent defaults, before gtag.js loads.
 */
export function gaConfigScript(id: string): string {
  return (
    `var __gaSafe=${INLINE_SANITIZER};` +
    "var __gp=__gaSafe(location.href),__gr='';" +
    "if(document.referrer){try{var __ru=new URL(document.referrer);__gr=__ru.origin===location.origin?__gaSafe(document.referrer).l:__ru.origin+__ru.pathname}catch(e){}}" +
    "var __gs={page_location:__gp.l,page_referrer:__gr};if(__gp.t)__gs.page_title=__gp.t;" +
    "gtag('set',__gs);gtag('js',new Date());" +
    `gtag('config','${id}',Object.assign({send_page_view:false},__gs));`
  );
}
