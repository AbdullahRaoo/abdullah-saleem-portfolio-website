"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type HeroWorkItem = {
  slug: string;
  /** Two or three plain words, under the thumbnail. */
  name: string;
  /** What it does, for someone who has never heard of it. */
  what: string;
  /** One fact, also stated on the project's page. */
  proof: string;
  src: StaticImageData;
  alt: string;
  /** Which part of the picture stays in view when it is cropped, 0 to 1. */
  focus: { x: number; y: number };
  /** The box drawn on the picture, in percent of the picture, and what it says. */
  mark: { x: number; y: number; w: number; h: number; label: string; alert?: boolean; end?: boolean };
};

const GREEN = "#3ecf8e";
const RED = "#c62f35";

/**
 * The window on the right of the opening. The portrait beside it is marked with a
 * detection box that says who it is; every picture here is marked the same way,
 * so the visitor is told what they are looking at instead of guessing.
 *
 * The picture is sized as a "cover" box in container units, so the mark is placed in
 * percent of the picture and stays on its subject at any window size.
 *
 * Follows the ARIA tabs pattern: arrow keys move between tabs. Nothing advances by
 * itself. Below 1024px the hero hides this panel, and because the pictures are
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
      <div className="flex items-center justify-between gap-4 px-5 py-3.5">
        <div>
          <p className="font-display text-xl font-bold leading-tight text-text">{name}</p>
          <p className="mt-0.5 text-[15px] leading-snug text-muted">{role}</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-[13px] font-semibold text-text">
          <span className="size-2 rounded-full bg-[#3ecf8e]" aria-hidden="true" />
          Open to work
        </span>
      </div>

      <div
        id="hero-work-panel"
        role="tabpanel"
        aria-labelledby={`hero-tab-${current.slug}`}
        className="flex min-h-0 flex-1 flex-col"
      >
        <Link
          href={`/work/${current.slug}`}
          className="group flex min-h-0 flex-1 flex-col focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal-strong"
        >
          <span className="relative block min-h-0 flex-1 overflow-hidden border-y border-line bg-ink [container-type:size]">
            {items.map((item, i) => {
              const on = i === active;
              const ratio = item.src.width / item.src.height;
              const w = `max(100cqw, ${(ratio * 100).toFixed(2)}cqh)`;
              const h = `max(100cqh, ${(100 / ratio).toFixed(2)}cqw)`;
              const { mark } = item;
              return (
                <span
                  key={item.slug}
                  aria-hidden={!on}
                  className={`absolute block transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
                  style={{
                    width: w,
                    height: h,
                    left: `calc((100cqw - ${w}) * ${item.focus.x})`,
                    top: `calc((100cqh - ${h}) * ${item.focus.y})`,
                  }}
                >
                  <Image src={item.src} alt={on ? item.alt : ""} fill sizes="(min-width: 1024px) 60vw, 1px" />
                  {on ? (
                    <span
                      className="hero-mark absolute rounded-[2px] border-2"
                      style={{
                        left: `${mark.x}%`,
                        top: `${mark.y}%`,
                        width: `${mark.w}%`,
                        height: `${mark.h}%`,
                        borderColor: mark.alert ? RED : GREEN,
                      }}
                    >
                      <span
                        className={`absolute bottom-full whitespace-nowrap px-2 py-1.5 text-[13px] font-semibold leading-none ${
                          mark.end ? "-right-0.5" : "-left-0.5"
                        }`}
                        style={{
                          backgroundColor: mark.alert ? RED : GREEN,
                          color: mark.alert ? "#ffffff" : "#08130d",
                        }}
                      >
                        {mark.label}
                      </span>
                    </span>
                  ) : null}
                </span>
              );
            })}
          </span>

          <span className="flex items-center justify-between gap-6 px-5 py-3.5">
            <span className="min-w-0">
              <span className="font-display block text-[1.15rem] font-bold leading-snug text-text xl:text-[1.3rem]">
                {current.what}
              </span>
              <span className="mt-0.5 block text-[14px] leading-snug text-muted">{current.proof}</span>
            </span>
            <span className="shrink-0 text-[14px] font-semibold text-text underline decoration-line decoration-2 underline-offset-4 transition-colors group-hover:decoration-text">
              See the project
            </span>
          </span>
        </Link>
      </div>

      <div
        role="tablist"
        aria-label="Choose a project"
        onKeyDown={onKeyDown}
        className="grid grid-cols-4 gap-2 border-t border-line bg-ink/50 p-2"
      >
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
            className={`flex min-w-0 items-center gap-2.5 rounded-lg border p-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-signal-strong ${
              i === active ? "border-muted bg-surface" : "border-transparent hover:bg-surface"
            }`}
          >
            <Image
              src={item.src}
              alt=""
              sizes="64px"
              className="h-10 w-14 shrink-0 rounded object-cover"
              style={{ objectPosition: `${item.focus.x * 100}% ${item.focus.y * 100}%` }}
            />
            <span className={`text-[13px] font-semibold leading-tight ${i === active ? "text-text" : "text-muted"}`}>
              {/* Break between words only, never inside "try-on". */}
              {item.name.split(" ").map((word) => (
                <span key={word}>
                  <span className="whitespace-nowrap">{word}</span>{" "}
                </span>
              ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
