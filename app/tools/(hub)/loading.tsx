import { RouteSkeleton } from "@/components/route-skeleton";

// Scoped to the (hub) route group on purpose: a loading.tsx one level up wraps
// every static child page in a Suspense boundary, which makes the prerendered
// HTML carry only this skeleton inside <main> and move the real content into a
// hidden streamed <div> — invisible to HTML-only readers (AI crawlers, reader
// modes). Only the dynamic hub needs the boundary, so its route can be
// prefetched from the header.
export default function Loading() {
  return <RouteSkeleton />;
}
