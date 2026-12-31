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

const families = [
  {
    sanskrit: "श्रुति",
    name: "Shruti",
    meaning: "“What was heard.” The oldest texts, passed on by memory and treated as revealed.",
    wash: "bg-wash-saffron",
    heading: "heading-text",
    texts: [
      { href: "/texts/four-vedas/", label: "Four Vedas", about: "Hymns, chants and ritual" },
      { href: "/texts/vedic-layers/", label: "Vedic layers", about: "The four parts of each Veda" },
      { href: "/texts/upanishads/", label: "Upanishads", about: "Dialogues on the self and reality" },
    ],
  },
  {
    sanskrit: "स्मृति",
    name: "Smriti",
    meaning: "“What was remembered.” Later texts that retell and explain those ideas through story.",
    wash: "bg-wash-indigo",
    heading: "heading-section",
    texts: [
      { href: "/texts/itihasa/", label: "Epics", about: "Ramayana and Mahabharata" },
      { href: "/texts/bhagavad-gita/", label: "Bhagavad Gita", about: "Krishna’s counsel before a battle" },
      { href: "/texts/mahapuranas/", label: "Puranas", about: "Stories of gods and the cosmos" },
    ],
  },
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
        <div className="relative mx-auto grid max-w-6xl items-start gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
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
              India’s great texts are often read one at a time, so it is easy to miss how they speak to
              each other. This site brings them together. See where an idea begins, how later texts
              retell it, and where they disagree, in plain English and with no background needed.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-3">
              <Link href="/start/" className="btn btn-teal px-6 py-4 text-base">
                New to this? Take the {guideSteps.length}-page guide
              </Link>
              <Link href="/map/" className="font-medium text-indigo underline-offset-4 hover:underline">
                See the connections →
              </Link>
            </div>
          </div>

          <aside className="card self-start bg-white/94 p-3.5 sm:p-4">
            <p className="kicker kicker-indigo">The texts this site brings together</p>
            <h2 className="mt-1.5 font-serif text-xl heading-section">Heard, then remembered</h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {families.map((family) => (
                <div key={family.name} className={`rounded-lg p-3 ${family.wash}`}>
                  <h3 className={`flex items-baseline gap-2 font-serif text-lg ${family.heading}`}>
                    {family.name}
                    <span lang="sa" className="font-devanagari text-base text-ink">
                      {family.sanskrit}
                    </span>
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-ink-soft">{family.meaning}</p>
                  <ul className="mt-2.5 space-y-1.5">
                    {family.texts.map((text) => (
                      <li key={text.href}>
                        <Link
                          href={text.href}
                          className="block rounded-md border border-line bg-white px-2.5 py-1.5 transition hover:border-saffron"
                        >
                          <span className="block text-sm font-medium text-ink">{text.label}</span>
                          <span className="block text-xs leading-5 text-ink-soft">{text.about}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-ink-soft">
              Alongside them are the{" "}
              <Link href="/texts/six-darshanas/" className="text-saffron-deep underline underline-offset-2">
                Darshanas
              </Link>
              , schools of philosophy that debate what it all means, and{" "}
              <Link href="/texts/#other-paths" className="text-saffron-deep underline underline-offset-2">
                Buddhist, Jain and skeptic thinkers
              </Link>{" "}
              who challenged it.
            </p>
          </aside>
          <p className="absolute bottom-4 left-4 text-xs text-ink-soft sm:left-6">
            Photo: {images.gangaSunrise.credit} · {images.gangaSunrise.license}
          </p>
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
