import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchResults } from "@/components/search-results";

export const metadata: Metadata = {
  title: "Search",
  description: "Search texts, journeys, glossary terms, and timeline moments.",
};

export default function SearchPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="kicker">Find a thread</p>
      <h1 className="mt-3 font-serif text-5xl heading-page">Search</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-ink-soft">Loading search…</p>}>
          <SearchResults />
        </Suspense>
      </div>
    </main>
  );
}
