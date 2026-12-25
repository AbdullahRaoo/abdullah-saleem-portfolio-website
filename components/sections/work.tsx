import Link from "next/link";

import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/ui/reveal";
import { allWork, selectedWork } from "@/lib/projects";

/**
 * Selected work: the featured case studies, each opening its own page. The
 * rest of the archive lives on /work.
 *
 * The first two (one camera system, one platform) get a full-width row each, so
 * the page has a clear lead instead of eight equal boxes.
 *
 * Below `md` the projects become a native scroll-snap row instead of a stack.
 * Stacked, eight of them were 5,185px of phone scrolling before the visitor
 * reached anything else. Each is 85% wide so the next one visibly peeks in.
 * There is no JS carousel: momentum, accessibility and keyboard focus all come
 * from the browser.
 */
export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 className="section-title">Selected work</h2>
        <Link
          href="/work"
          className="-my-2.5 py-2.5 text-[15px] font-medium text-text underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-text"
        >
          All {allWork.length} case studies
        </Link>
      </div>

      <Reveal>
        <ul
          aria-label="Selected projects"
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-16 md:overflow-visible md:px-0 md:pb-0"
        >
          {selectedWork.map((project, i) => (
            <li
              key={project.slug}
              className={`flex w-[85%] shrink-0 snap-start md:w-auto ${i < 2 ? "lg:col-span-2" : ""}`}
            >
              <ProjectCard project={project} size={i < 2 ? "lead" : "default"} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
