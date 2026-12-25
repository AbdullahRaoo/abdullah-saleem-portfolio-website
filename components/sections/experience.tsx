import { Button } from "@/components/ui/button";
import { awards, education, experience } from "@/lib/experience";
import { site } from "@/lib/site";

/**
 * The part a recruiter scans first: who, where, when. Titles, employers and
 * dates in a plain list, with education alongside, and the CV one click away.
 * Deliberately text, not cards: this is the section people read like a CV.
 */
export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20">
      <h2 className="section-title">Experience</h2>

        <ol className="mt-10 divide-y divide-line border-y border-line">
          {experience.map((role) => (
            <li key={role.title} className="grid gap-3 py-7 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <p className="text-[14px] font-semibold text-text">{role.period}</p>
                <p className="mt-1 text-[14px] text-muted">{role.place}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-xl font-bold leading-snug text-text">{role.title}</h3>
                <p className="mt-1 text-[15px] font-medium text-muted">{role.org}</p>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{role.summary}</p>
              </div>
            </li>
          ))}

          <li className="grid gap-3 py-7 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="text-[14px] font-semibold text-text">{education.period}</p>
              <p className="mt-1 text-[14px] text-muted">{education.place}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="font-display text-xl font-bold leading-snug text-text">{education.degree}</h3>
              <p className="mt-1 text-[15px] font-medium text-muted">{education.school}</p>
              <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted marker:text-line">
                {awards.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </li>
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {site.resumeUrl ? (
            <Button href={site.resumeUrl} variant="ghost" download>
              Download CV (PDF)
            </Button>
          ) : null}
          <Button href="/resume" variant="ghost">
            Read the full résumé
          </Button>
        </div>
    </section>
  );
}
