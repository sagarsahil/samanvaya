import type { Quote } from "@/lib/types";

export function QuoteBlock({ quote }: { quote: Quote }) {
  return (
    <figure className="card bg-wash-saffron px-6 py-6">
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
