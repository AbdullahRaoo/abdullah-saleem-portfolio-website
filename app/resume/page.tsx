import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import {
  awards,
  certifications,
  education,
  experience,
  languages,
  resumeProjects,
  skillGroups,
} from "@/lib/experience";
import { getProject } from "@/lib/projects";
import { breadcrumbs, contentUpdated, personId, websiteId } from "@/lib/schema";
import { site } from "@/lib/site";

const title = `Résumé: Full-Stack Developer and Computer Vision Engineer · ${site.name}`;
const description =
  "Résumé of Abdullah Saleem, full-stack developer and computer vision engineer in Islamabad: experience, education, skills and selected projects. Download as a PDF.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${site.url}/resume` },
  openGraph: { title, description, url: `${site.url}/resume`, siteName: site.name },
};

const firstSentence = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Section heading: a plain heading on screen, a ruled caps label on paper. */
function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display mt-12 border-b border-line pb-2 text-2xl leading-tight text-text print:font-sans print:font-semibold print:mt-4 print:border-black print:pb-1 print:text-[9pt] print:uppercase print:tracking-[0.1em] print:text-black">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  const projects = resumeProjects
    .map((slug) => getProject(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/resume#page`,
        url: `${site.url}/resume`,
        name: title,
        description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: contentUpdated,
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Résumé", path: "/resume" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <div className="print:hidden">
        <FloatingNav />
      </div>

      <main
        id="main"
        className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8 sm:pt-28 print:max-w-none print:p-0 print:text-[10pt] print:leading-snug"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="-my-3 inline-block py-3 text-[13px] font-semibold text-muted transition-colors hover:text-text"
          >
            <span aria-hidden="true">&larr;</span> Back home
          </Link>
          {site.resumeUrl ? (
            <Button href={site.resumeUrl} download>
              Download PDF
            </Button>
          ) : null}
        </div>

        <header className="mt-8 print:mt-0">
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold leading-none tracking-tight text-text print:text-[24pt]">
            {site.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-muted print:mt-1 print:text-[12pt]">{site.role}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-muted print:mt-2 print:text-[9.5pt]">
            <li>
              {site.location.city}, {site.location.country} ({site.location.timezone})
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.url} className="underline underline-offset-4">
                {host(site.url)}
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} className="underline underline-offset-4">
                {host(site.links.linkedin)}
              </a>
            </li>
            <li>
              <a href={site.links.github} className="underline underline-offset-4">
                {host(site.links.github)}
              </a>
            </li>
          </ul>
        </header>

        <H>Summary</H>
        <p className="mt-4 text-[16px] leading-relaxed text-text/90 print:mt-2 print:text-[10pt]">
          Full-stack developer and computer vision engineer. Four years shipping production software,
          three of them on real-time vision that runs on real hardware: an inspection system on a
          live factory line, hard-hat monitoring for construction sites, and a search-and-rescue
          drone. 120+ projects delivered for clients. Open to full-time roles and select freelance
          work, remote or in Islamabad.
        </p>

        <H>Experience</H>
        <ol className="mt-2 divide-y divide-line print:divide-neutral-300">
          {experience.map((role) => (
            <li key={role.title} className="py-5 print:py-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-display text-lg font-bold text-text print:text-[11pt]">
                  {role.title}
                </h3>
                <p className="text-[14px] font-medium text-muted print:text-[9.5pt]">{role.period}</p>
              </div>
              <p className="text-[14px] text-muted print:text-[9.5pt]">
                {role.org}, {role.place}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-text/90 marker:text-line print:mt-1 print:space-y-0 print:text-[9.5pt]">
                {role.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <H>Selected projects</H>
        <ul className="mt-4 space-y-3 print:mt-2 print:space-y-1">
          {projects.map((p) => (
            <li key={p.slug} className="text-[15px] leading-relaxed text-text/90 print:text-[9.5pt]">
              <Link
                href={`/work/${p.slug}`}
                className="font-semibold text-text underline underline-offset-4"
              >
                {p.name}
              </Link>
              {": "}
              {firstSentence(p.whatItIs)}
              {p.metric ? (
                <span className="text-muted">
                  {" "}
                  ({p.metric.value} {p.metric.label})
                </span>
              ) : null}
            </li>
          ))}
        </ul>

        <H>Education</H>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 print:mt-2">
          <h3 className="font-display text-lg font-bold text-text print:text-[11pt]">
            {education.degree}
          </h3>
          <p className="text-[14px] font-medium text-muted print:text-[9.5pt]">{education.period}</p>
        </div>
        <p className="text-[14px] text-muted print:text-[9.5pt]">
          {education.school}, {education.place}
        </p>

        <H>Awards</H>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-text/90 marker:text-line print:mt-2 print:space-y-0 print:text-[9.5pt]">
          {awards.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>

        <H>Skills</H>
        <dl className="mt-4 space-y-2 print:mt-2 print:space-y-0.5">
          {skillGroups.map((g) => (
            <div key={g.label} className="text-[15px] leading-relaxed print:text-[9.5pt]">
              <dt className="inline font-semibold text-text">{g.label}: </dt>
              <dd className="inline text-text/90">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <H>Certifications and languages</H>
        <p className="mt-4 text-[15px] leading-relaxed text-text/90 print:mt-2 print:text-[9.5pt]">
          {certifications.map((c) => `${c.name} (${c.year})`).join("; ")}.
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-text/90 print:mt-1 print:text-[9.5pt]">
          Languages: {languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}.
        </p>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}
