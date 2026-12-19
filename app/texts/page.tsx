import type { Metadata } from "next";
import Link from "next/link";

import { TermLine } from "@/components/term-line";
import { textKinds, texts } from "@/data/texts";

export const metadata: Metadata = {
  title: "Texts",
  description: "Vedas, Upanishads, epics, Gita, Puranas, darshanas, and related Indian schools.",
};

export default function TextsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">The writings</p>
      <h1 className="mt-3 font-serif text-5xl">Texts</h1>
      <p className="measure mt-4 text-lg leading-8 text-ink-soft">
        Start with a family page if you want the landscape. Open a single text when you want
        the question that writing is actually asking.
      </p>

      <div className="mt-12 space-y-12">
        {textKinds.map((group) => {
          const items = texts.filter((text) => text.kind === group.kind);
          if (items.length === 0) return null;
          return (
            <section key={group.kind} className="space-y-4">
              <h2 className="font-serif text-3xl">{group.label}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((text) => (
                  <Link
                    key={text.slug}
                    href={`/texts/${text.slug}/`}
                    className="rounded-[1.75rem] border border-line bg-paper-raised p-5 hover:border-saffron"
                  >
                    <TermLine sanskrit={text.sanskrit} iast={text.iast} />
                    <h3 className="mt-2 font-serif text-2xl">{text.title}</h3>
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
