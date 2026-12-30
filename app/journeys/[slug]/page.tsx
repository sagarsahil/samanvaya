import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { LineCallout } from "@/components/line-callout";
import { RelatedLinks } from "@/components/related-links";
import { TermLine } from "@/components/term-line";
import { getIdea, getText, ideas } from "@/data/catalog";
import { getJourneyImage } from "@/data/images";
import { assetPath } from "@/lib/asset";
import { journeyHref, textHref } from "@/lib/routes";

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
  return { title: idea.title, description: idea.summary };
}

export default async function JourneyDetailPage({ params }: JourneyPageProps) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();

  const index = ideas.findIndex((item) => item.slug === idea.slug);
  const previous = index > 0 ? ideas[index - 1] : null;
  const next = index < ideas.length - 1 ? ideas[index + 1] : null;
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
              { href: "/", label: "Start" },
              { href: "/journeys/", label: "Journeys" },
              { label: idea.title },
            ]}
          />
          <p className="kicker kicker-teal mt-6">Journey {index + 1}</p>
          <h1 className="mt-3 font-serif text-5xl heading-journey">{idea.title}</h1>
          <div className="mt-4">
            <TermLine sanskrit={idea.sanskrit} iast={idea.iast} />
          </div>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-ink-soft">{idea.summary}</p>
          <p className="mt-3 text-sm text-ink-soft">
            {idea.acrossTime.length} stops. Read them in order, then open any text that asks for a longer stay.
          </p>
          <p className="mt-6 text-xs text-ink-soft/80">
            Photo: {image.credit} · {image.license}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-5 text-lg leading-8">
        {idea.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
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
                      href={textHref(text.slug)}
                      className="mt-1 block font-serif text-2xl heading-text hover:underline"
                    >
                      {text.title}
                    </Link>
                  ) : (
                    <p className="mt-1 font-serif text-2xl">{step.textSlug}</p>
                  )}
                  <p className="mt-2 text-ink-soft">{step.note}</p>
                  {text ? (
                    <Link
                      href={textHref(text.slug)}
                      className="mt-4 inline-flex text-sm font-medium text-teal hover:underline"
                    >
                      Read this text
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
            <p className="mt-2 font-serif text-2xl heading-journey">{previous.title}</p>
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
            <p className="mt-2 font-serif text-2xl heading-journey">{next.title}</p>
          </Link>
        ) : null}
      </nav>
      </div>
    </main>
  );
}
