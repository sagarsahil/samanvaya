import Link from "next/link";

import { KnowledgeGraph } from "@/components/knowledge-graph";
import { getIdea, getText } from "@/data/catalog";
import { egoGraph } from "@/lib/graph";
import { journeyHref, textHref } from "@/lib/routes";

type RelatedLinksProps = {
  textSlugs?: string[];
  ideaSlugs?: string[];
  center?: { type: "text" | "idea"; slug: string };
};

export function RelatedLinks({
  textSlugs = [],
  ideaSlugs = [],
  center,
}: RelatedLinksProps) {
  const texts = textSlugs.map(getText).filter(Boolean);
  const ideas = ideaSlugs.map(getIdea).filter(Boolean);
  const graph = center ? egoGraph(center) : null;
  const focusId = center
    ? center.type === "text"
      ? `text:${center.slug}`
      : `journey:${center.slug}`
    : undefined;

  if (texts.length === 0 && ideas.length === 0) return null;

  return (
    <section className="space-y-6">
      {graph ? (
        <KnowledgeGraph
          data={graph}
          title="How this connects"
          caption="Tap a floating node to inspect it, then look at the map from that point of view."
          initialSelected={focusId}
        />
      ) : null}
      <div className="space-y-4">
        <h2 className="font-serif text-2xl heading-section">Follow the connections</h2>
        <div className="flex flex-wrap gap-2">
          {texts.map((text) => (
            <Link
              key={text.slug}
              href={textHref(text.slug)}
              className="chip text-sm text-ink hover:text-saffron-deep"
            >
              {text.title}
            </Link>
          ))}
          {ideas.map((idea) => (
            <Link
              key={idea.slug}
              href={journeyHref(idea.slug)}
              className="rounded-md bg-teal px-3 py-1.5 text-sm text-white transition hover:bg-teal-soft"
            >
              {idea.question}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
