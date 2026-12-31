"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { placeBelow } from "@/lib/popover";
import { exploreItems } from "@/lib/site";

export function ExploreMenu({ active }: { active: boolean }) {
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  return (
    <>
      <button
        ref={button}
        type="button"
        popoverTarget="explore-menu"
        className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm transition ${
          active ? "bg-wash-indigo text-indigo" : "text-ink-soft hover:bg-mist hover:text-indigo"
        }`}
      >
        Explore
        <ChevronDown className="h-4 w-4" aria-hidden />
      </button>
      <div
        ref={menu}
        id="explore-menu"
        popover="auto"
        onBeforeToggle={(event) => {
          if (event.newState === "open" && button.current) {
            placeBelow(button.current, event.currentTarget, 250);
          }
        }}
        className="popover p-2"
      >
        {exploreItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => menu.current?.hidePopover()}
            className="block rounded-md px-3 py-2 hover:bg-mist"
          >
            <span className="block text-sm font-medium text-indigo">{item.label}</span>
            <span className="block text-xs text-ink-soft">{item.note}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
