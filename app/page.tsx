import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  LayersIcon,
  TerminalIcon,
  ZapIcon,
  ShieldCheckIcon,
  SparklesIcon,
  FileTextIcon,
  QrCodeIcon,
  SendIcon,
  Code2Icon,
  HeartIcon,
  type LucideIcon,
} from "lucide-react";

import { getCurrentUser } from "@/lib/dal";
import { qrToSvgString } from "@/modules/qr/render";
import { PLANS } from "@/lib/plans";
import {
  devTools,
  getTool,
  toolCategories,
  categorySlugForName,
  TOOL_COUNT_LABEL,
} from "@/modules/tools/registry";
import { categoryIcon } from "@/modules/tools/category-icons";
import { SITE_URL as siteUrl, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/modules/marketing/components/site-header";
import { PASS_DAYS, PASS_PRICE, isPaddlePassOffered } from "@/lib/pro-pass";
import { SiteFooter } from "@/modules/marketing/components/site-footer";

// The card makers are what most visitors come for (83% of tool views in
// Oct 2026, the wedding maker alone 63%), so they lead the hero.
const CARD_TILES = [
  { slug: "wedding-invitation-maker", label: "Wedding invitation" },
  { slug: "birthday-card-maker", label: "Birthday card" },
  { slug: "engagement-invitation-maker", label: "Engagement invitation" },
  { slug: "anniversary-card-maker", label: "Anniversary card" },
];

// High-intent tools surfaced on the homepage — deep links that also spread
// internal-link equity to the pages we most want to rank.
const HERO_TILES = [
  "word-to-pdf",
  "image-to-text",
  "ai-summarizer",
  "merge-pdf",
  "qr-code",
  "compress-image",
];

// Ordered by real use (tool_view, Oct 2026).
const POPULAR = [
  "wedding-invitation-maker",
  "birthday-card-maker",
  "engagement-invitation-maker",
  "anniversary-card-maker",
  "qr-code",
  "ai-summarizer",
  "word-to-pdf",
  "image-to-text",
  "compress-image",
  "merge-pdf",
  "image-converter",
  "pdf-to-word",
];

const faqs = [
  {
    q: "Are OhoTool's tools really free?",
    a: `Most of our ${TOOL_COUNT_LABEL} tools are free and unlimited, with no sign-up. The AI tools include a free daily allowance, and Pro unlocks unlimited AI, advanced Office↔PDF conversions, dynamic QR analytics, and more.`,
  },
  {
    q: "Do I need an account to use the tools?",
    a: "No. Every tool works instantly in your browser without an account. You only sign in if you want to save your work or use Pro features.",
  },
  {
    q: "Is my data uploaded to a server?",
    a: "For most tools, no — they run entirely in your browser, so your files never leave your device. A few advanced conversions are processed securely on our server and deleted immediately afterward.",
  },
  {
    q: "What file conversions do you support?",
    a: "Word, PowerPoint, and Excel to PDF; PDF to Word and PowerPoint; CSV↔Excel; HTML to PDF; images to and from PDF; HEIC to JPG/PNG; image conversion, compression, and editing; image-to-text (OCR); audio and video conversion; and Markdown/HTML/code conversions — among many others.",
  },
  {
    q: "What do I get with Pro?",
    a: "Unlimited AI writing tools, advanced document conversions (Office↔PDF, CSV↔Excel, and more), dynamic QR codes with scan analytics and branding, bulk generation, and an API.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely — manage or cancel your subscription in one click from the billing portal. No emails, no hassle.",
  },
];

export default async function Home() {
  const user = await getCurrentUser();

  const brandedQr = qrToSvgString({
    data: siteUrl,
    fgColor: siteConfig.brand.gradientFrom,
    fgColor2: siteConfig.brand.gradientTo,
    gradient: true,
    bgColor: "#ffffff",
    moduleStyle: "rounded",
    size: 220,
    margin: 1,
    ecLevel: "M",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "OhoTool",
        alternateName: "OhoTools",
        url: siteUrl,
        logo: `${siteUrl}/logo-icon.png`,
        slogan: siteConfig.tagline,
        foundingDate: "2026",
        description: `OhoTool is a platform of ${TOOL_COUNT_LABEL} online tools for PDF, images, audio, video, text, developers, AI writing, and QR codes, plus animated invitation and card makers. Most tools are free and run in the browser without sign-up; the AI tools need a free account, and some converters need Pro.`,
        founder: { "@type": "Person", name: siteConfig.founder },
        sameAs: [siteConfig.social.linkedin, siteConfig.social.facebook],
        knowsAbout: [
          "PDF tools",
          "PDF to Word conversion",
          "Image conversion and compression",
          "Background removal",
          "Optical character recognition (OCR)",
          "AI writing tools",
          "Chat with PDF",
          "QR code generation",
          "Wedding invitations and greeting cards",
          "Unit conversion",
          "Developer tools",
          "File compression",
          "Audio and video conversion",
        ],
      },
      {
        "@type": "WebSite",
        name: "OhoTool",
        url: siteUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/tools?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "OhoTool",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        url: siteUrl,
        description: `${TOOL_COUNT_LABEL} free online tools — PDF & document converters, AI writing tools, image, audio & video tools, text utilities, calculators, developer tools, and QR codes.`,
        offers: PLANS.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: String(p.price),
          priceCurrency: "USD",
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-40 h-96 bg-[radial-gradient(60%_60%_at_50%_0%,var(--color-primary)/8%,transparent)]"
          />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
            <div className="flex flex-col items-start">
              <Link
                href="/tools/wedding-invitation-maker"
                className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/15"
              >
                <HeartIcon className="size-3.5" />
                Most popular: animated wedding invitations
                <ArrowRightIcon className="size-3" />
              </Link>
              <h1 className="font-heading text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
                Every online tool you need, in one place.
              </h1>
              <p className="mt-6 max-w-lg text-pretty text-lg text-muted-foreground">
                Make animated wedding invitations and cards, convert PDFs, edit
                images, write with AI, wrangle text and code, and generate QR
                codes.{" "}
                {devTools.length} fast tools — no sign-up, and most run right in
                your browser.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" render={<Link href="/tools" />}>
                  Explore all tools
                  <ArrowRightIcon />
                </Button>
                {/* Most visitors come to make an invitation, not an account. */}
                <Button size="lg" variant="outline" render={<Link href="/tools/cards" />}>
                  <HeartIcon className="text-pink-600 dark:text-pink-400" />
                  Make an invitation
                </Button>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Free forever · No credit card · Runs in your browser
              </p>
            </div>

            {/* Tools wall — a taste of the breadth, each tile a real tool */}
            <div className="lg:justify-self-end">
              <div className="w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-sm">
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Invitations &amp; cards</span>
                  <Link href="/tools/cards" className="text-xs font-medium text-primary hover:underline">All cards →</Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {CARD_TILES.map(({ slug, label }) => {
                    const t = getTool(slug);
                    if (!t) return null;
                    const TIcon = t.icon;
                    return (
                      <Link
                        key={slug}
                        href={`/tools/${slug}`}
                        className="group flex items-center gap-2.5 rounded-xl border border-pink-500/25 bg-gradient-to-br from-pink-500/10 to-fuchsia-500/5 p-3 transition-colors hover:border-pink-500/50"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white">
                          <TIcon className="size-4.5" />
                        </span>
                        <span className="text-xs font-semibold leading-tight">{label}</span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mb-2.5 mt-4 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Popular tools</div>
                <div className="grid auto-rows-fr grid-cols-3 gap-3">
                  {HERO_TILES.map((slug) => {
                    const t = getTool(slug);
                    if (!t) return null;
                    const TIcon = t.icon;
                    return (
                      <Link
                        key={slug}
                        href={`/tools/${slug}`}
                        className="group flex h-full flex-col items-center gap-2 rounded-xl border border-border/60 bg-background p-3 text-center transition-colors hover:border-primary/40 hover:bg-muted/40"
                      >
                        <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                          <TIcon className="size-4.5" />
                        </span>
                        <span className="text-[11px] font-medium leading-tight text-muted-foreground group-hover:text-foreground">
                          {t.name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <Link
                  href="/tools"
                  className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-muted/60 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                >
                  + {devTools.length - HERO_TILES.length - CARD_TILES.length} more tools
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Trust strip */}
          <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border/60 bg-muted/20 px-6 py-5 text-center sm:grid-cols-4">
              {[
                { value: `${devTools.length}`, label: "Tools" },
                { value: `${toolCategories.length}`, label: "Categories" },
                { value: "100%", label: "Private by default" },
                { value: "$0", label: "To get started" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-2xl font-semibold">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-t border-border/60 bg-muted/20 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Browse by category"
              title="A tool for every job"
              subtitle="Organized into clear categories so you can find what you need in seconds."
            />
            <div className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {toolCategories.map((cat) => {
                const CIcon = categoryIcon(cat.name);
                const catSlug = categorySlugForName(cat.name);
                return (
                  <Link
                    key={cat.name}
                    href={catSlug ? `/tools/${catSlug}` : "/tools"}
                    className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                        <CIcon className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-heading font-medium">{cat.name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {cat.slugs.length} tools
                        </p>
                      </div>
                      <ArrowRightIcon className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{cat.blurb}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Popular tools */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Popular tools"
              title="What people use most"
              subtitle="The go-to tools our visitors reach for every day."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {POPULAR.map((slug) => {
                const t = getTool(slug);
                if (!t) return null;
                const TIcon = t.icon;
                return (
                  <Link key={slug} href={`/tools/${slug}`} className="group">
                    <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                        <TIcon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-heading font-medium">
                          {t.name}
                          {/* keeps the link text "Word to PDF Pro", not "Word to PDFPro" */}
                          {" "}
                          {t.pro && (
                            <Badge variant="secondary" className="border-primary/30 bg-primary/10 text-primary px-1.5 py-0 text-[10px]">
                              Pro
                            </Badge>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{t.tagline}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="mt-8 flex flex-col items-center gap-2">
              <Button variant="outline" render={<Link href="/tools" />}>
                See all {devTools.length} tools
                <ArrowRightIcon />
              </Button>
              <p className="text-sm text-muted-foreground">
                Don&apos;t see what you need?{" "}
                <Link href="/request-tool" className="font-medium text-primary hover:underline">
                  Request a tool →
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Why OhoTool */}
        <section className="border-t border-border/60 bg-muted/20 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Why OhoTool"
              title="Fast, private, and genuinely free"
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <FeatureCard
                icon={ShieldCheckIcon}
                title="Private by default"
                body="Most tools run entirely in your browser — your files never leave your device."
              />
              <FeatureCard
                icon={ZapIcon}
                title="Instant, no sign-up"
                body="Open a tool and use it. No account, no install, no waiting."
              />
              <FeatureCard
                icon={SparklesIcon}
                title="Free & unlimited"
                body="The full core toolkit is free, with no usage caps."
              />
              <FeatureCard
                icon={LayersIcon}
                title="Always growing"
                body="New tools and features ship regularly — this is just the start."
              />
            </div>
          </div>
        </section>

        {/* Send a file + Embeddable widgets — two secondary CTAs, side by side */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-5xl gap-4 px-4 sm:grid-cols-2 sm:px-6">
            {/* Send a file */}
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <SendIcon className="size-5" />
              </span>
              <div className="flex-1">
                <h2 className="font-heading text-lg font-semibold tracking-tight">Need to send a file?</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Share any file with a private, end-to-end encrypted link — free, no sign-up, and it
                  expires after up to 24 hours (up to 7 days with Pro).
                </p>
              </div>
              <Button className="w-fit" render={<Link href="/send" />}>
                Send a file
                <ArrowRightIcon />
              </Button>
            </div>

            {/* Embeddable widgets — surface the backlink engine, not just in the footer */}
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Code2Icon className="size-5" />
              </span>
              <div className="flex-1">
                <h2 className="font-heading text-lg font-semibold tracking-tight">Add our tools to your site — free</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Embed any calculator, generator, or converter on your blog or website with one line
                  of code. No sign-up, always free.
                </p>
              </div>
              <Button variant="outline" className="w-fit" render={<Link href="/widgets" />}>
                Browse widgets
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        </section>

        {/* Pro */}
        <section id="pro" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="OhoTool Pro"
              title="Level up when you need more"
              subtitle="Everything free, plus unlimited AI writing tools, advanced document conversions, dynamic QR codes with analytics, and an API."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-6">
              <FeatureCard
                className="md:col-span-3"
                icon={SparklesIcon}
                title="Unlimited AI tools"
                body="Summarize, paraphrase, humanize, translate, write emails, and 20+ more. Everyone gets a free daily allowance — Pro removes the cap."
              >
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["Summarizer", "Paraphraser", "Humanizer", "Translator", "Grammar", "Email writer", "Chat with PDF"].map((x) => (
                    <span
                      key={x}
                      className="rounded-md border border-border bg-background px-2 py-1 text-xs text-muted-foreground"
                    >
                      {x}
                    </span>
                  ))}
                </div>
              </FeatureCard>
              <FeatureCard
                className="md:col-span-3"
                icon={ZapIcon}
                title="Dynamic QR + scan analytics"
                body="Point a printed code anywhere, then re-point it whenever you want. Track scans over time, by device and referrer."
              >
                <AnalyticsMock />
              </FeatureCard>
              <FeatureCard
                className="md:col-span-2"
                icon={FileTextIcon}
                title="Advanced conversions"
                body="Office↔PDF, CSV↔Excel, PDF→PowerPoint, and more — processed on our server."
              />
              <FeatureCard
                className="md:col-span-2"
                icon={QrCodeIcon}
                title="On-brand QR codes"
                body="Logo, colors, gradients, and shapes. Export PNG, SVG, or PDF."
              >
                <div
                  className="mx-auto mt-2 w-full max-w-32 [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: brandedQr }}
                />
              </FeatureCard>
              <FeatureCard
                className="md:col-span-2"
                icon={TerminalIcon}
                title="Automate with the API"
                body="Generate codes programmatically with a simple REST endpoint."
              >
                <pre className="mt-2 min-w-0 max-w-full overflow-x-auto rounded-lg bg-foreground/90 p-3 text-xs text-background">
                  <code className="font-mono">{`curl -H "Authorization: Bearer oho_…" \\
  "${siteUrl}/api/v1/qr?data=hello" \\
  --output qr.png`}</code>
                </pre>
              </FeatureCard>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 border-t border-border/60 bg-muted/20 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Pricing"
              title="Simple, honest pricing"
              subtitle="Start free. Upgrade when you need branding, analytics, and automation."
            />
            <div className="mx-auto mt-12 grid max-w-2xl gap-4 sm:grid-cols-2">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    "relative flex flex-col rounded-xl border border-border bg-card p-6",
                    plan.popular && "border-primary/40 ring-2 ring-primary/20",
                  )}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-2.5 left-6">Most popular</Badge>
                  )}
                  <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-heading text-4xl font-semibold">${plan.price}</span>
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
                  <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-6"
                    variant={plan.popular ? "default" : "outline"}
                    render={<Link href={user ? "/dashboard/billing" : "/signup"} />}
                  >
                    {plan.price === 0 ? "Get started free" : `Choose ${plan.name}`}
                  </Button>
                  {plan.price > 0 && isPaddlePassOffered && (
                    <p className="mt-2.5 text-center text-xs text-muted-foreground">
                      Or {PASS_PRICE ? `${PASS_PRICE} ` : ""}once for {PASS_DAYS} days — nothing renews.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
            <SectionHeading eyebrow="FAQ" title="Questions, answered" />
            <div className="mt-10 flex flex-col gap-3">
              {faqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-border bg-card p-4 [&_summary]:cursor-pointer"
                >
                  <summary className="flex items-center justify-between font-medium marker:content-none">
                    {item.q}
                    <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/60 py-20 sm:py-28">
          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
            <div className="flex flex-col items-center rounded-3xl border border-border bg-card px-6 py-14 text-center">
              <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Pick a tool and get going
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                {devTools.length} free tools, ready in your browser. Upgrade
                anytime for QR analytics, advanced conversions, and the API.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" render={<Link href="/tools" />}>
                  Explore all tools
                  <ArrowRightIcon />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href={user ? "/dashboard" : "/signup"} />}
                >
                  {user ? "Go to dashboard" : "Create free account"}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium text-primary">{eyebrow}</p>
      <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
  className,
  children,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col rounded-xl border border-border bg-card p-5", className)}>
      <div className="mb-3 grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4.5" />
      </div>
      <h3 className="font-heading font-medium">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      {children}
    </div>
  );
}

function AnalyticsMock() {
  const bars = [30, 45, 38, 60, 52, 78, 66, 90, 72, 84, 58, 95];
  return (
    <div className="mt-4 rounded-lg border border-border bg-background p-4">
      <div className="mb-3 grid grid-cols-3 gap-3">
        {[
          { label: "Scans", value: "1,204" },
          { label: "This week", value: "312" },
          { label: "Countries", value: "18" },
        ].map((s) => (
          <div key={s.label}>
            <div className="font-heading text-lg font-semibold leading-none">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="flex h-20 items-end gap-1">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-primary/80" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
