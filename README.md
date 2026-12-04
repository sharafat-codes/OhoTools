# OhoTool

**200+ free online tools in one place**, with AI features, a Pro plan and a developer API. Live at [ohotool.com](https://ohotool.com).

PDF, image, audio and video tools, converters, calculators, QR and barcode generators, AI writing tools, Chat with PDF, an AI mock interviewer and resume reviewer, encrypted file sharing and animated invitation cards. Most tools run entirely in the browser, so files never leave the user's device.

Built solo, from architecture to deployment.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React, TypeScript |
| UI | Tailwind CSS 4, shadcn/ui on Base UI, dark mode |
| Data | PostgreSQL on Supabase, Prisma 7 (`@prisma/adapter-pg`, pooled connection for serverless) |
| Auth | Better Auth (email + Google OAuth), admin roles and impersonation |
| Payments | Stripe, Paddle and Lemon Squeezy, plus Safepay and JazzCash for Pakistan |
| AI | OpenAI API (model set by env var), with per-user daily usage limits |
| In-browser processing | ffmpeg.wasm, qpdf-wasm, TensorFlow.js upscaler, @imgly background removal |
| Email | Resend |
| Hosting | Vercel (cron jobs in `vercel.json`) |

## Architecture

```
app/            routes: (auth) (dashboard) (files) (legal), tools/[slug], api/, admin/
modules/        one folder per feature: actions.ts + validations.ts + components/
                (tools, billing, api-keys, barcode, cards, cloud, history, admin, ...)
lib/            server-only services: auth, dal, prisma, plans, payments, ai, email
prisma/         schema.prisma + migrations
proxy.ts        Next.js 16 request proxy (replaces middleware.ts)
extension/      Chrome/Edge extension (Manifest V3) that launches the tools
tests/          node:test unit tests
```

Key decisions:

- **Tool registry.** Every tool is one entry in `modules/tools/registry.ts` (slug, category, icon, metadata). The sitemap, embeds and the extension's `/api/tools-index` are all generated from it, so adding a tool means adding one entry plus its component.
- **Two-layer auth.** `proxy.ts` does a fast, optimistic cookie check for redirects only. The real security boundary is the data access layer in `lib/dal.ts` (`requireUser`), which every protected page and Server Action calls. It is cached per render with React `cache()`.
- **Plans in one place.** `lib/plans.ts` holds client-safe plan metadata and gating helpers (Free / Pro / Business), shared by pricing cards, badges and server-side checks.
- **Payments that survive missed webhooks.** Webhooks (`app/api/webhooks/*`) are the source of truth. On return from checkout, `lib/*-sync.ts` also reconciles the plan straight from the provider, so Pro unlocks even if a webhook is slow. This sync can only upgrade; downgrades come from webhooks only.
- **Developer API (`/api/v1`).** Keys look like `oho_…` and are stored only as SHA-256 hashes. The UI shows just the prefix and last 4 characters, and usage is counted per key per month.
- **Cost control on AI.** AI routes are server-only, with input caps and daily usage rows (`AiUsage`, `InterviewUsage`) per user and plan.
- **Scheduled jobs.** Vercel cron purges expired file transfers, expires lapsed Pro passes and pings IndexNow.
- **Hardening.** The unused `/_next/image` optimizer is closed in `proxy.ts`, which removes the Next 16 SSRF and SVG attack surface.

## Data model (Prisma)

`User`, `Session`, `Account`, `Subscription`, `Payment`, `ApiKey`, `ApiUsage`, `QRCode`, `Barcode`, `DynamicLink` + `ScanLog` (dynamic QR with scan analytics), `Transfer` (encrypted file sharing), `Card` + `Rsvp` (animated invitations), `AiUsage`, `InterviewSession`, `FavoriteTool`, `ToolView`, `ToolRequest`, `Subscriber`.

## Run locally

```bash
cp .env.example .env     # DATABASE_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL at minimum
npm install              # runs prisma generate
npx prisma migrate dev
npm run dev              # http://localhost:3000
npm test                 # unit tests (node:test)
```

Payment, AI, email and Google keys are optional. Each feature switches itself off when its key is missing.

## How it was built

This project was built AI-first. About 330 of its ~390 commits were written with **Claude Code**. My role was the engineer's: deciding the architecture and data model, splitting work into small specified tasks, reviewing every change, and debugging and hardening the result (auth boundary, webhook reconciliation, key hashing, usage limits) before deploying.
