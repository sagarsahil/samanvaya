import type { Metadata } from "next";
import Link from "next/link";

import { gitaVerseUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "How to read Samanvaya, and what this map does and does not claim.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">How to read this</p>
      <h1 className="mt-3 font-serif text-5xl">About</h1>
      <div className="mt-8 space-y-5 text-lg leading-8">
        <p>
          Samanvaya is a learning map of Indian philosophical writings. It is meant for curious
          readers, including people who do not read Hindi or Sanskrit. The original words stay
          visible, but the teaching voice is English.
        </p>
        <p>
          The first release is a curated canon, not a verse-by-verse encyclopedia. It covers the
          four Vedas, the inner Vedic layers, the principal Upanishads, the epics, the Gita,
          representative Puranas, the six darshanas, and related schools such as Buddhism, Jain
          philosophy, and Charvaka.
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
          Indian philosophy is not one voice. Vedanta schools disagree. Buddhists and Jains
          reject Vedic authority. Charvaka rejects the unseen. A good correlation does not flatten
          those differences. It shows where the questions meet.
        </p>
        <p>
          For a daily Bhagavad Gita verse with Sanskrit and English, visit{" "}
          <a href={gitaVerseUrl} className="text-saffron-deep underline">
            Gita Verse of the Day
          </a>
          . To begin here, walk the{" "}
          <Link href="/timeline/" className="text-saffron-deep underline">
            timeline
          </Link>{" "}
          or open{" "}
          <Link href="/texts/upanishads/" className="text-saffron-deep underline">
            the Upanishads
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
