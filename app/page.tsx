import Link from "next/link";

import { QuestionCard } from "@/components/question-card";
import { TermLine } from "@/components/term-line";
import { getIdea } from "@/data/catalog";
import { guideSteps } from "@/data/guide";
import { images } from "@/data/images";
import { assetPath } from "@/lib/asset";
import { siteTagline } from "@/lib/site";

const firstQuestions = ["rita-dharma", "atman-brahman", "karma-rebirth", "yoga-mind"]
  .map(getIdea)
  .filter(Boolean);

const flow = [
  { href: "/texts/four-vedas/", label: "Heard", detail: "Vedas", body: "Hymns and ritual ask what holds the world in order." },
  { href: "/texts/upanishads/", label: "Asked", detail: "Upanishads", body: "Teachers turn from the ritual to the self who performs it." },
  { href: "/texts/itihasa/", label: "Lived", detail: "Epics and Gita", body: "Stories test those teachings in families, duty and war." },
  { href: "/texts/mahapuranas/", label: "Sung", detail: "Puranas", body: "Devotion carries the ideas to a wider public." },
  { href: "/texts/six-darshanas/", label: "Argued", detail: "Darshanas", body: "Schools debate what it all means, and how we know." },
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
            <h1 className="font-serif text-5xl leading-[0.95] tracking-tight heading-page sm:text-7xl">
              Samanvaya
            </h1>
            <TermLine
              sanskrit="समन्वय"
              iast="samanvaya"
              english="bringing different strands into harmony"
            />
            <p className="max-w-xl font-serif text-2xl leading-9 text-ink">{siteTagline}</p>
            <p className="measure text-lg leading-8 text-ink-soft">
              The Vedas, Upanishads, epics, Gita, Puranas and schools of thought belong to one long
              conversation. This plain-English guide brings them together and shows how each one answers,
              retells or argues with the others.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/start/" className="btn btn-teal px-6 py-3.5 text-base">
                New here? Start here
              </Link>
              <Link href="/map/" className="btn btn-ghost px-6 py-3.5 text-base">
                See the connections
              </Link>
            </div>
            <p className="text-sm text-ink-soft">
              New to all this? The guide is {guideSteps.length} short pages. No background needed.
            </p>
            <p className="text-xs text-ink-soft">
              Photo: {images.gangaSunrise.credit} · {images.gangaSunrise.license}
            </p>
          </div>

          <aside className="card self-start bg-white/94 p-3.5 sm:p-4">
            <p className="kicker kicker-indigo">How the writings are related</p>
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

      <section className="border-b border-line bg-wash-indigo/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-serif text-3xl heading-section sm:text-4xl">
            How the writings hand questions forward
          </h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {flow.map((step, index) => (
              <li key={step.href}>
                <Link href={step.href} className="card block h-full p-5 transition hover:border-saffron">
                  <p className="text-sm text-saffron-deep">
                    {index + 1} · {step.detail}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl heading-text">{step.label}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-soft">{step.body}</p>
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/texts/" className="mt-6 inline-block text-saffron-deep hover:underline">
            See all the texts
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-serif text-3xl heading-section sm:text-4xl">Follow one question across time</h2>
        <p className="mt-2 text-ink-soft">
          Each journey connects five writings, so you can see how the answers change.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {firstQuestions.map((idea) => (
            <QuestionCard key={idea.slug} idea={idea} />
          ))}
        </div>
        <Link href="/journeys/" className="mt-6 inline-block text-teal hover:underline">
          See all the questions
        </Link>
      </section>
    </main>
  );
}
