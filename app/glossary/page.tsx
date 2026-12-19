import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { glossary } from "@/data/glossary";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Glossary",
  description: "Sanskrit terms with transliteration and plain English meanings.",
};

export default function GlossaryPage() {
  return (
    <main>
      <PageHero
        image={images.palmLeaf}
        kicker="Words to keep"
        title="Glossary"
        body="You do not need Hindi to use this site. Keep these words nearby. Each one is given in Devanagari, transliteration, and ordinary English."
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-2">
        {glossary.map((entry) => (
          <article
            key={entry.slug}
            id={entry.slug}
            className="card scroll-mt-28 p-5"
          >
            <p lang="sa" className="font-devanagari text-2xl">
              {entry.sanskrit}
            </p>
            <h2 className="mt-2 font-serif text-2xl heading-section">
              {entry.term}{" "}
              <span className="text-lg italic text-ink-soft">{entry.iast}</span>
            </h2>
            <p className="mt-3 text-ink-soft">{entry.meaning}</p>
            {entry.seeAlso ? (
              <Link
                href={
                  entry.seeAlso.type === "text"
                    ? `/texts/${entry.seeAlso.slug}/`
                    : `/journeys/${entry.seeAlso.slug}/`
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
