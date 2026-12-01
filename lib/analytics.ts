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
const KEEP_PARAMS = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id", "gclid", "ref", "q"]);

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

  if (path === "/c" || path.startsWith("/c/")) return { location: `${url.origin}/c/`, title: PRIVATE_PAGE_TITLE };
  if (path === "/f" || path.startsWith("/f/")) return { location: `${url.origin}/f/`, title: PRIVATE_PAGE_TITLE };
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
