import Link from "next/link";

import { gitaVerseUrl, githubRepoUrl, siteName, siteTagline } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-indigo text-paper-raised">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="font-serif text-2xl">{siteName}</p>
          <p className="max-w-md text-sm text-paper-raised/75">{siteTagline}</p>
          <p className="max-w-lg text-sm text-paper-raised/60">
            Educational summaries in original English. Dates are approximate. Traditions and historians do not always agree.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/about/" className="hover:text-white">
            About this map
          </Link>
          <a href={gitaVerseUrl} className="hover:text-white">
            Gita Verse of the Day
          </a>
          <a href={githubRepoUrl} className="hover:text-white">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
