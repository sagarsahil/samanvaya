import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { QuoteBlock } from "@/components/quote-block";
import { RelatedLinks } from "@/components/related-links";
import { TermedText } from "@/components/termed-text";
import { getLine, getText, lines } from "@/data/catalog";
import { textHref } from "@/lib/routes";
import { markTerms } from "@/lib/terms";
import type { LineSource } from "@/lib/types";

type LinePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return lines.map((line) => ({ slug: line.slug }));
}

export async function generateMetadata({ params }: LinePageProps): Promise<Metadata> {
  const { slug } = await params;
  const line = getLine(slug);
  if (!line) return { title: "Line" };
  return { title: `${line.title}: one line, many readings`, description: line.summary };
}

function SourceNote({ source }: { source: LineSource }) {
  return (
    <p className="text-sm text-ink-soft">
      <span className="font-medium text-ink">Source: </span>
      {source.href ? (
        <a
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-saffron-deep underline"
        >
          {source.label}
        </a>
      ) : (
        source.label
      )}
      {source.host ? ` (${source.host})` : ""}. {source.detail}
    </p>
  );
}

export default async function LineDetailPage({ params }: LinePageProps) {
  const { slug } = await params;
  const line = getLine(slug);
  if (!line) notFound();
  const text = getText(line.textSlug);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/texts/", label: "Texts" },
          ...(text ? [{ href: textHref(text.slug), label: text.title }] : []),
          { label: line.title },
        ]}
      />
      <p className="kicker mt-6">One line, many readings</p>
      <h1 className="mt-3 font-serif text-5xl italic heading-page">{line.title}</h1>
      <p className="mt-6 max-w-3xl text-xl leading-8 text-ink-soft">{line.summary}</p>

      <div className="mt-8 max-w-3xl">
        <QuoteBlock quote={line.quote} />
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-serif text-3xl heading-section">Where it is said</h2>
        <div className="mt-4 space-y-5 text-lg leading-8">
          {markTerms(line.setting).map((segments, index) => (
            <p key={index}>
              <TermedText segments={segments} />
            </p>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-3xl heading-section">The readings side by side</h2>
        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {line.readings.map((reading) => (
            <li key={reading.id} className="card flex flex-col p-5">
              <p className="kicker kicker-indigo">{reading.teacher}</p>
              <p className="mt-2 font-serif text-2xl leading-snug heading-text lg:min-h-24">
                {reading.rendering}
              </p>
              <dl className="mt-5 space-y-4 text-ink-soft">
                <div>
                  <dt className="text-sm font-medium text-ink">“That” is</dt>
                  <dd>{reading.that}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-ink">“You” is</dt>
                  <dd>{reading.you}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-ink">How they relate</dt>
                  <dd>{reading.relation}</dd>
                </div>
              </dl>
              <a
                href={`#${reading.id}`}
                className="mt-auto pt-5 text-sm font-medium text-saffron-deep hover:underline"
              >
                Why {reading.teacher} reads it this way
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-12 bg-wash-saffron p-5 sm:p-6">
        <h2 className="font-serif text-3xl heading-section">{line.hinge.title}</h2>
        <p className="mt-3 max-w-3xl text-lg leading-8">{line.hinge.body}</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {line.hinge.splits.map((split) => (
            <li key={split.iast} className="rounded-xl border border-line bg-white p-4">
              <p lang="sa" className="font-devanagari text-xl">
                {split.devanagari}
              </p>
              <p className="mt-1 italic text-ink-soft">{split.iast}</p>
              <p className="mt-2">{split.english}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 max-w-3xl space-y-12">
        {line.readings.map((reading) => (
          <section key={reading.id} id={reading.id} className="scroll-mt-28">
            <p className="kicker">
              {reading.school} · {reading.era}
            </p>
            <h2 className="mt-2 font-serif text-3xl heading-section">{reading.teacher}</h2>
            <div className="mt-4 space-y-5 text-lg leading-8">
              {reading.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="card mt-6 bg-mist p-5">
              <h3 className="text-sm font-medium text-indigo">The challenge it faces</h3>
              <p className="mt-2 text-ink-soft">{reading.challenge}</p>
            </div>
            <div className="mt-4">
              <SourceNote source={reading.source} />
            </div>
          </section>
        ))}

        <section>
          <h2 className="font-serif text-3xl heading-section">{line.modern.title}</h2>
          <div className="mt-4 space-y-5 text-lg leading-8">
            {line.modern.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-4">
            <SourceNote source={line.modern.source} />
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl heading-section">What they share</h2>
          <p className="mt-4 text-lg leading-8">{line.shared}</p>
        </section>

        <section className="card bg-wash-teal p-5 sm:p-6">
          <h2 className="font-serif text-2xl heading-journey">Read it for yourself</h2>
          <ul className="mt-4 space-y-3 text-ink-soft">
            {line.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </section>

        <p className="text-sm text-ink-soft">
          The English renderings above are Samanvaya’s own short paraphrases of each position, not
          quotations. The sources give each commentator’s argument in full.
        </p>
      </div>

      <div className="mt-12">
        <RelatedLinks textSlugs={line.relatedTexts} ideaSlugs={line.relatedIdeas} />
      </div>
    </main>
  );
}
