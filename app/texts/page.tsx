import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { getText } from "@/data/catalog";
import { images } from "@/data/images";
import { firstTexts, textGroups } from "@/data/text-groups";
import { texts } from "@/data/texts";
import { textHref } from "@/lib/routes";
import type { TextEntry } from "@/lib/types";

export const metadata: Metadata = {
  title: "Texts",
  description: "Vedas, Upanishads, epics, Gita, Puranas, darshanas, and related Indian schools.",
};

function TextCard({ text }: { text: TextEntry }) {
  return (
    <Link href={textHref(text.slug)} className="card block p-5 transition hover:border-saffron">
      <h3 className="font-serif text-2xl heading-text">{text.title}</h3>
      <p className="mt-2 text-ink-soft">{text.plain}</p>
      <p className="mt-3 text-sm text-ink-soft">
        <span lang="sa" className="font-devanagari text-ink">
          {text.sanskrit}
        </span>{" "}
        · <span className="italic">{text.iast}</span>
      </p>
    </Link>
  );
}

export default function TextsPage() {
  return (
    <main>
      <PageHero
        image={images.rigvedaManuscript}
        kicker="The writings"
        title="Texts"
        body="Every writing on the site, in the order the conversation unfolded. Each page explains one in plain English and links to a full version you can read."
      />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-serif text-3xl heading-section">Three to start with</h2>
          <p className="mt-2 text-ink-soft">All three tell a story, so you can follow them with no background.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {firstTexts.map((slug) => (
              <TextCard key={slug} text={getText(slug)} />
            ))}
          </div>
        </section>

        <nav aria-label="Groups of texts" className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-ink-soft">Jump to</span>
          {textGroups.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="chip text-sm">
              {group.title}
            </a>
          ))}
        </nav>

        {textGroups.map((group) => {
          const overview = group.overview ? getText(group.overview) : undefined;
          return (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <h2 className="font-serif text-3xl heading-section">{group.title}</h2>
              <p className="mt-1 text-sm text-ink-soft">{group.era}</p>
              <p className="mt-2 max-w-2xl text-lg text-ink-soft">{group.plain}</p>
              {overview ? (
                <Link
                  href={textHref(overview.slug)}
                  className="mt-2 inline-block text-saffron-deep underline-offset-4 hover:underline"
                >
                  Read the overview: {overview.title}
                </Link>
              ) : null}
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {texts
                  .filter((text) => group.kinds.includes(text.kind))
                  .map((text) => (
                    <TextCard key={text.slug} text={text} />
                  ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
