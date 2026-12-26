import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { TermLine } from "@/components/term-line";
import { images } from "@/data/images";
import { textKinds, texts } from "@/data/texts";

export const metadata: Metadata = {
  title: "Texts",
  description: "Vedas, Upanishads, epics, Gita, Puranas, darshanas, and related Indian schools.",
};

export default function TextsPage() {
  return (
    <main>
      <PageHero
        image={images.rigvedaManuscript}
        kicker="The writings"
        title="Texts"
        body="Start with a family page if you want the landscape. Open a single text when you want the question that writing is actually asking. Each text page also links to a public-domain full reading. Journeys then carry that question across later writings."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        {textKinds.map((group) => {
          const items = texts.filter((text) => text.kind === group.kind);
          if (items.length === 0) return null;
          return (
            <section key={group.kind} className="space-y-4">
              <h2 className="font-serif text-3xl heading-section">{group.label}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((text) => (
                  <Link
                    key={text.slug}
                    href={`/texts/${text.slug}/`}
                    className="card p-5 hover:border-saffron"
                  >
                    <TermLine sanskrit={text.sanskrit} iast={text.iast} />
                    <h3 className="mt-2 font-serif text-2xl heading-text">{text.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{text.era}</p>
                    <p className="mt-3 text-ink-soft">{text.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
