export type TextKind =
  | "family"
  | "veda"
  | "layer"
  | "upanishad"
  | "epic"
  | "gita"
  | "purana"
  | "darshana"
  | "related";

export type Quote = {
  devanagari: string;
  iast: string;
  english: string;
  citation: string;
};

export type TextEntry = {
  slug: string;
  title: string;
  sanskrit: string;
  iast: string;
  kind: TextKind;
  era: string;
  summary: string;
  body: string[];
  asks: string[];
  later: string[];
  relatedIdeas: string[];
  relatedTexts: string[];
  quote?: Quote;
};

export type IdeaEntry = {
  slug: string;
  title: string;
  sanskrit: string;
  iast: string;
  summary: string;
  body: string[];
  acrossTime: { era: string; textSlug: string; note: string }[];
  relatedIdeas: string[];
  relatedTexts: string[];
};

export type TimelineEvent = {
  id: string;
  era: string;
  title: string;
  summary: string;
  textSlugs: string[];
  ideaSlugs: string[];
};

export type GlossaryEntry = {
  slug: string;
  term: string;
  sanskrit: string;
  iast: string;
  meaning: string;
  seeAlso?: { type: "text" | "idea" | "journey"; slug: string };
};

export type SearchRecord = {
  id: string;
  title: string;
  kind: "text" | "journey" | "glossary" | "timeline";
  href: string;
  excerpt: string;
  haystack: string;
};
