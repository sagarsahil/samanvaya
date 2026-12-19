import type { Metadata } from "next";
import Link from "next/link";

import { TermLine } from "@/components/term-line";
import { ideas } from "@/data/ideas";

export const metadata: Metadata = {
  title: "Ideas",
  description: "Idea threads that connect Indian texts across centuries.",
};

export default function IdeasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">The threads</p>
      <h1 className="mt-3 font-serif text-5xl">Ideas</h1>
      <p className="measure mt-4 text-lg leading-8 text-ink-soft">
        A text is one room. An idea is a hallway. These pages follow a question as it moves
        from hymn to Upanishad, from epic to school, from Sanskrit commentary to public devotion.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {ideas.map((idea) => (
          <Link
            key={idea.slug}
            href={`/ideas/${idea.slug}/`}
            className="rounded-[1.75rem] border border-line bg-paper-raised p-6 hover:border-saffron"
          >
            <TermLine sanskrit={idea.sanskrit} iast={idea.iast} />
            <h2 className="mt-3 font-serif text-3xl">{idea.title}</h2>
            <p className="mt-3 text-ink-soft">{idea.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
