import Link from "next/link";

// Rendered by notFound() in page.tsx so an unknown or deleted card link
// answers 404 rather than a 200 "soft 404".
export default function CardNotFound() {
  return (
    <main className="grid min-h-[100dvh] place-items-center bg-background p-8 text-center">
      <div className="max-w-sm">
        <h1 className="font-heading text-2xl font-semibold">Card not found</h1>
        <p className="mt-2 text-muted-foreground">
          This card link is incomplete, or the card was deleted by the person who made it.
        </p>
        <Link
          href="/tools/cards"
          className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Make your own
        </Link>
      </div>
    </main>
  );
}
