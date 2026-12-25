"use client";

import { useRef } from "react";

import { useInView } from "@/components/ui/use-in-view";

/**
 * The wire motif, reused as a section divider. It draws left-to-right as you
 * scroll into a section, then a node settles onto it.
 *
 * Built from a scaled div rather than an SVG path so the node stays perfectly
 * round at any viewport width (a stretched viewBox would oval it). The node is
 * muted, never amber: dividers are structure, not action. The drawing is CSS
 * (`[data-wire]` in globals.css), triggered by the same observer as every other
 * reveal on the page.
 */
export function SectionWire({ label }: { label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref, 40);

  return (
    <div ref={ref} data-wire="" className="relative flex items-center gap-4 py-2" aria-hidden="true">
      <div className="wire-rule wire-line h-px w-full" />

      {label ? <span className="eyebrow shrink-0 whitespace-nowrap">{label}</span> : null}

      <span className="wire-node size-1.5 shrink-0 rounded-full bg-line" />
    </div>
  );
}
