"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type HeroWorkItem = {
  slug: string;
  name: string;
  proof: string;
  src: StaticImageData;
  alt: string;
  /** A photo is centred; a screenshot is pinned top-left so its sidebar stays in view. */
  photo?: boolean;
};

/**
 * The window on the right of the opening: real screens from shipped projects,
 * one tab each. It replaced a mock admin panel with invented skill percentages.
 * Data is picked in components/sections/hero.tsx.
 *
 * Follows the ARIA tabs pattern: arrow keys move between tabs. Nothing advances
 * by itself. Below 1024px the hero hides this panel, and because the pictures are
 * lazy, phones never download them.
 */
export function HeroWork({ name, role, items }: { name: string; role: string; items: HeroWorkItem[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = items[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div>
          <p className="font-display text-xl font-bold leading-tight text-text">{name}</p>
          <p className="mt-0.5 text-[15px] text-muted">{role}</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-[13px] font-semibold text-text">
          <span className="size-2 rounded-full bg-[#3ecf8e]" aria-hidden="true" />
          Open to work
        </span>
      </div>

      <Link
        href={`/work/${current.slug}`}
        id="hero-work-panel"
        role="tabpanel"
        aria-labelledby={`hero-tab-${current.slug}`}
        className="group relative block min-h-0 flex-1 overflow-hidden border-y border-line bg-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal-strong"
      >
        {items.map((item, i) => (
          <Image
            key={item.slug}
            src={item.src}
            alt={i === active ? item.alt : ""}
            fill
            sizes="(min-width: 1024px) 56vw, 1px"
            className={`object-cover transition-opacity duration-300 ${item.photo ? "" : "object-left-top"} ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <span className="absolute bottom-3 right-3 rounded-md bg-[#0b1215] px-3 py-1.5 text-[13px] font-semibold text-white">
          Read the case study{" "}
          <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
            &rarr;
          </span>
        </span>
      </Link>

      <div role="tablist" aria-label="Recent work" onKeyDown={onKeyDown} className="grid grid-cols-4">
        {items.map((item, i) => (
          <button
            key={item.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`hero-tab-${item.slug}`}
            aria-selected={i === active}
            aria-controls="hero-work-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`border-l border-line px-4 py-3 text-left transition-colors first:border-l-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal-strong ${
              i === active ? "bg-ink [box-shadow:inset_0_2px_0_var(--color-primary)]" : "hover:bg-ink/60"
            }`}
          >
            <span className="block text-[14px] font-semibold text-text">{item.name}</span>
            <span className="mt-0.5 block text-[12.5px] leading-snug text-muted">{item.proof}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
