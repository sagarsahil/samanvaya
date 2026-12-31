import { glossary } from "@/data/glossary";
import { ideas, ideaBySlug } from "@/data/ideas";
import { lineBySlug, lines } from "@/data/lines";
import { getReadings } from "@/data/readings";
import { texts, textBySlug } from "@/data/texts";
import { timeline } from "@/data/timeline";
import type { SearchRecord } from "@/lib/types";

export { glossary, ideas, lines, texts, timeline, ideaBySlug, textBySlug, getReadings };

/** Journeys with the ones suggested to newcomers first. */
export const orderedJourneys = [
  ...ideas.filter((idea) => idea.goodFirst),
  ...ideas.filter((idea) => !idea.goodFirst),
];

export function getText(slug: string) {
  return textBySlug[slug];
}

export function getIdea(slug: string) {
  return ideaBySlug[slug];
}

export function getLine(slug: string) {
  return lineBySlug[slug];
}

export const searchIndex: SearchRecord[] = [
  ...texts.map((text) => ({
    id: `text-${text.slug}`,
    title: text.title,
    kind: "text" as const,
    href: `/texts/${text.slug}/`,
    excerpt: text.plain,
    haystack: [
      text.title,
      text.sanskrit,
      text.iast,
      text.plain,
      text.summary,
      text.era,
      ...text.body,
      ...text.asks,
      ...text.later,
    ]
      .join(" ")
      .toLowerCase(),
  })),
  ...ideas.map((idea) => ({
    id: `idea-${idea.slug}`,
    title: `${idea.question} (${idea.title})`,
    kind: "journey" as const,
    href: `/journeys/${idea.slug}/`,
    excerpt: idea.plain,
    haystack: [
      idea.title,
      idea.question,
      idea.plain,
      idea.sanskrit,
      idea.iast,
      idea.summary,
      ...idea.body,
      "journey",
    ]
      .join(" ")
      .toLowerCase(),
  })),
  ...lines.map((line) => ({
    id: `line-${line.slug}`,
    title: line.title,
    kind: "line" as const,
    href: `/lines/${line.slug}/`,
    excerpt: line.summary,
    haystack: [
      line.title,
      line.summary,
      line.quote.devanagari,
      line.quote.iast,
      line.quote.english,
      ...line.setting,
      ...line.readings.flatMap((reading) => [
        reading.teacher,
        reading.school,
        reading.rendering,
        ...reading.body,
      ]),
    ]
      .join(" ")
      .toLowerCase(),
  })),
  ...glossary.map((entry) => ({
    id: `glossary-${entry.slug}`,
    title: entry.term,
    kind: "glossary" as const,
    href: `/glossary/#${entry.slug}`,
    excerpt: entry.meaning,
    haystack: [entry.term, entry.sanskrit, entry.iast, entry.meaning]
      .join(" ")
      .toLowerCase(),
  })),
  ...timeline.map((event) => ({
    id: `timeline-${event.id}`,
    title: event.title,
    kind: "timeline" as const,
    href: `/timeline/#${event.id}`,
    excerpt: event.summary,
    haystack: [event.title, event.era, event.summary].join(" ").toLowerCase(),
  })),
];

export function searchCatalog(query: string, limit = 20) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return searchIndex
    .filter((record) => record.haystack.includes(needle) || record.title.toLowerCase().includes(needle))
    .slice(0, limit);
}
