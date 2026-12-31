"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Menu, Search, X } from "lucide-react";

import { ExploreMenu } from "@/components/explore-menu";
import { SiteMark } from "@/components/site-mark";
import { exploreItems, navItems, siteHeaderTagline, siteName } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = query.trim();
    if (!next) return;
    setOpen(false);
    router.push(`/search/?q=${encodeURIComponent(next)}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white text-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <SiteMark className="h-8 w-8 shrink-0" />
          <span className="min-w-0">
            <span className="block font-serif text-xl tracking-tight text-indigo">{siteName}</span>
            <span className="hidden text-xs text-ink-soft sm:block">{siteHeaderTagline}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              pathname.startsWith(item.href.replace(/\/$/, "")) ||
              (item.href === "/journeys/" && pathname.startsWith("/ideas"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-1.5 text-sm transition ${
                  active ? "bg-wash-indigo text-indigo" : "text-ink-soft hover:bg-mist hover:text-indigo"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <ExploreMenu
            active={exploreItems.some((item) => pathname.startsWith(item.href.replace(/\/$/, "")))}
          />
        </nav>

        <div className="flex items-center gap-2">
          <form onSubmit={onSearch} className="hidden items-center md:flex">
            <label className="sr-only" htmlFor="site-search">
              Search
            </label>
            <div className="flex items-center rounded-md border border-line bg-mist px-3 py-1.5">
              <Search className="h-4 w-4 text-ink-soft" aria-hidden />
              <input
                id="site-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search texts and journeys"
                className="w-44 bg-transparent px-2 text-sm text-ink outline-none placeholder:text-ink-soft/70"
              />
            </div>
          </form>
          <button
            type="button"
            className="rounded-md p-2 hover:bg-mist lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-white px-4 py-4 lg:hidden">
          <form onSubmit={onSearch} className="mb-4 md:hidden">
            <label className="sr-only" htmlFor="mobile-search">
              Search
            </label>
            <input
              id="mobile-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search texts and journeys"
              className="w-full rounded-md border border-line bg-mist px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft/70"
            />
          </form>
          <nav className="grid gap-1" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-ink hover:bg-mist"
              >
                {item.label}
              </Link>
            ))}
            <p className="mt-2 border-t border-line px-3 pt-4 text-sm text-ink-soft">Explore</p>
            {exploreItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-ink hover:bg-mist"
              >
                {item.label}
                <span className="ml-2 text-sm text-ink-soft">{item.note}</span>
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
