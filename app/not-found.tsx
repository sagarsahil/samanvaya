import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">Missing page</p>
      <h1 className="mt-3 font-serif text-5xl">This thread is not on the map</h1>
      <p className="mt-4 text-lg text-ink-soft">
        The page may have moved, or the address may be incomplete.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-saffron px-5 py-3 text-sm font-medium text-white"
      >
        Return to the start
      </Link>
    </main>
  );
}
