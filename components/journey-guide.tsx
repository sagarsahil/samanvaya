"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ReactNode, Suspense } from "react";

import { journeyHref, journeyStopHref } from "@/lib/routes";

type Stop = { slug: string; title: string };

export type JourneyStop = {
  slug: string;
  question: string;
  number: number;
  total: number;
  note: string;
  previous?: Stop;
  next?: Stop;
};

function useCurrentStop(stops: JourneyStop[]) {
  const slug = useSearchParams().get("journey");
  return stops.find((stop) => stop.slug === slug);
}

function Banner({ stops }: { stops: JourneyStop[] }) {
  const stop = useCurrentStop(stops);
  if (!stop) return null;
  return (
    <aside
      aria-label="Your journey"
      className="mb-8 rounded-xl border border-teal/30 bg-wash-teal px-5 py-4"
    >
      <p className="text-sm text-teal">
        Stop {stop.number} of {stop.total} ·{" "}
        <Link href={journeyHref(stop.slug)} className="font-medium underline underline-offset-4">
          {stop.question}
        </Link>
      </p>
      <p className="mt-1 text-ink-soft">Look for this: {stop.note}</p>
    </aside>
  );
}

function Ending({ stops, children }: { stops: JourneyStop[]; children: ReactNode }) {
  const stop = useCurrentStop(stops);
  if (!stop) return children;
  return (
    <nav
      aria-label="Journey stops"
      className="rounded-xl border border-teal/30 bg-wash-teal p-5 sm:p-6"
    >
      <p className="text-sm text-teal">
        {stop.question} Stop {stop.number} of {stop.total}
      </p>
      <p className="mt-1 font-serif text-2xl heading-section">
        {stop.next ? `Next stop: ${stop.next.title}` : "That was the last stop"}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {stop.next ? (
          <Link href={journeyStopHref(stop.next.slug, stop.slug)} className="btn btn-teal">
            Go to stop {stop.number + 1} →
          </Link>
        ) : (
          <Link href="/journeys/" className="btn btn-teal">
            Choose another question
          </Link>
        )}
        {stop.previous ? (
          <Link href={journeyStopHref(stop.previous.slug, stop.slug)} className="btn btn-ghost">
            ← Stop {stop.number - 1}
          </Link>
        ) : null}
        <Link href={journeyHref(stop.slug)} className="btn btn-ghost">
          Back to the journey
        </Link>
      </div>
    </nav>
  );
}

/** Shown at the top of a text when the reader arrived from a journey. */
export function JourneyBanner({ stops }: { stops: JourneyStop[] }) {
  return (
    <Suspense fallback={null}>
      <Banner stops={stops} />
    </Suspense>
  );
}

/** The next stop for a reader on a journey, or the children for everyone else. */
export function JourneyEnding({ stops, children }: { stops: JourneyStop[]; children: ReactNode }) {
  return (
    <Suspense fallback={children}>
      <Ending stops={stops}>{children}</Ending>
    </Suspense>
  );
}
