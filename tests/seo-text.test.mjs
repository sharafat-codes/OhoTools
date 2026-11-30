// Run with `npm test`. Loads lib/seo-text.ts through the TypeScript compiler
// that is already a dev dependency, so no extra test tooling is needed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const source = readFileSync(new URL("../lib/seo-text.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
const mod = { exports: {} };
new Function("module", "exports", "require", outputText)(mod, mod.exports, require);
const { clampDescription, fitTitle, META_DESCRIPTION_MAX } = mod.exports;

test("short descriptions are returned unchanged (whitespace normalised)", () => {
  assert.equal(clampDescription("Merge PDFs  in your browser."), "Merge PDFs in your browser.");
});

test("long descriptions keep whole sentences that fit", () => {
  const first = "Free speech to text — transcribe your voice into text live using your browser's speech recognition, in multiple languages.";
  const out = clampDescription(`${first} No sign-up, nothing uploaded to us. A third sentence that would not fit anyway.`);
  assert.ok(out.length <= META_DESCRIPTION_MAX, `length ${out.length}`);
  assert.ok(out.startsWith(first));
  assert.ok(/[.!?]$/.test(out), "ends on a sentence boundary");
});

test("a single over-long sentence is cut at a word and gets an ellipsis", () => {
  const long = "word ".repeat(60).trim() + ".";
  const out = clampDescription(long);
  assert.ok(out.length <= META_DESCRIPTION_MAX);
  assert.ok(out.endsWith("…"));
  assert.ok(!out.includes("wor…"), "does not split a word");
});

test("a short lead sentence followed by a long one is not reduced to a stub", () => {
  const meme = "Free online meme generator. Upload an image, add classic top and bottom captions (or get AI caption ideas), pick a text size and color, and download — no watermark, nothing uploaded.";
  const out = clampDescription(meme);
  assert.ok(out.length <= META_DESCRIPTION_MAX, `length ${out.length}`);
  assert.ok(out.length >= META_DESCRIPTION_MAX * 0.6, `too short: ${out}`);
  assert.ok(out.startsWith("Free online meme generator. Upload an image"));
});

test("kept sentences are joined with a single space", () => {
  const out = clampDescription("Free online screen recorder. Record your screen, a window, or a tab with audio and your mic — right in your browser. " + "More text that will not fit. ".repeat(3));
  assert.ok(!out.includes("  "), JSON.stringify(out));
});

test("never exceeds the limit for any registry-like input", () => {
  for (let n = 100; n < 400; n += 7) {
    const text = ("Lorem ipsum dolor sit amet, consectetur. ".repeat(20)).slice(0, n);
    assert.ok(clampDescription(text).length <= META_DESCRIPTION_MAX);
  }
});

test("fitTitle keeps the template when it fits and goes absolute when it would be cut", () => {
  assert.equal(fitTitle("Compress PDF"), "Compress PDF");
  const long = "Anniversary Wishes: 60+ Messages to Write in a Card (Copy & Paste)";
  assert.deepEqual(fitTitle(long), { absolute: long });
});
