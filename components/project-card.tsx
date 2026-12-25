import { ProjectVisual } from "@/components/project-visual";
import type { Project } from "@/lib/projects";
import Link from "next/link";

/**
 * A project: its picture, then its text on the page background. No box around
 * the two, because the screenshot already has an edge and a second frame around
 * every project is what made the grid look like a template. The whole thing is
 * one link to the case study.
 *
 * `size` sets how much weight a project gets. "lead" is a wide row with the
 * picture beside the text. "compact" is for the small business sites, where the
 * picture says most of it.
 */
export function ProjectCard({
  project,
  headingLevel = 3,
  size = "default",
}: {
  project: Project;
  size?: "lead" | "default" | "compact";
  /** 3 inside a section that already has its own h2; 2 directly under an h1. */
  headingLevel?: 2 | 3;
}) {
  const Heading = (headingLevel === 2 ? "h2" : "h3") as "h2" | "h3";
  const lead = size === "lead";
  const compact = size === "compact";

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group flex w-full flex-col gap-5 ${lead ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12" : ""} rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-strong`}
    >
      <div className={lead ? "lg:col-span-8" : ""}>
        <ProjectVisual project={project} wide={lead} />
      </div>

      <div className={lead ? "lg:col-span-4" : ""}>
        <Heading
          className={`font-display leading-tight text-text decoration-2 underline-offset-[5px] group-hover:underline ${
            lead ? "text-2xl lg:text-4xl" : compact ? "text-lg" : "text-2xl"
          }`}
        >
          {project.name}
        </Heading>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.whatItIs}</p>

        {project.metric && !compact ? (
          <p className="mt-3 text-[15px] leading-relaxed text-text">
            <strong className="font-semibold">{project.metric.value}</strong> {project.metric.label}
          </p>
        ) : null}

        {compact ? null : (
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            {project.kind === "product" ? "Own product. " : ""}
            {project.stack.slice(0, 4).join(", ")}
            {project.year ? `. ${project.year}` : ""}
          </p>
        )}
      </div>
    </Link>
  );
}
