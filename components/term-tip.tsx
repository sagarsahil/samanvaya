"use client";

import Link from "next/link";
import { useId, useRef } from "react";

import { placeBelow } from "@/lib/popover";

type TermTipProps = {
  text: string;
  slug: string;
  term: string;
  iast: string;
  meaning: string;
};

/** A word that shows its meaning when tapped. Built from spans so it can sit inside a paragraph. */
export function TermTip({ text, slug, term, iast, meaning }: TermTipProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={button}
        type="button"
        popoverTarget={id}
        className="cursor-help underline decoration-saffron decoration-dotted decoration-2 underline-offset-4 hover:text-saffron-deep"
      >
        {text}
      </button>
      <span
        id={id}
        popover="auto"
        role="note"
        aria-label={`Meaning of ${term}`}
        onBeforeToggle={(event) => {
          if (event.newState === "open" && button.current) {
            placeBelow(button.current, event.currentTarget, 300);
          }
        }}
        onToggle={(event) => {
          // A word near the bottom of the screen would otherwise open its meaning out of sight.
          if (event.newState === "open") event.currentTarget.scrollIntoView({ block: "nearest" });
        }}
        className="popover scroll-mb-4 p-4 text-left font-sans text-sm leading-6 not-italic text-ink-soft"
      >
        <span className="block font-serif text-lg text-indigo">
          {term} <span className="text-sm italic text-ink-soft">{iast}</span>
        </span>
        <span className="mt-1 block">{meaning}</span>
        <Link
          href={`/glossary/#${slug}`}
          className="mt-2 inline-block font-medium text-saffron-deep hover:underline"
        >
          See in glossary
        </Link>
      </span>
    </>
  );
}
