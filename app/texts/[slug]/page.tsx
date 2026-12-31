import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { JourneyBanner, JourneyEnding, type JourneyStop } from "@/components/journey-guide";
import { LineCallout } from "@/components/line-callout";
import { QuoteBlock } from "@/components/quote-block";
import { ReadTheText } from "@/components/read-the-text";
import { RelatedLinks } from "@/components/related-links";
import { TermLine } from "@/components/term-line";
import { TermedText } from "@/components/termed-text";
import { getReadings, getText, orderedJourneys, texts } from "@/data/catalog";
import { textHref } from "@/lib/routes";
import { markTerms } from "@/lib/terms";

type TextPageProps = {
  params: Promise<{ slug: string }>;
};

function stopAt(textSlug: string | undefined) {
  const text = textSlug ? getText(textSlug) : undefined;
  return text ? { slug: text.slug, title: text.title } : undefined;
}

/** Every journey that passes through this text, and where it goes before and after. */
function journeyStops(textSlug: string): JourneyStop[] {
  return orderedJourneys.flatMap((idea) => {
    const index = idea.acrossTime.findIndex((step) => step.textSlug === textSlug);
    if (index < 0) return [];
    return {
      slug: idea.slug,
      question: idea.question,
      number: index + 1,
      total: idea.acrossTime.length,
      note: idea.acrossTime[index].note,
      previous: stopAt(idea.acrossTime[index - 1]?.textSlug),
      next: stopAt(idea.acrossTime[index + 1]?.textSlug),
    };
  });
}

export function generateStaticParams() {
  return texts.map((text) => ({ slug: text.slug }));
}

export async function generateMetadata({ params }: TextPageProps): Promise<Metadata> {
  const { slug } = await params;
  const text = getText(slug);
  if (!text) return { title: "Text" };
  return { title: text.title, description: text.plain };
}

export default async function TextDetailPage({ params }: TextPageProps) {
  const { slug } = await params;
  const text = getText(slug);
  if (!text) notFound();
  const readings = getReadings(text.slug);
  const stops = journeyStops(text.slug);
  const next = getText(text.next.slug);
  const [plain, summary, ...body] = markTerms([text.plain, text.summary, ...text.body]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <JourneyBanner stops={stops} />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/texts/", label: "Texts" },
          { label: text.title },
        ]}
      />
      <p className="kicker mt-6">{text.era}</p>
      <h1 className="mt-3 font-serif text-5xl heading-text">{text.title}</h1>
      <div className="mt-4">
        <TermLine sanskrit={text.sanskrit} iast={text.iast} />
      </div>
      <div className="mt-6 max-w-3xl rounded-xl bg-wash-saffron px-5 py-4 sm:px-6 sm:py-5">
        <h2 className="kicker">In plain words</h2>
        <p className="mt-1 text-xl leading-8">
          <TermedText segments={plain} />
        </p>
      </div>

      <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8">
        <p>
          <TermedText segments={summary} />
        </p>
        {body.map((segments, index) => (
          <p key={index}>
            <TermedText segments={segments} />
          </p>
        ))}
      </div>

      {text.quote ? (
        <div className="mt-10 max-w-3xl">
          <QuoteBlock quote={text.quote} />
        </div>
      ) : null}

      <LineCallout textSlug={text.slug} />

      {readings ? <ReadTheText readings={readings} /> : null}

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="card bg-wash-saffron p-5">
          <h2 className="font-serif text-2xl heading-text">What it asks</h2>
          <ul className="mt-4 space-y-2 text-ink-soft">
            {text.asks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="card bg-wash-indigo p-5">
          <h2 className="font-serif text-2xl heading-section">What later texts do with it</h2>
          <ul className="mt-4 space-y-2 text-ink-soft">
            {text.later.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-12">
        <JourneyEnding stops={stops}>
          <Link href={textHref(next.slug)} className="card block p-5 transition hover:border-saffron sm:p-6">
            <p className="kicker">Read this next</p>
            <p className="mt-1 font-serif text-2xl heading-text">{next.title}</p>
            <p className="mt-1 text-ink-soft">{text.next.why}</p>
          </Link>
        </JourneyEnding>
      </div>

      <div className="mt-12">
        <RelatedLinks
          textSlugs={text.relatedTexts}
          ideaSlugs={text.relatedIdeas}
          center={{ type: "text", slug: text.slug }}
        />
      </div>
    </main>
  );
}
