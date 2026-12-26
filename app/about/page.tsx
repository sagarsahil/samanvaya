import type { Metadata } from "next";
import Link from "next/link";

import { imageCredits } from "@/data/images";
import { gitaVerseUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "How to read Samanvaya, and what this map does and does not claim.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="kicker">How to read this</p>
      <h1 className="mt-3 font-serif text-5xl heading-page">About</h1>
      <div className="mt-8 space-y-5 text-lg leading-8">
        <p>
          Samanvaya is a learning map of Indian philosophical writings. It is meant for curious
          readers, including people who do not read Hindi or Sanskrit. The original words stay
          visible, but the teaching voice is English.
        </p>
        <p>
          The first release is a curated set of writings, not a verse-by-verse encyclopedia. It
          covers the four Vedas, the inner Vedic layers, the principal Upanishads, the epics, the
          Gita, representative Puranas, the six darshanas, and related schools such as Buddhism,
          Jain philosophy, and Charvaka.
        </p>
        <p>
          <span className="font-devanagari text-xl">श्रुति</span> Shruti is what was heard: the Vedas
          and their inner layers, including the Upanishads.{" "}
          <span className="font-devanagari text-xl">स्मृति</span> Smriti is what was remembered:
          epics, Gita, Puranas, and later teaching that interprets the older root. Later texts rarely
          erase earlier ones. They argue, retell, and harmonize.
        </p>
        <p>
          Dates on this site are approximate scholarly ranges. Traditional accounts often speak
          in different registers: cosmic ages, sage lineages, or timeless revelation. Both kinds
          of memory matter. This map uses historical ranges so a newcomer can see sequence and
          overlap.
        </p>
        <p>
          Summaries and English renderings of short quoted lines are original educational
          writing. They are not reprints of modern copyrighted translations. Where a famous line
          appears, it is a short citation for study, not a substitute for a full text.
        </p>
        <p>
          Each text page has a <span className="font-medium text-ink">Read the text</span> card
          that opens a public-domain full text on another site. Those links name the translator
          and year. Older English can sound Victorian, and later scholars sometimes choose
          different words. Sanskrit, Pali, or Prakrit links are there for readers who want the
          original. Samanvaya does not host those full texts.
        </p>
        <p>
          Indian philosophy is not one voice. Vedanta schools disagree. Buddhists and Jains
          reject Vedic authority. Charvaka rejects the unseen. A good correlation does not flatten
          those differences. It shows where the questions meet.
        </p>
        <p>
          For a daily Bhagavad Gita verse with Sanskrit and English, visit{" "}
          <a
            href={gitaVerseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-saffron-deep underline"
          >
            Gita Verse of the Day
          </a>
          . To begin here, open the{" "}
          <Link href="/map/" className="text-indigo underline">
            knowledge graph
          </Link>
          , take a{" "}
          <Link href="/journeys/" className="text-teal underline">
            journey
          </Link>
          , walk the{" "}
          <Link href="/timeline/" className="text-saffron-deep underline">
            timeline
          </Link>
          , or read{" "}
          <Link href="/texts/upanishads/" className="text-saffron-deep underline">
            the Upanishads
          </Link>
          .
        </p>
      </div>

      <section className="card mt-12 bg-mist p-6">
        <h2 className="font-serif text-3xl heading-section">Photograph credits</h2>
        <p className="mt-3 text-ink-soft">
          Photographs come from Wikimedia Commons. Public-domain images are used as such.
          Creative Commons images are used with attribution, and the license is named beside
          each credit.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-ink-soft">
          {imageCredits.map((image) => (
            <li key={image.src}>
              <a href={image.source} className="text-saffron-deep underline">
                {image.alt}
              </a>
              {" · "}
              {image.credit} · {image.license}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
