import Link from "next/link";

import { skills } from "@/lib/capabilities";
import { getProject } from "@/lib/projects";

/**
 * Skills as a table: the area, the tools, and the projects that used them. A
 * list of logos proves nothing; the last column is the part an engineer reads.
 */
export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20"
    >
      <h2 className="section-title">Tools, and where I used them</h2>

      <dl className="mt-8 divide-y divide-line border-y border-line sm:mt-10">
        {skills.map((row) => (
          <div key={row.area} className="grid gap-x-8 gap-y-1.5 py-5 md:grid-cols-12">
            <dt className="font-semibold text-text md:col-span-3">{row.area}</dt>
            <dd className="text-[16px] leading-relaxed text-muted md:col-span-5">
              {row.tools.join(", ")}
            </dd>
            <dd className="flex flex-wrap gap-x-5 text-[15px] md:col-span-4">
              {row.projects.map((slug) => {
                const p = getProject(slug);
                return p ? (
                  <Link
                    key={slug}
                    href={`/work/${slug}`}
                    className="-my-1 py-1.5 text-text underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-text"
                  >
                    {p.name}
                  </Link>
                ) : null;
              })}
              {row.job ? (
                <a
                  href="#experience"
                  className="-my-1 py-1.5 text-text underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-text"
                >
                  {row.job}
                </a>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
