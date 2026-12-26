import Link from "next/link";

import { SiteMark } from "@/components/site-mark";
import { gitaVerseUrl, githubRepoUrl, siteName, siteTagline } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-mist text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="flex items-center gap-2.5 font-serif text-2xl text-indigo">
            <SiteMark className="h-8 w-8 shrink-0" />
            {siteName}
          </p>
          <p className="max-w-md text-sm text-ink-soft">{siteTagline}</p>
          <p className="max-w-lg text-sm text-ink-soft">
            Educational summaries in original English. Dates are approximate. Traditions and historians do not always agree.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-ink-soft">
          <Link href="/about/" className="hover:text-ink">
            About this map
          </Link>
          <Link href="/map/" className="hover:text-ink">
            Knowledge graph
          </Link>
          <Link href="/journeys/" className="hover:text-ink">
            Journeys
          </Link>
          <a href={gitaVerseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            Gita Verse of the Day
          </a>
          <a href={githubRepoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
