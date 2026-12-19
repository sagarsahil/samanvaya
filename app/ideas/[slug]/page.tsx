import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RelatedLinks } from "@/components/related-links";
import { TermLine } from "@/components/term-line";
import { getIdea, getText, ideas } from "@/data/catalog";

type IdeaPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ideas.map((idea) => ({ slug: idea.slug }));
}

export async function generateMetadata({ params }: IdeaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) return { title: "Idea" };
  return { title: idea.title, description: idea.summary };
}

export default async function IdeaDetailPage({ params }: IdeaPageProps) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em] text-saffron-deep">Idea thread</p>
      <h1 className="mt-3 font-serif text-5xl">{idea.title}</h1>
      <div className="mt-4">
        <TermLine sanskrit={idea.sanskrit} iast={idea.iast} />
      </div>
      <p className="mt-6 text-xl leading-8 text-ink-soft">{idea.summary}</p>
      <div className="mt-8 space-y-5 text-lg leading-8">
        {idea.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-3xl">Across time</h2>
        <ol className="mt-6 space-y-4">
          {idea.acrossTime.map((step) => {
            const text = getText(step.textSlug);
            return (
              <li
                key={`${step.era}-${step.textSlug}`}
                className="rounded-[1.5rem] border border-line bg-paper-raised p-5"
              >
                <p className="text-sm text-saffron-deep">{step.era}</p>
                {text ? (
                  <Link href={`/texts/${text.slug}/`} className="mt-1 block font-serif text-2xl hover:text-saffron-deep">
                    {text.title}
                  </Link>
                ) : (
                  <p className="mt-1 font-serif text-2xl">{step.textSlug}</p>
                )}
                <p className="mt-2 text-ink-soft">{step.note}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-12">
        <RelatedLinks textSlugs={idea.relatedTexts} ideaSlugs={idea.relatedIdeas} />
      </div>
    </main>
  );
}
