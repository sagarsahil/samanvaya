import { GuideStep, guideMetadata } from "@/components/guide-step";
import { fiveWords } from "@/data/guide";
import { glossaryBySlug } from "@/data/glossary";

const href = "/start/five-words/";

export const metadata = guideMetadata(href);

export default function FiveWordsPage() {
  return (
    <GuideStep href={href}>
      <ol className="space-y-4">
        {fiveWords.map((word) => {
          const entry = glossaryBySlug[word.slug];
          return (
            <li key={word.slug} className="card p-5 sm:p-6">
              <h2 className="flex flex-wrap items-baseline gap-x-3 font-serif text-2xl heading-section">
                {entry.term}
                <span lang="sa" className="font-devanagari text-lg text-ink-soft">
                  {entry.sanskrit}
                </span>
              </h2>
              <p className="mt-1 font-medium text-teal">{word.short}</p>
              <p className="mt-2 text-base leading-7 text-ink-soft">{word.body}</p>
            </li>
          );
        })}
      </ol>
      <p>
        If you forget one, tap it wherever you see the dotted line, or look in the glossary under
        Explore.
      </p>
    </GuideStep>
  );
}
