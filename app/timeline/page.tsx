import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { getIdea, getText } from "@/data/catalog";
import { images } from "@/data/images";
import { timeline } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Timeline",
  description: "A visual timeline of Indian philosophical writings, from the Rigveda to bhakti poetry.",
};

export default function TimelinePage() {
  return (
    <main>
      <PageHero
        image={images.varanasi}
        kicker="Across centuries"
        title="Timeline"
        body="These dates are approximate scholarly ranges, not a single traditional chronology. Oral texts were composed, memorized, and expanded over long periods. Later layers often sit beside older ones."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-10">
          {timeline.map((event) => (
            <li key={event.id} id={event.id} className="relative scroll-mt-28">
              <span className="absolute -left-[1.95rem] top-2 h-3.5 w-3.5 rounded-full bg-saffron sm:-left-[2.7rem]" />
              <article className="card p-6">
                <p className="text-sm text-saffron-deep">{event.era}</p>
                <h2 className="mt-2 font-serif text-3xl heading-section">{event.title}</h2>
                <p className="mt-3 max-w-3xl text-ink-soft">{event.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {event.textSlugs.map((slug) => {
                    const text = getText(slug);
                    if (!text) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/texts/${slug}/`}
                        className="chip"
                      >
                        {text.title}
                      </Link>
                    );
                  })}
                  {event.ideaSlugs.map((slug) => {
                    const idea = getIdea(slug);
                    if (!idea) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/journeys/${slug}/`}
                        className="rounded-md bg-teal px-3 py-1 text-sm text-white"
                      >
                        {idea.title}
                      </Link>
                    );
                  })}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
