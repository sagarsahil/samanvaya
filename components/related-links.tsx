import Link from "next/link";

import { getIdea, getText } from "@/data/catalog";

type RelatedLinksProps = {
  textSlugs?: string[];
  ideaSlugs?: string[];
};

export function RelatedLinks({ textSlugs = [], ideaSlugs = [] }: RelatedLinksProps) {
  const texts = textSlugs.map(getText).filter(Boolean);
  const ideas = ideaSlugs.map(getIdea).filter(Boolean);

  if (texts.length === 0 && ideas.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl">Follow the connections</h2>
      <div className="flex flex-wrap gap-2">
        {texts.map((text) => (
          <Link
            key={text.slug}
            href={`/texts/${text.slug}/`}
            className="rounded-full border border-line bg-paper-raised px-3 py-1.5 text-sm text-ink transition hover:border-saffron hover:text-saffron-deep"
          >
            {text.title}
          </Link>
        ))}
        {ideas.map((idea) => (
          <Link
            key={idea.slug}
            href={`/ideas/${idea.slug}/`}
            className="rounded-full bg-indigo px-3 py-1.5 text-sm text-paper-raised transition hover:bg-indigo-soft"
          >
            {idea.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
