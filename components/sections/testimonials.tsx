import Link from "next/link";

import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { testimonials as all, type Testimonial } from "@/lib/testimonials";

const [lead, ...others] = all.filter((t) => t.featured);

/** Who said it, and the project they were talking about. */
function Source({ t }: { t: Testimonial }) {
  const project = getProject(t.project);
  return (
    <figcaption className="mt-4 text-[15px] leading-snug text-muted">
      <span className="font-medium text-text">{t.company}</span>, {t.author.toLowerCase()}
      {project ? (
        <>
          {". "}
          <Link
            href={`/work/${project.slug}`}
            className="-my-2.5 inline-block py-2.5 text-text underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-text"
          >
            See the project
            <span className="sr-only">: {project.name}</span>
          </Link>
        </>
      ) : null}
    </figcaption>
  );
}

/**
 * Client quotes, verbatim. One is set large because it says the most; the rest
 * sit beside it as plain text. Quotes that are not featured appear on their own
 * project's page. `site.proofNote` discloses that some work was done in a team.
 */
export function Testimonials() {
  if (!lead) return null;

  return (
    <section id="testimonials" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="section-title">What clients said</h2>

        <div className="mt-8 grid gap-12 lg:mt-10 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-7">
            <blockquote className="font-display text-pretty text-[clamp(1.45rem,2.7vw,2.15rem)] font-medium! leading-[1.28] text-text">
              &ldquo;{lead.quote}&rdquo;
            </blockquote>
            <Source t={lead} />
          </figure>

          <ul className="divide-y divide-line lg:col-span-5">
            {others.map((t) => (
              <li key={t.project} className="py-6 first:pt-0 last:pb-0">
                <figure>
                  <blockquote className="text-[15px] leading-relaxed text-text">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <Source t={t} />
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-[14px] text-muted">{site.proofNote}</p>
      </div>
    </section>
  );
}
