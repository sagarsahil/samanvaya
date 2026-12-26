import Link from "next/link";

import { getText } from "@/data/catalog";
import { textHref } from "@/lib/routes";
import type { ReadingLanguage, TextReadings } from "@/lib/types";

const languageLabel: Record<ReadingLanguage, string> = {
  english: "English",
  sanskrit: "Sanskrit",
  pali: "Pali",
  prakrit: "Prakrit",
};

export function ReadTheText({ readings }: { readings: TextReadings }) {
  const members = (readings.memberSlugs ?? [])
    .map((slug) => getText(slug))
    .filter((text) => Boolean(text));

  if (members.length === 0 && readings.links.length === 0) return null;

  return (
    <section className="card mt-10 max-w-3xl bg-wash-indigo p-5 sm:p-6">
      <p className="kicker">Full text</p>
      <h2 className="mt-2 font-serif text-3xl heading-section">Read the text</h2>
      <p className="mt-3 text-ink-soft">
        {readings.intro ??
          "Samanvaya keeps the map and the questions. The full writing lives on the public-domain source linked below."}
      </p>

      {members.length > 0 ? (
        <div className="mt-5">
          <h3 className="text-sm font-medium uppercase tracking-wide text-indigo">On this map</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {members.map((text) =>
              text ? (
                <li key={text.slug}>
                  <Link
                    href={textHref(text.slug)}
                    className="inline-flex rounded-full border border-line bg-white px-3 py-1.5 text-sm text-indigo hover:border-saffron"
                  >
                    {text.title}
                  </Link>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      ) : null}

      {readings.links.length > 0 ? (
        <ul className="mt-5 space-y-3">
          {readings.links.map((link) => (
            <li key={link.href} className="rounded-xl border border-line bg-white p-4">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-xl heading-text hover:underline"
              >
                {link.label}
              </a>
              <p className="mt-2 text-sm text-ink-soft">
                {languageLabel[link.language]}
                {link.translator ? ` · ${link.translator}` : ""}
                {link.year ? ` · ${link.year}` : ""}
                {` · ${link.source}`}
              </p>
              {link.note ? <p className="mt-2 text-sm text-ink-soft">{link.note}</p> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
