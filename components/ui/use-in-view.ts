"use client";

import { useEffect, type RefObject } from "react";

/**
 * Marks an element `data-in` the first time it scrolls into view, then stops
 * watching. CSS does the animating (see the reveal rules in globals.css); this is
 * the only JavaScript involved, one IntersectionObserver per element, no library.
 *
 * `margin` matches the old behaviour: the element must be 80px inside the
 * viewport before it counts, so a reveal is never spent on a sliver at the edge.
 */
export function useInView(ref: RefObject<HTMLElement | null>, margin = 80) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No observer support or reduced motion: show it straight away.
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.setAttribute("data-in", "");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.setAttribute("data-in", "");
          io.disconnect();
        }
      },
      { rootMargin: `0px 0px -${margin}px 0px` }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
}
