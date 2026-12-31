import Link from "next/link";

import { JourneyPhoto } from "@/components/journey-photo";
import { getJourneyImage } from "@/data/images";
import { journeyHref } from "@/lib/routes";
import type { IdeaEntry } from "@/lib/types";

/** A journey shown as the question it asks, with its traditional name underneath. */
export function QuestionCard({ idea }: { idea: IdeaEntry }) {
  return (
    <Link
      href={journeyHref(idea.slug)}
      className="card flex flex-col overflow-hidden transition hover:border-teal"
    >
      <JourneyPhoto image={getJourneyImage(idea.slug)} className="h-32" />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-2xl leading-8 heading-journey">{idea.question}</h3>
        <p className="mt-2 text-base leading-7 text-ink-soft">{idea.plain}</p>
        <p className="mt-auto pt-4 text-sm text-ink-soft">
          {idea.title} · {idea.acrossTime.length} stops
        </p>
      </div>
    </Link>
  );
}
