import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { CookieConsent } from "@/components/cookie-consent";
import { ImpersonationBanner } from "@/components/impersonation-banner";

// Body / UI text — highly legible SaaS standard.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

// Headings — geometric display with a modern edge.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Monospace — used for code/tokens.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Brand wordmark — geometric, bold (Manrope). Used only for the "OhoTool" logo.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

import { SITE_URL as siteUrl } from "@/lib/site";
import { isLiveSite } from "@/lib/env";
import { TOOL_COUNT_LABEL } from "@/modules/tools/registry";

// Google Analytics 4 — injected only on the production deployment so local dev
// and Vercel preview traffic don't pollute the analytics property.
const GA_ID = "G-V5RLQLB88Y";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OhoTool — Free Online Tools for PDF, Images, Text & More",
    template: "%s · OhoTool",
  },
  description: `${TOOL_COUNT_LABEL} free online tools: make animated wedding invitations and cards, convert PDF & Word, compress images, OCR, and make QR codes. Most run in your browser, no sign-up.`,
  keywords: [
    "free online tools",
    "online tools",
    "pdf tools",
    "word to pdf",
    "pdf to word",
    "compress pdf",
    "image to text",
    "image converter",
    "json formatter",
    "qr code generator",
    "developer tools",
  ],
  authors: [{ name: "OhoTool" }],
  creator: "OhoTool",
  category: "technology",
  alternates: { canonical: "/" },
  // Google AdSense site verification/association (renders a <meta> in <head>).
  other: { "google-adsense-account": "ca-pub-9457374000076613" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "OhoTool",
    title: "OhoTool — Free Online Tools for PDF, Images, Text & More",
    description: `${TOOL_COUNT_LABEL} fast, private, browser-based tools: PDF & document converters, image tools, text utilities, calculators, developer tools, and QR codes. Free — no sign-up, nothing uploaded.`,
  },
  twitter: {
    card: "summary_large_image",
    title: "OhoTool — Free Online Tools for PDF, Images, Text & More",
    description: `${TOOL_COUNT_LABEL} fast, private, browser-based tools: PDF & document converters, image tools, text utilities, calculators, and developer tools. Free, no sign-up.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        {/* Impact.com site verification. Impact reads `value`, not `content`,
           which metadata.other can't emit, so the tag is written by hand. */}
        <meta name="impact-site-verification" {...{ value: "33e3745c-3305-42f4-8b2d-94823bb4d671" }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col"
      >
        {/* Google Consent Mode v2 — runs before AdSense/GA so ad & analytics
           cookies are gated by the user's choice. Default: denied in the
           EEA/UK/CH until the visitor accepts (see the cookie banner), granted
           elsewhere. A stored choice (oho_consent cookie) is honored on load. */}
        {/* Applies the last known sign-in state to <html> BEFORE the first paint,
           so a cached page never shows "Log in" to someone who is signed in.
           Same trick as a theme switcher. The value is written by useSession in
           components/plan-provider and is only a boolean + plan name — no token.
           Absent or unreadable storage falls back to the signed-out state, which
           is what the cached HTML already shows. */}
        <Script id="auth-hint" strategy="beforeInteractive">
          {`try{var v=localStorage.getItem('oho-auth');var a=!!(v&&JSON.parse(v).authed);document.documentElement.setAttribute('data-authed',a?'1':'0');}catch(e){}`}
        </Script>
        <Script id="consent-mode" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var EEA=["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
var G={ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'};
var D={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};
var m=document.cookie.match(/(?:^|;\\s*)oho_consent=(granted|denied)/);
if(m&&m[1]==='granted'){gtag('consent','default',G);}
else if(m&&m[1]==='denied'){gtag('consent','default',D);}
else{gtag('consent','default',Object.assign({},D,{region:EEA,wait_for_update:500}));gtag('consent','default',G);}
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);`}
        </Script>

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <CookieConsent />
          {/* Renders nothing unless an admin is logged in as someone else. */}
          <ImpersonationBanner />
        </ThemeProvider>
        {isLiveSite && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            {/* page_location drops the query and hash on /card/ (?d= is the
               whole card: names, message, photo, event details) and /f/ (the
               #fragment is the file's decryption key) so neither reaches GA. */}
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
var p=location.pathname;
gtag('config', '${GA_ID}', (p.indexOf('/card/')===0||p.indexOf('/f/')===0)?{page_location:location.origin+p}:{});`}
            </Script>
            {/* Google AdSense loader — server-rendered into <head> so the code
               snippet is a real tag (verification + reliable ad serving). Ad-free
               for Pro is enforced at the ad-unit level; keep Auto Ads OFF. */}
            <Script
              id="adsense"
              async
              src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9457374000076613"
              crossOrigin="anonymous"
              strategy="beforeInteractive"
            />
          </>
        )}
      </body>
    </html>
  );
}
