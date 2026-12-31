import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { QuestionCard } from "@/components/question-card";
import { ideas } from "@/data/ideas";
import { images } from "@/data/images";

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
        body="Pick a question you care about. Each journey follows it through five writings and shows how the answers change."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-serif text-3xl heading-section">Good first journeys</h2>
          <p className="mt-2 max-w-2xl text-ink-soft">
            New to these writings? Start with one of these. Read the stops in order. Each page points you
            to the next.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ideas
              .filter((idea) => idea.goodFirst)
              .map((idea) => (
                <QuestionCard key={idea.slug} idea={idea} />
              ))}
          </div>
        </section>
        <section>
          <h2 className="font-serif text-3xl heading-section">More questions</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ideas
              .filter((idea) => !idea.goodFirst)
              .map((idea) => (
                <QuestionCard key={idea.slug} idea={idea} />
              ))}
          </div>
        </section>
      </div>
    </main>
  );
}
