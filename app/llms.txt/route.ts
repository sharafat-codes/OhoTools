import { toolCategories, categoryPages, categorySlugForName, getTool, isProOnlyTool, POPULAR_SLUGS, type DevTool } from "@/modules/tools/registry";
import { FREE_DAILY_AI_LIMIT } from "@/lib/plans";
import { posts } from "@/modules/blog";
import { SITE_URL as siteUrl, siteConfig } from "@/lib/site";
import { invitifyUrl } from "@/components/invitify-promo";

// llms.txt — a concise, curated map for AI crawlers (ChatGPT, Perplexity,
// Claude, AI Overviews). See https://llmstxt.org. Generated from the registry
// so it stays in sync as tools/categories/posts change.
export const dynamic = "force-static";

// Pricing facts an assistant would otherwise guess wrong: `pro` tools work
// free with limits, Pro-only tools (server conversions) don't work free at all.
function access(t: DevTool): string {
  if (isProOnlyTool(t.slug)) return " (Pro only)";
  if (t.pro) return " (free with limits; Pro removes them)";
  return "";
}

function item(t: DevTool): string {
  return `- [${t.name}](${siteUrl}/tools/${t.slug}): ${t.tagline}${access(t)}`;
}

export function GET() {
  const lines: string[] = [];

  lines.push(`# ${siteConfig.name}`);
  lines.push("");
  lines.push(`> ${siteConfig.tagline}`);
  lines.push("");
  lines.push(
    `OhoTool is a collection of online tools for PDFs, images, audio, video, text, developers, AI writing and QR codes, plus animated invitation and card makers. It is built and run by ${siteConfig.founder} (${siteUrl}/about).`,
  );
  lines.push("");
  lines.push("## Key facts");
  lines.push("- Most tools run entirely in the browser and need no account; each tool page states whether anything is sent to a server.");
  lines.push(`- AI tools need a free account. Free accounts get ${FREE_DAILY_AI_LIMIT} AI runs per day in total, shared across all AI tools, reset at midnight UTC. Text sent to AI tools goes to OpenAI.`);
  lines.push("- Office, HEIC, HTML and URL conversions run on a server through Cloudmersive and need OhoTool Pro.");
  lines.push("- Some PDF and image tools are free with limits (for example, Merge PDF combines up to 2 files and Compress PDF handles 1 file at a time on the free plan); Pro removes the limits.");
  lines.push("- Cards and invitations are free to make and share. When shared, the card is saved on OhoTool's server so its short link works; anyone with the link can open it. Cards shared without an account are deleted after 12 months without being opened.");
  lines.push(`- Pricing: ${siteUrl}/pricing. Privacy policy: ${siteUrl}/privacy.`);
  lines.push("");
  lines.push(
    "What people use most (Oct 2026): the animated invitation and card makers — wedding, birthday, engagement and anniversary invitations shared as one link on WhatsApp, with event details, RSVP and music. " +
      "For the full invitation experience — Nikah, Shaadi, Mehndi and Uzbek designs, photo designs, an invitation website with a schedule and gallery, and the RSVP guest list — the same engine runs Invitify at https://invitifycard.com.",
  );
  lines.push("");

  // Invitations first: it is what most visitors come for.
  lines.push("## Invitations & cards");
  for (const slug of ["wedding-invitation-maker", "birthday-card-maker", "engagement-invitation-maker", "anniversary-card-maker", "save-the-date-maker", "baby-shower-invitation-maker", "eid-card-maker", "diwali-card-maker"]) {
    const t = getTool(slug);
    if (t) lines.push(item(t));
  }
  lines.push(`- [Invitify — the full invitation studio](${invitifyUrl()}): more designs, your photo on the card, invitation website, RSVP guest list.`);
  lines.push("");

  // Featured tools (a curated list, not a usage ranking)
  lines.push("## Featured tools");
  for (const slug of POPULAR_SLUGS) {
    const t = getTool(slug);
    if (t) lines.push(item(t));
  }
  lines.push("");

  // Categories (with their tools)
  lines.push("## Categories");
  for (const cat of toolCategories) {
    const catSlug = categorySlugForName(cat.name);
    const href = catSlug ? `${siteUrl}/tools/${catSlug}` : `${siteUrl}/tools`;
    lines.push(`- [${cat.name}](${href}): ${cat.blurb}`);
  }
  lines.push("");

  // All tools grouped by category
  lines.push("## All tools");
  for (const cat of toolCategories) {
    lines.push(`### ${cat.name}`);
    for (const slug of cat.slugs) {
      const t = getTool(slug);
      if (t) lines.push(item(t));
    }
    lines.push("");
  }

  // Guides
  lines.push("## Guides");
  for (const p of posts) {
    lines.push(`- [${p.title}](${siteUrl}/blog/${p.slug})`);
  }
  lines.push("");

  // Hubs
  lines.push("## Optional");
  lines.push(`- [All tools](${siteUrl}/tools)`);
  lines.push(`- [Blog](${siteUrl}/blog)`);
  for (const c of categoryPages) {
    lines.push(`- [${c.seoTitle}](${siteUrl}/tools/${c.slug})`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
