"use client";

import * as React from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

import { sanitizeReferrer, sanitizeUrl } from "@/lib/analytics";

type Gtag = (...args: unknown[]) => void;

/**
 * Loads gtag.js and sends one sanitized page_view per route. The consent-mode
 * bootstrap in the root layout has already defined window.gtag and configured
 * GA with send_page_view:false, so events queued here before gtag.js arrives
 * are delivered in order.
 *
 * `gtag('set', …)` makes the sanitized location/title/referrer apply to every
 * later event on the page too (scrolls, outbound clicks). In GA, "Page changes
 * based on browser history events" must stay OFF (Data streams → Enhanced
 * measurement → Page views → Show advanced settings), or GA would add its own
 * unsanitized page_view on each client-side navigation.
 */
export function GoogleAnalytics({ id }: { id: string }) {
  const pathname = usePathname();
  const previous = React.useRef<string | null>(null);

  React.useEffect(() => {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (!gtag) return;
    const page = sanitizeUrl(window.location.href);
    const referrer = previous.current ?? sanitizeReferrer(document.referrer, window.location.origin);
    gtag("set", {
      page_location: page.location,
      page_title: page.title ?? document.title,
      page_referrer: referrer ?? "",
    });
    gtag("event", "page_view");
    previous.current = page.location;
  }, [pathname]);

  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />;
}
