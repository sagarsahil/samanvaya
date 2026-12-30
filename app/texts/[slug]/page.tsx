import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { LineCallout } from "@/components/line-callout";
import { QuoteBlock } from "@/components/quote-block";
import { ReadTheText } from "@/components/read-the-text";
import { RelatedLinks } from "@/components/related-links";
import { TermLine } from "@/components/term-line";
import { getReadings, getText, texts } from "@/data/catalog";

type TextPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return texts.map((text) => ({ slug: text.slug }));
}

export async function generateMetadata({ params }: TextPageProps): Promise<Metadata> {
  const { slug } = await params;
  const text = getText(slug);
  if (!text) return { title: "Text" };
  return { title: text.title, description: text.summary };
}

export default async function TextDetailPage({ params }: TextPageProps) {
  const { slug } = await params;
  const text = getText(slug);
  if (!text) notFound();
  const readings = getReadings(text.slug);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { href: "/", label: "Start" },
          { href: "/texts/", label: "Texts" },
          { label: text.title },
        ]}
      />
      <p className="kicker mt-6">{text.era}</p>
      <h1 className="mt-3 font-serif text-5xl heading-text">{text.title}</h1>
      <div className="mt-4">
        <TermLine sanskrit={text.sanskrit} iast={text.iast} />
      </div>
      <p className="mt-6 max-w-3xl text-xl leading-8 text-ink-soft">{text.summary}</p>

      <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8">
        {text.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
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
        <RelatedLinks
          textSlugs={text.relatedTexts}
          ideaSlugs={text.relatedIdeas}
          center={{ type: "text", slug: text.slug }}
        />
      </div>
    </main>
  );
}
