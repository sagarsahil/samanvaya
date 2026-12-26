import type { Metadata } from "next";
import Link from "next/link";

import { JourneyPhoto } from "@/components/journey-photo";
import { PageHero } from "@/components/page-hero";
import { TermLine } from "@/components/term-line";
import { getText } from "@/data/catalog";
import { getJourneyImage, images } from "@/data/images";
import { ideas } from "@/data/ideas";
import { journeyHref } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Journeys",
  description: "Guided journeys that follow one question through Indian writings across centuries.",
};

export default function JourneysPage() {
  return (
    <main>
      <PageHero
        image={images.lotus}
        kicker="Guided paths"
        title="Journeys"
        body="A text is one room. A journey is a path through several rooms. Each journey follows one question from hymn to Upanishad, from epic to school, from Sanskrit teaching to public devotion."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="kicker kicker-teal">How to travel</p>
          <h2 className="mt-2 font-serif text-3xl heading-section">Pick one question and walk it in order</h2>
          <p className="mt-3 text-ink-soft">
            Each journey has numbered stops. Read the stop, open the text if you want more, then
            continue. You can also jump to the map and look at the same connections as a floating graph.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {ideas.map((idea, index) => {
            const first = getText(idea.acrossTime[0]?.textSlug ?? "");
            const last = getText(idea.acrossTime[idea.acrossTime.length - 1]?.textSlug ?? "");
            const image = getJourneyImage(idea.slug);
            return (
              <Link
                key={idea.slug}
                href={journeyHref(idea.slug)}
                className="card overflow-hidden transition hover:border-teal"
              >
                <JourneyPhoto image={image} className="h-44" />
                <div className="p-6">
                  <p className="kicker kicker-teal">Journey {index + 1}</p>
                  <div className="mt-3">
                    <TermLine sanskrit={idea.sanskrit} iast={idea.iast} />
                  </div>
                  <h2 className="mt-3 font-serif text-3xl heading-journey">{idea.title}</h2>
                  <p className="mt-3 text-ink-soft">{idea.summary}</p>
                  <p className="mt-4 text-sm text-ink-soft">
                    {idea.acrossTime.length} stops
                    {first && last ? ` · ${first.title} to ${last.title}` : ""}
                  </p>
                  <p className="mt-4 text-sm font-medium text-teal">Begin this journey</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
