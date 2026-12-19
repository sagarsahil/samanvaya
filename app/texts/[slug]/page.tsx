import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { QuoteBlock } from "@/components/quote-block";
import { RelatedLinks } from "@/components/related-links";
import { TermLine } from "@/components/term-line";
import { getText, texts } from "@/data/catalog";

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

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">{text.era}</p>
      <h1 className="mt-3 font-serif text-5xl">{text.title}</h1>
      <div className="mt-4">
        <TermLine sanskrit={text.sanskrit} iast={text.iast} />
      </div>
      <p className="mt-6 text-xl leading-8 text-ink-soft">{text.summary}</p>

      <div className="mt-8 space-y-5 text-lg leading-8">
        {text.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {text.quote ? (
        <div className="mt-10">
          <QuoteBlock quote={text.quote} />
        </div>
      ) : null}

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[1.5rem] border border-line bg-paper-raised p-5">
          <h2 className="font-serif text-2xl">What it asks</h2>
          <ul className="mt-4 space-y-2 text-ink-soft">
            {text.asks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.5rem] border border-line bg-paper-raised p-5">
          <h2 className="font-serif text-2xl">What later texts do with it</h2>
          <ul className="mt-4 space-y-2 text-ink-soft">
            {text.later.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-12">
        <RelatedLinks textSlugs={text.relatedTexts} ideaSlugs={text.relatedIdeas} />
      </div>
    </main>
  );
}
