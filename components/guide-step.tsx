import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { guideSteps } from "@/data/guide";

export function guideMetadata(href: string): Metadata {
  const step = guideSteps.find((item) => item.href === href);
  return { title: step?.title, description: step?.intro };
}

/** Frame shared by the Start here pages: progress, title, and Back and Next. */
export function GuideStep({ href, children }: { href: string; children: ReactNode }) {
  const index = guideSteps.findIndex((item) => item.href === href);
  const step = guideSteps[index];
  const previous = guideSteps[index - 1];
  const next = guideSteps[index + 1];

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav aria-label="Start here steps">
        <p className="text-sm text-ink-soft">
          Start here · Step {index + 1} of {guideSteps.length}
        </p>
        <ol className="mt-3 grid grid-cols-5 gap-2">
          {guideSteps.map((item, itemIndex) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-label={`Step ${itemIndex + 1}: ${item.label}`}
                aria-current={itemIndex === index ? "step" : undefined}
                className="group block py-1"
              >
                <span
                  className={`block h-1.5 rounded-full ${
                    itemIndex <= index ? "bg-teal" : "bg-line group-hover:bg-teal/40"
                  }`}
                />
                <span
                  className={`mt-2 hidden text-xs sm:block ${
                    itemIndex === index ? "font-medium text-teal" : "text-ink-soft"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <h1 className="mt-8 font-serif text-4xl leading-tight heading-page sm:text-5xl">{step.title}</h1>
      <p className="mt-4 text-xl leading-8 text-ink-soft">{step.intro}</p>

      <div className="mt-8 space-y-5 text-lg leading-8">{children}</div>

      <nav
        className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6"
        aria-label="Guide pages"
      >
        {previous ? (
          <Link href={previous.href} className="btn btn-ghost">
            ← Back
          </Link>
        ) : (
          <Link href="/" className="btn btn-ghost">
            ← Home
          </Link>
        )}
        {next ? (
          <Link href={next.href} className="btn btn-teal">
            Next: {next.label} →
          </Link>
        ) : (
          <Link href="/journeys/" className="btn btn-ghost">
            See all journeys
          </Link>
        )}
      </nav>
    </main>
  );
}
