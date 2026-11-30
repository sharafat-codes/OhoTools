// Pure helpers for <title> / meta description length. No imports, so the unit
// tests (tests/seo-text.test.mjs) can load this file without the app's aliases.

/** Google shows roughly 150–160 characters of a meta description. */
export const META_DESCRIPTION_MAX = 160;
/** Roughly what fits in a desktop result title before it is cut off. */
export const TITLE_MAX = 60;
/** Length of the root layout's title template suffix, " · OhoTool". */
export const TITLE_SUFFIX_LENGTH = " · OhoTool".length;

/**
 * Shortens a description to at most `max` characters without inventing or
 * cutting a sentence in half when it can be avoided: whole sentences are kept
 * while they fit; if even the first sentence is too long, it is cut at a word
 * boundary and ends with an ellipsis.
 */
export function clampDescription(text: string, max = META_DESCRIPTION_MAX): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;

  const sentences = t.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) ?? [t];
  let out = "";
  for (const s of sentences) {
    const next = (out + s).trim();
    if (next.length > max) break;
    out = next + " ";
  }
  out = out.trim();
  if (out) return out;

  const cut = t.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:—–-]+$/, "") + "…";
}

/**
 * Title for a page that normally gets the " · OhoTool" suffix: keeps the
 * suffix when the whole thing fits, otherwise returns an absolute title so
 * the meaningful words aren't the ones that get truncated.
 */
export function fitTitle(title: string): string | { absolute: string } {
  return title.length + TITLE_SUFFIX_LENGTH > TITLE_MAX ? { absolute: title } : title;
}
