import Link from "next/link";

import { lines } from "@/data/catalog";
import { lineHref } from "@/lib/routes";

type LineCalloutProps = { textSlug: string } | { ideaSlug: string };

export function LineCallout(props: LineCalloutProps) {
  const matches = lines.filter((line) =>
    "textSlug" in props
      ? line.relatedTexts.includes(props.textSlug)
      : line.relatedIdeas.includes(props.ideaSlug),
  );

  if (matches.length === 0) return null;

  return (
    <div className="mt-10 max-w-3xl space-y-4">
      {matches.map((line) => (
        <Link
          key={line.slug}
          href={lineHref(line.slug)}
          className="card block bg-wash-indigo p-5 transition hover:border-saffron sm:p-6"
        >
          <p className="kicker kicker-indigo">One line, many readings</p>
          <h2 className="mt-2 font-serif text-2xl italic heading-section">{line.title}</h2>
          <p className="mt-2 text-ink-soft">{line.summary}</p>
          <p className="mt-4 text-sm font-medium text-saffron-deep">Compare the readings</p>
        </Link>
      ))}
    </div>
  );
}
