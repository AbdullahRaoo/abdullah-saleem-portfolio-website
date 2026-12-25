import Image from "next/image";

import type { Project } from "@/lib/projects";

/**
 * The visual on top of a project card.
 *
 * On a card, a screenshot fills the frame from its top-left, like a window onto
 * the product. A photo (`focus: "center"`) is centred instead. The try-on strips would lose their meaning cropped, so they set
 * `fit: "contain"` and are shown whole. The case-study page passes
 * `whole` and always gets the full picture.
 *
 * Projects with no screenshot get a diagram of how the system works instead.
 */
export function ProjectVisual({
  project,
  priority = false,
  whole = false,
  wide = false,
}: {
  project: Project;
  /** True for a lead image that is above the fold; cards below it stay low priority. */
  priority?: boolean;
  /** Show the entire picture at its own shape instead of filling a 16:10 card. */
  whole?: boolean;
  /** The lead rows show a larger picture. */
  wide?: boolean;
}) {
  if (project.media.kind === "image") {
    const { src, focus, fit } = project.media;
    const contain = whole || fit === "contain";
    return (
      <div
        className={`relative w-full overflow-hidden bg-ink ${whole ? "" : "aspect-[16/10] rounded-lg border border-line"}`}
        style={whole ? { aspectRatio: `${src.width} / ${src.height}` } : undefined}
      >
        <Image
          src={src}
          alt={project.media.alt}
          fill
          sizes={wide ? "(min-width: 1024px) 720px, 85vw" : "(min-width: 768px) 46vw, 85vw"}
          priority={priority}
          // A card is below the fold on first load. Low priority keeps it from sharing
          // bandwidth with the portrait, which is the page's Largest Contentful Paint.
          fetchPriority={priority ? "high" : "low"}
          className={`media-img ${
            contain ? "object-contain" : focus === "center" ? "object-cover" : "object-cover object-left-top"
          }`}
        />
      </div>
    );
  }

  const steps = project.media.steps;
  return (
    <div className="cv-panel relative flex aspect-[16/10] w-full flex-col justify-between gap-4 overflow-hidden rounded-lg border border-line p-6">
      <p className="text-[13px] font-medium text-muted">How it works</p>

      <ol className="relative flex flex-col gap-2">
        {steps.map((step) => (
          <li key={step.label} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${step.role === "ai" ? "bg-primary" : "bg-line"}`}
            />
            <span
              className={`text-[15px] leading-snug ${
                step.role === "ai" ? "font-semibold text-text" : "text-text/80"
              }`}
            >
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
