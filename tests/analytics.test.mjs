import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTs } from "./load-ts.mjs";

const { sanitizeUrl, sanitizeReferrer, PRIVATE_PAGE_TITLE } = loadTs("lib/analytics.ts");
const O = "https://ohotool.com";

test("a shared card's code never reaches GA, and its title is generic", () => {
  assert.deepEqual(sanitizeUrl(`${O}/c/Ab3xYz9`), { location: `${O}/c/`, title: PRIVATE_PAGE_TITLE });
});

test("an encoded /card/ link keeps only the occasion", () => {
  assert.deepEqual(sanitizeUrl(`${O}/card/wedding?d=eyJ0byI6IkFpc2hhIn0`), { location: `${O}/card/wedding`, title: PRIVATE_PAGE_TITLE });
});

test("a Send link loses its id and decryption key", () => {
  assert.deepEqual(sanitizeUrl(`${O}/f/clx123abc#k=SECRETKEY`), { location: `${O}/f/`, title: PRIVATE_PAGE_TITLE });
});

test("tokens are dropped; campaign and tool-search params kept", () => {
  assert.equal(sanitizeUrl(`${O}/reset-password?token=SECRET`).location, `${O}/reset-password`);
  assert.equal(sanitizeUrl(`${O}/unsubscribe?token=abc&email=a@b.com`).location, `${O}/unsubscribe`);
  assert.equal(sanitizeUrl(`${O}/tools?q=pdf&utm_source=chatgpt.com&x=1`).location, `${O}/tools?q=pdf&utm_source=chatgpt.com`);
  assert.equal(sanitizeUrl(`${O}/tools/compress-pdf`).title, undefined);
});

test("referrers are sanitized the same way", () => {
  assert.equal(sanitizeReferrer(`${O}/c/Ab3xYz9`, O), `${O}/c/`);
  assert.equal(sanitizeReferrer("https://chatgpt.com/c/123?x=y", O), "https://chatgpt.com/c/123");
  assert.equal(sanitizeReferrer("", O), undefined);
});

const { INLINE_SANITIZER, gaConfigScript } = loadTs("lib/analytics.ts");
const SAMPLES = [
  `${O}/c/Ab3xYz9`, `${O}/c`, `${O}/f/clx123#k=KEY`, `${O}/card/wedding?d=eyJ0byI6IkEifQ`, `${O}/card`,
  `${O}/reset-password?token=SECRET`, `${O}/tools?q=pdf&x=1`, `${O}/tools/compress-pdf?utm_source=chatgpt.com&foo=bar`,
  `${O}/`, `${O}/blog/what-is-a-good-cps#faq`, `${O}/cards-and-more`, `${O}/fx`, "not a url",
];

test("the inline (pre-React) sanitizer agrees with sanitizeUrl on every sample", () => {
  const inline = new Function(`return ${INLINE_SANITIZER}`)();
  for (const href of SAMPLES) {
    const a = sanitizeUrl(href);
    const b = inline(href);
    assert.equal(b.l, a.location, href);
    assert.equal(b.t, a.title, href);
  }
});

test("gaConfigScript sets the sanitized location before config, with page views off", () => {
  const calls = [];
  const run = new Function("location", "document", "gtag", gaConfigScript("G-TEST"));
  run({ href: `${O}/f/clx123#k=KEY`, origin: O }, { referrer: `${O}/c/Ab3xYz9` }, (...a) => calls.push(a));
  const set = calls.find((c) => c[0] === "set");
  const config = calls.find((c) => c[0] === "config");
  assert.deepEqual(set[1], { page_location: `${O}/f/`, page_referrer: `${O}/c/`, page_title: PRIVATE_PAGE_TITLE });
  assert.equal(config[1], "G-TEST");
  assert.equal(config[2].send_page_view, false);
  assert.equal(config[2].page_location, `${O}/f/`);
  assert.ok(calls.indexOf(set) < calls.indexOf(config));
  assert.ok(!JSON.stringify(calls).includes("KEY") && !JSON.stringify(calls).includes("Ab3xYz9"));
});
