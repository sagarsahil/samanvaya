import type { Quote } from "@/lib/types";

export function QuoteBlock({ quote }: { quote: Quote }) {
  return (
    <figure className="rounded-3xl border border-line bg-paper-raised px-6 py-6 shadow-[0_10px_40px_rgba(28,25,21,0.04)]">
      <blockquote className="space-y-3">
        <p lang="sa" className="font-devanagari text-2xl leading-relaxed text-ink">
          {quote.devanagari}
        </p>
        <p className="italic text-ink-soft">{quote.iast}</p>
        <p className="font-serif text-xl leading-snug text-ink">{quote.english}</p>
      </blockquote>
      <figcaption className="mt-4 text-sm text-ink-soft">{quote.citation}</figcaption>
    </figure>
  );
}
