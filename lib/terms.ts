import { glossary } from "@/data/glossary";
import type { GlossaryEntry } from "@/lib/types";

export type TermSegment = string | { text: string; entry: GlossaryEntry };

const entryByWord = new Map(glossary.map((entry) => [entry.term.toLowerCase(), entry]));

// Letters on either side rule out matches inside longer words, including words with diacritics.
const pattern = new RegExp(
  `(?<![\\p{L}\\p{M}])(${glossary.map((entry) => entry.term).join("|")})(s?)(?![\\p{L}\\p{M}])`,
  "giu",
);

/**
 * Splits paragraphs so that the first use of each glossary term can show its meaning.
 * Pass everything on a page together, in reading order, so each term is marked only once.
 */
export function markTerms(paragraphs: string[]): TermSegment[][] {
  const seen = new Set<string>();
  return paragraphs.map((paragraph) => {
    const segments: TermSegment[] = [];
    let last = 0;
    for (const match of paragraph.matchAll(pattern)) {
      const entry = entryByWord.get(match[1].toLowerCase());
      if (!entry || seen.has(entry.slug)) continue;
      seen.add(entry.slug);
      segments.push(paragraph.slice(last, match.index), { text: match[0], entry });
      last = match.index + match[0].length;
    }
    segments.push(paragraph.slice(last));
    return segments.filter((segment) => segment !== "");
  });
}
