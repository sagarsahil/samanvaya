import type { Metadata } from "next";
import Link from "next/link";

import { glossary } from "@/data/glossary";

export const metadata: Metadata = {
  title: "Glossary",
  description: "Sanskrit terms with transliteration and plain English meanings.",
};

export default function GlossaryPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">Words to keep</p>
      <h1 className="mt-3 font-serif text-5xl">Glossary</h1>
      <p className="measure mt-4 text-lg leading-8 text-ink-soft">
        You do not need Hindi to use this site. Keep these words nearby. Each one is given in
        Devanagari, transliteration, and ordinary English.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {glossary.map((entry) => (
          <article
            key={entry.slug}
            id={entry.slug}
            className="scroll-mt-28 rounded-[1.5rem] border border-line bg-paper-raised p-5"
          >
            <p lang="sa" className="font-devanagari text-2xl">
              {entry.sanskrit}
            </p>
            <h2 className="mt-2 font-serif text-2xl">
              {entry.term}{" "}
              <span className="text-lg italic text-ink-soft">{entry.iast}</span>
            </h2>
            <p className="mt-3 text-ink-soft">{entry.meaning}</p>
            {entry.seeAlso ? (
              <Link
                href={
                  entry.seeAlso.type === "text"
                    ? `/texts/${entry.seeAlso.slug}/`
                    : `/ideas/${entry.seeAlso.slug}/`
                }
                className="mt-4 inline-block text-sm text-saffron-deep hover:underline"
              >
                Read more
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </main>
  );
}
