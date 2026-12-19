"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Menu, Search, X } from "lucide-react";

import { navItems, siteName } from "@/lib/site";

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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-indigo/95 text-paper-raised backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="min-w-0">
          <span className="block font-serif text-xl tracking-tight">{siteName}</span>
          <span className="hidden text-xs text-paper-raised/70 sm:block">
            Indian thought, connected
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.replace(/\/$/, ""));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-sm transition ${
                  active ? "bg-white/12 text-white" : "text-paper-raised/80 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <form onSubmit={onSearch} className="hidden items-center md:flex">
            <label className="sr-only" htmlFor="site-search">
              Search
            </label>
            <div className="flex items-center rounded-full bg-white/10 px-3 py-1.5">
              <Search className="h-4 w-4 text-paper-raised/70" aria-hidden />
              <input
                id="site-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search texts and ideas"
                className="w-44 bg-transparent px-2 text-sm text-white outline-none placeholder:text-paper-raised/50"
              />
            </div>
          </form>
          <button
            type="button"
            className="rounded-full p-2 hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 px-4 py-4 lg:hidden">
          <form onSubmit={onSearch} className="mb-4 md:hidden">
            <label className="sr-only" htmlFor="mobile-search">
              Search
            </label>
            <input
              id="mobile-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search texts and ideas"
              className="w-full rounded-2xl bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-paper-raised/50"
            />
          </form>
          <nav className="grid gap-1" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-paper-raised/90 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
