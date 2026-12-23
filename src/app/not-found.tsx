import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <div className="rounded-3xl border border-line bg-card px-5 py-20 text-center shadow-card sm:px-12">
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">This page isn&apos;t on the map.</h1>
        <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-ink px-5 font-medium text-card">
          Back home
        </Link>
      </div>
    </div>
  );
}
