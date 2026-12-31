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

export type ReadingLanguage = "english" | "sanskrit" | "pali" | "prakrit";

export type ReadingLink = {
  label: string;
  href: string;
  language: ReadingLanguage;
  translator?: string;
  year?: string;
  source: string;
  note?: string;
};

export type TextReadings = {
  intro?: string;
  links: ReadingLink[];
  memberSlugs?: string[];
};

export type TextEntry = {
  slug: string;
  title: string;
  sanskrit: string;
  iast: string;
  kind: TextKind;
  era: string;
  /** One or two sentences for a reader with no background. */
  plain: string;
  /** Where a newcomer should go after this page. */
  next: { slug: string; why: string };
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
  /** The journey as a question anyone might ask. */
  question: string;
  /** One or two sentences for a reader with no background. */
  plain: string;
  /** Suggested to people who are new to the site. */
  goodFirst?: boolean;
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

export type LineSource = {
  label: string;
  detail: string;
  href?: string;
  host?: string;
};

export type LineReading = {
  id: string;
  teacher: string;
  school: string;
  era: string;
  rendering: string;
  that: string;
  you: string;
  relation: string;
  body: string[];
  challenge: string;
  source: LineSource;
};

export type LineEntry = {
  slug: string;
  title: string;
  summary: string;
  quote: Quote;
  textSlug: string;
  setting: string[];
  hinge: {
    title: string;
    body: string;
    splits: { devanagari: string; iast: string; english: string }[];
  };
  readings: LineReading[];
  modern: { title: string; body: string[]; source: LineSource };
  shared: string;
  questions: string[];
  relatedIdeas: string[];
  relatedTexts: string[];
};

export type SearchRecord = {
  id: string;
  title: string;
  kind: "text" | "journey" | "line" | "glossary" | "timeline";
  href: string;
  excerpt: string;
  haystack: string;
};
