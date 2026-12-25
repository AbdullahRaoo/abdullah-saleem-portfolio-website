"use client";

import { useRef, type ReactNode } from "react";

import { useInView } from "@/components/ui/use-in-view";

/**
 * The single scroll-reveal used across the page: fade plus a 12px rise, once.
 * One reveal, applied consistently, reads as intent. Several different reveals
 * read as an effects demo.
 *
 * Plain CSS transition plus one IntersectionObserver. It used to be framer-motion,
 * which was the only thing the page used it for and cost ~50KB of JavaScript and a
 * hydrated motion component per reveal, on the phones that could least afford it.
 *
 * `data-reveal` is the hook the <noscript> rule in layout.tsx targets, so this
 * content is not stranded at opacity 0 when JS never runs.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
