import Link from "next/link";

import { JourneyPhoto } from "@/components/journey-photo";
import { TermLine } from "@/components/term-line";
import { getJourneyImage, images } from "@/data/images";
import { ideas } from "@/data/ideas";
import { assetPath } from "@/lib/asset";
import { journeyHref } from "@/lib/routes";
import { siteTagline } from "@/lib/site";

const doors = [
  {
    href: "/map/",
    kicker: "See the whole",
    title: "Map",
    body: "Open the floating graph and look at writings and journeys from different perspectives.",
    tone: "indigo" as const,
  },
  {
    href: "/journeys/",
    kicker: "Walk a path",
    title: "Journeys",
    body: "Follow one question, such as dharma, the self, or bhakti, through numbered stops.",
    tone: "teal" as const,
  },
  {
    href: "/texts/",
    kicker: "Read a room",
    title: "Texts",
    body: "Start with a family page, then open a single writing for the question it is asking.",
    tone: "saffron" as const,
  },
];

const flow = [
  { href: "/texts/four-vedas/", label: "Heard", detail: "Vedas" },
  { href: "/texts/upanishads/", label: "Asked", detail: "Upanishads" },
  { href: "/texts/bhagavad-gita/", label: "Lived", detail: "Epics and Gita" },
  { href: "/texts/mahapuranas/", label: "Sung", detail: "Puranas" },
  { href: "/texts/six-darshanas/", label: "Argued", detail: "Darshanas" },
];

const shruti = [
  { href: "/texts/four-vedas/", label: "Four Vedas" },
  { href: "/texts/vedic-layers/", label: "Vedic layers" },
  { href: "/texts/upanishads/", label: "Upanishads" },
];

const smriti = [
  { href: "/texts/itihasa/", label: "Epics" },
  { href: "/texts/bhagavad-gita/", label: "Bhagavad Gita" },
  { href: "/texts/mahapuranas/", label: "Puranas" },
];

export default function HomePage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-line">
        <div
          className="absolute inset-0 bg-cover bg-[center_42%]"
          style={{ backgroundImage: `url(${assetPath(images.gangaSunrise.src)})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-white/88 sm:bg-transparent sm:bg-gradient-to-r sm:from-white sm:via-white/90 sm:to-white/42" />
        <div className="relative mx-auto grid max-w-6xl items-start gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-16">
          <div className="space-y-5">
            <p className="kicker">A learning map</p>
            <h1 className="font-serif text-5xl leading-[0.95] tracking-tight heading-page sm:text-7xl">
              Samanvaya
            </h1>
            <TermLine
              sanskrit="समन्वय"
              iast="samanvaya"
              english="bringing different strands into harmony"
            />
            <p className="max-w-xl text-xl leading-8 text-ink-soft">{siteTagline}</p>
            <p className="measure text-lg leading-8 text-ink-soft">
              An English-first guide to these writings. Each page keeps the original word, a simple
              pronunciation, and a plain explanation, then shows where later texts take it further.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/journeys/" className="btn btn-teal">
                Begin a journey
              </Link>
              <Link href="/map/" className="btn btn-primary">
                See the connections
              </Link>
              <Link href="/texts/vedic-layers/" className="btn btn-ghost">
                Begin the 5-minute orientation
              </Link>
            </div>
            <p className="text-xs text-ink-soft">
              Photo: {images.gangaSunrise.credit} · {images.gangaSunrise.license}
            </p>
          </div>

          <aside className="card self-start bg-white/94 p-3.5 sm:p-4">
            <p className="kicker kicker-indigo">Start here</p>
            <h2 className="mt-1.5 font-serif text-xl heading-section">Heard, then remembered</h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-lg bg-wash-saffron p-2.5">
                <p className="font-devanagari text-base text-ink">श्रुति</p>
                <p className="font-serif text-base heading-text">Shruti</p>
                <p className="text-[11px] text-ink-soft">What was heard</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {shruti.map((item) => (
                    <Link key={item.href} href={item.href} className="chip text-xs">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="rounded-lg bg-wash-indigo p-2.5">
                <p className="font-devanagari text-base text-ink">स्मृति</p>
                <p className="font-serif text-base heading-section">Smriti</p>
                <p className="text-[11px] text-ink-soft">What was remembered</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {smriti.map((item) => (
                    <Link key={item.href} href={item.href} className="chip text-xs">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-[11px] leading-4 text-ink-soft">
              Later writings argue, retell, and harmonize with that older root. Darshanas and related
              schools sit beside this map.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="kicker">Where to begin</p>
        <h2 className="mt-2 font-serif text-3xl heading-section sm:text-4xl">Three ways into the map</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {doors.map((door) => (
            <Link
              key={door.href}
              href={door.href}
              className="card p-6 transition hover:border-indigo"
            >
              <p
                className={`kicker ${
                  door.tone === "teal"
                    ? "kicker-teal"
                    : door.tone === "indigo"
                      ? "kicker-indigo"
                      : ""
                }`}
              >
                {door.kicker}
              </p>
              <h3
                className={`mt-3 font-serif text-3xl ${
                  door.tone === "teal"
                    ? "heading-journey"
                    : door.tone === "indigo"
                      ? "heading-section"
                      : "heading-text"
                }`}
              >
                {door.title}
              </h3>
              <p className="mt-3 text-ink-soft">{door.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-wash-indigo/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker">A visual path</p>
              <h2 className="mt-2 font-serif text-3xl heading-section sm:text-4xl">
                How the writings hand questions forward
              </h2>
            </div>
            <Link href="/texts/" className="text-sm text-saffron-deep hover:underline">
              All texts
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {flow.map((step, index) => (
              <Link key={step.href} href={step.href} className="card p-5 hover:border-saffron">
                <p className="text-sm text-saffron-deep">{index + 1}</p>
                <h3 className="mt-2 font-serif text-2xl heading-text">{step.label}</h3>
                <p className="mt-1 text-sm text-ink-soft">{step.detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-wash-teal/80">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="kicker kicker-teal">Journeys</p>
              <h2 className="font-serif text-3xl heading-section sm:text-4xl">
                Follow one question across time
              </h2>
            </div>
            <Link href="/journeys/" className="text-sm text-teal hover:underline">
              All journeys
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ideas.map((idea, index) => (
              <Link
                key={idea.slug}
                href={journeyHref(idea.slug)}
                className="card overflow-hidden hover:border-teal"
              >
                <JourneyPhoto image={getJourneyImage(idea.slug)} className="h-32" />
                <div className="px-5 py-5">
                  <p className="text-sm text-teal">
                    {index + 1} · {idea.acrossTime.length} stops
                  </p>
                  <p className="mt-2 font-devanagari text-lg">{idea.sanskrit}</p>
                  <h3 className="mt-2 font-serif text-2xl heading-journey">{idea.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
