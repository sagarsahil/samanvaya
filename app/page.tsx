import Link from "next/link";

import { TermLine } from "@/components/term-line";
import { ideas } from "@/data/ideas";
import { texts } from "@/data/texts";
import { siteTagline } from "@/lib/site";

const startCards = [
  {
    href: "/timeline/",
    kicker: "Across centuries",
    title: "Walk the timeline",
    body: "See how hymns, forest teachings, epics, schools, and Puranas arrive in overlapping waves.",
  },
  {
    href: "/texts/",
    kicker: "The writings",
    title: "Open the texts",
    body: "Vedas, Upanishads, Gita, Puranas, and darshanas, each explained in plain English.",
  },
  {
    href: "/ideas/",
    kicker: "The threads",
    title: "Follow an idea",
    body: "Watch dharma, the self, karma, yoga, and bhakti change as later texts pick them up.",
  },
];

export default function HomePage() {
  const featuredTexts = texts.filter((text) =>
    ["four-vedas", "upanishads", "bhagavad-gita", "mahapuranas", "six-darshanas"].includes(
      text.slug,
    ),
  );

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.22em] text-saffron-deep">A learning map</p>
          <h1 className="font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">
            Samanvaya
          </h1>
          <TermLine
            sanskrit="समन्वय"
            iast="samanvaya"
            english="bringing different strands into harmony"
          />
          <p className="max-w-xl text-xl leading-8 text-ink-soft">{siteTagline}</p>
          <p className="measure text-lg leading-8 text-ink-soft">
            This site is for readers who want the Indian canon without needing Hindi first.
            Each page keeps the original word, a simple pronunciation, and an English explanation,
            then shows which later writings take that word further.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/texts/vedic-layers/"
              className="rounded-full bg-saffron px-5 py-3 text-sm font-medium text-white hover:bg-saffron-deep"
            >
              Begin the 5-minute orientation
            </Link>
            <Link
              href="/glossary/"
              className="rounded-full border border-line bg-paper-raised px-5 py-3 text-sm font-medium hover:border-saffron"
            >
              Open the glossary
            </Link>
          </div>
        </div>

        <aside className="rounded-[2rem] bg-indigo p-7 text-paper-raised shadow-[0_20px_60px_rgba(30,36,51,0.18)]">
          <p className="text-sm uppercase tracking-[0.18em] text-paper-raised/60">Start here</p>
          <h2 className="mt-3 font-serif text-3xl">Heard, then remembered</h2>
          <div className="mt-6 space-y-5 text-sm leading-7 text-paper-raised/80">
            <p>
              <span className="font-devanagari text-lg text-white">श्रुति</span>{" "}
              <span className="italic">Shruti</span> is what was heard: the Vedas and their inner
              layers, including the Upanishads.
            </p>
            <p>
              <span className="font-devanagari text-lg text-white">स्मृति</span>{" "}
              <span className="italic">Smriti</span> is what was remembered: epics, Gita, Puranas,
              and later teaching that interprets the older root.
            </p>
            <p>
              Later texts rarely erase earlier ones. They argue, retell, and harmonize. That work
              of connection is what this map is for.
            </p>
          </div>
        </aside>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 sm:px-6 md:grid-cols-3">
        {startCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-[1.75rem] border border-line bg-paper-raised p-6 transition hover:-translate-y-0.5 hover:border-saffron"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-saffron-deep">{card.kicker}</p>
            <h2 className="mt-3 font-serif text-3xl">{card.title}</h2>
            <p className="mt-3 text-ink-soft">{card.body}</p>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">Five doors</p>
            <h2 className="font-serif text-4xl">The main families</h2>
          </div>
          <Link href="/texts/" className="text-sm text-saffron-deep hover:underline">
            All texts
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredTexts.map((text) => (
            <Link
              key={text.slug}
              href={`/texts/${text.slug}/`}
              className="rounded-[1.75rem] border border-line bg-paper-raised p-6 hover:border-saffron"
            >
              <TermLine sanskrit={text.sanskrit} iast={text.iast} />
              <h3 className="mt-3 font-serif text-3xl">{text.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{text.era}</p>
              <p className="mt-3 text-ink-soft">{text.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">Idea threads</p>
          <h2 className="font-serif text-4xl">Follow one question across time</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ideas.map((idea) => (
            <Link
              key={idea.slug}
              href={`/ideas/${idea.slug}/`}
              className="rounded-3xl bg-indigo px-5 py-5 text-paper-raised hover:bg-indigo-soft"
            >
              <p className="font-devanagari text-lg">{idea.sanskrit}</p>
              <h3 className="mt-2 font-serif text-2xl">{idea.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
