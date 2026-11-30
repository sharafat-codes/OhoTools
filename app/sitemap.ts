import type { MetadataRoute } from "next";

import { devTools, categoryPages, isThinGeneratedTool } from "@/modules/tools/registry";
import { posts } from "@/modules/blog";
import { questionBankSlugs } from "@/modules/interview/questions";
import { SITE_URL as siteUrl } from "@/lib/site";

// lastmod is only worth sending when it is true: Google ignores it site-wide
// once it learns the dates are unreliable, and stamping every URL with the
// build time ("modified now", every deploy) is exactly that. So an entry gets
// a date only when the content carries a real one — a tool's `updated` (set
// when its copy is substantively revised) or a post's `date` — and otherwise
// omits lastmod, which the sitemap protocol allows.
function lastmod(date?: string): { lastModified?: Date } {
  return date ? { lastModified: new Date(date) } : {};
}

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryHubs: MetadataRoute.Sitemap = categoryPages.map((c) => ({
    url: `${siteUrl}/tools/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  // Generated unit-conversion / image-format pages are noindexed (thin,
  // templated), so they're excluded here too — a sitemap must not list them.
  const toolPages: MetadataRoute.Sitemap = devTools.filter((t) => !isThinGeneratedTool(t.slug)).map((t) => ({
    url: `${siteUrl}/tools/${t.slug}`,
    ...lastmod(t.updated),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    ...lastmod(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/tools`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/widgets`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/interview`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/resume-review`, changeFrequency: "weekly", priority: 0.8 },
    ...questionBankSlugs.map((slug) => ({
      url: `${siteUrl}/interview/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${siteUrl}/send`, ...lastmod("2026-11-30"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/pricing`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/developers`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/request-tool`, changeFrequency: "monthly", priority: 0.5 },
    ...categoryHubs,
    ...toolPages,
    { url: `${siteUrl}/blog`, ...lastmod(posts[0]?.date), changeFrequency: "weekly", priority: 0.7 },
    ...blogPages,
    // login/signup are noindexed (auth layout) — listing them contradicts that.
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/privacy`, ...lastmod("2026-11-30"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/refunds`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
