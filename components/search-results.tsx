"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

import { searchCatalog } from "@/data/catalog";

const kindLabel = {
  text: "Text",
  idea: "Idea",
  glossary: "Glossary",
  timeline: "Timeline",
} as const;

export function SearchResults() {
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const [query, setQuery] = useState(initial);
  const results = useMemo(() => searchCatalog(query), [query]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = query.trim();
    const url = next ? `/search/?q=${encodeURIComponent(next)}` : "/search/";
    window.history.replaceState(null, "", url);
  }

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="search-page-input">
          Search the map
        </label>
        <input
          id="search-page-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try dharma, Gita, moksha, or Upanishad"
          className="w-full rounded-2xl border border-line bg-paper-raised px-4 py-3 outline-none ring-saffron/30 focus:ring-4"
        />
        <button
          type="submit"
          className="rounded-2xl bg-saffron px-5 py-3 text-sm font-medium text-white hover:bg-saffron-deep"
        >
          Search
        </button>
      </form>

      {query.trim() ? (
        <p className="text-sm text-ink-soft">
          {results.length} result{results.length === 1 ? "" : "s"} for “{query.trim()}”
        </p>
      ) : (
        <p className="text-ink-soft">Search works in English, transliteration, and many Sanskrit terms.</p>
      )}

      <ul className="space-y-3">
        {results.map((result) => (
          <li key={result.id}>
            <Link
              href={result.href}
              className="block rounded-3xl border border-line bg-paper-raised p-5 transition hover:border-saffron"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-saffron-deep">
                {kindLabel[result.kind]}
              </p>
              <h2 className="mt-1 font-serif text-2xl">{result.title}</h2>
              <p className="mt-2 text-ink-soft">{result.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
