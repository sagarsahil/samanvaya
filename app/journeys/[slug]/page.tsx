import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { LineCallout } from "@/components/line-callout";
import { RelatedLinks } from "@/components/related-links";
import { TermLine } from "@/components/term-line";
import { TermedText } from "@/components/termed-text";
import { getIdea, getText, ideas, orderedJourneys } from "@/data/catalog";
import { getJourneyImage } from "@/data/images";
import { assetPath } from "@/lib/asset";
import { journeyHref, journeyStopHref } from "@/lib/routes";
import { markTerms } from "@/lib/terms";

type JourneyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ideas.map((idea) => ({ slug: idea.slug }));
}

export async function generateMetadata({ params }: JourneyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) return { title: "Journey" };
  return { title: `${idea.question} ${idea.title}`, description: idea.plain };
}

export default async function JourneyDetailPage({ params }: JourneyPageProps) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();

  const index = orderedJourneys.findIndex((item) => item.slug === idea.slug);
  const previous = orderedJourneys[index - 1];
  const next = orderedJourneys[index + 1];
  const firstStop = getText(idea.acrossTime[0].textSlug);
  const [summary, ...rest] = markTerms([
    idea.summary,
    ...idea.body,
    ...idea.acrossTime.map((step) => step.note),
  ]);
  const body = rest.slice(0, idea.body.length);
  const notes = rest.slice(idea.body.length);
  const image = getJourneyImage(idea.slug);

  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-line">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${assetPath(image.src)})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-white/90 sm:bg-transparent sm:bg-gradient-to-r sm:from-white sm:via-white/90 sm:to-white/42" />
        <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/journeys/", label: "Journeys" },
              { label: idea.question },
            ]}
          />
          <p className="kicker kicker-teal mt-6">
            {idea.goodFirst ? "Good first journey" : "Journey"} · {idea.acrossTime.length} stops
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight heading-journey sm:text-5xl">
            {idea.question}
          </h1>
          <p className="mt-4 max-w-2xl text-xl leading-8 text-ink-soft">{idea.plain}</p>
          <Link href={journeyStopHref(firstStop.slug, idea.slug)} className="btn btn-teal mt-6">
            Start with stop 1: {firstStop.title}
          </Link>
          <div className="mt-6">
            <p className="font-serif text-lg text-ink">{idea.title}</p>
            <TermLine sanskrit={idea.sanskrit} iast={idea.iast} />
          </div>
          <p className="mt-6 text-xs text-ink-soft/80">
            Photo: {image.credit} · {image.license}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-5 text-lg leading-8">
        <p className="text-xl text-ink-soft">
          <TermedText segments={summary} />
        </p>
        {body.map((segments, paragraphIndex) => (
          <p key={paragraphIndex}>
            <TermedText segments={segments} />
          </p>
        ))}
      </div>

      <LineCallout ideaSlug={idea.slug} />

      <section className="mt-12">
        <p className="kicker kicker-teal">The path</p>
        <h2 className="mt-2 font-serif text-3xl heading-section">Walk the stops</h2>
        <ol className="relative mt-8 space-y-5 border-l border-teal/30 pl-6 sm:pl-10">
          {idea.acrossTime.map((step, stopIndex) => {
            const text = getText(step.textSlug);
            return (
              <li key={`${step.era}-${step.textSlug}`} className="relative">
                <span className="absolute -left-[2.05rem] top-5 flex h-8 w-8 items-center justify-center rounded-full bg-teal text-xs font-medium text-white sm:-left-[3.15rem]">
                  {stopIndex + 1}
                </span>
                <article className="card bg-wash-teal p-5">
                  <p className="text-sm text-teal">{step.era}</p>
                  {text ? (
                    <Link
                      href={journeyStopHref(text.slug, idea.slug)}
                      className="mt-1 block font-serif text-2xl heading-text hover:underline"
                    >
                      {text.title}
                    </Link>
                  ) : (
                    <p className="mt-1 font-serif text-2xl">{step.textSlug}</p>
                  )}
                  <p className="mt-2 text-ink-soft">
                    <TermedText segments={notes[stopIndex]} />
                  </p>
                  {text ? (
                    <Link
                      href={journeyStopHref(text.slug, idea.slug)}
                      className="mt-4 inline-flex text-sm font-medium text-teal hover:underline"
                    >
                      Go to stop {stopIndex + 1}
                    </Link>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-12">
        <RelatedLinks
          textSlugs={idea.relatedTexts}
          ideaSlugs={idea.relatedIdeas}
          center={{ type: "idea", slug: idea.slug }}
        />
      </div>

      <nav className="mt-12 grid gap-3 sm:grid-cols-2" aria-label="Nearby journeys">
        {previous ? (
          <Link
            href={journeyHref(previous.slug)}
            className="card p-5 hover:border-teal"
          >
            <p className="text-sm text-ink-soft">Previous journey</p>
            <p className="mt-2 font-serif text-2xl heading-journey">{previous.question}</p>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={journeyHref(next.slug)}
            className="card p-5 text-right hover:border-teal"
          >
            <p className="text-sm text-ink-soft">Next journey</p>
            <p className="mt-2 font-serif text-2xl heading-journey">{next.question}</p>
          </Link>
        ) : null}
      </nav>
      </div>
    </main>
  );
}
