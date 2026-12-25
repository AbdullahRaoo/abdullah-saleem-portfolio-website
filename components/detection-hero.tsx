import Image from "next/image";

import { site } from "@/lib/site";

/**
 * The CV half of the console: the real portrait with a single detection box.
 *
 * Deliberately minimal, one `person` box carrying the confidence and the name,
 * and nothing else. No face box, no telemetry chrome.
 *
 * The portrait stands on the bottom edge and reaches up to 9% from the top,
 * so there is no empty band over the head. In a panel taller than it is wide it is
 * a little wider than the panel, at most 26%, which trims only the shoulders. The
 * panel is a size container, so this is pure CSS at any size, with no measuring in
 * JS and no layout shift.
 *
 * The detection box hangs from the same top, so it always sits just above the hair.
 *
 * The overlay elements start hidden (inline opacity) and are revealed by the
 * cinematic timeline in components/cinematic-hero.tsx. A <noscript> rule in the
 * root layout forces them visible if JS never runs.
 */

const GREEN = "#3ecf8e";

/** Side of the square portrait, and the gap that leaves above it. */
const SIDE = "max(100cqw, min(91cqh, 126cqw))";
const TOP = `max(9cqh, 100cqh - ${SIDE})`;

export function DetectionHero() {
  return (
    <div className="cv-panel relative h-full min-h-[14rem] w-full overflow-hidden rounded-xl border border-line bg-surface [container-type:size] lg:min-h-[22rem]">
      <div
        className="absolute aspect-square"
        style={{ width: SIDE, top: TOP, left: `calc((100cqw - ${SIDE}) / 2)` }}
      >
        <Image
          src={site.photo}
          alt={`${site.name}, ${site.role}`}
          fill
          priority
          quality={64}
          sizes="(min-width: 1024px) 46vw, 92vw"
          className="object-cover"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* One-shot scan sweep, played while the detection resolves. The wrapper is
            panel-high and slides down by its own height, so the line crosses the whole
            frame on transform alone. Animating `top` instead scored as layout shift. */}
        <div className="det-scan absolute inset-x-0 top-0 h-full" style={{ opacity: 0 }}>
          <div className="det-scan-line h-px w-full" style={{ backgroundColor: GREEN }} />
        </div>

        {/* The single detection box. */}
        <div
          className="det-box absolute bottom-[3cqw] left-[3cqw] right-[3cqw] rounded-[2px] border-2"
          style={{ borderColor: GREEN, opacity: 0, top: `calc(${TOP} - 2.5cqw)` }}
        >
          <span
            className="det-label absolute -top-[19px] left-[-2px] whitespace-nowrap px-2 py-1 text-[11px] font-semibold leading-none"
            style={{ backgroundColor: GREEN, color: "#08130d", opacity: 0 }}
          >
            person 0.98 · {site.name}
          </span>
        </div>
      </div>
    </div>
  );
}
