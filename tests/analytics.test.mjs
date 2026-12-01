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
