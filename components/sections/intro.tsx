import Link from "next/link";

import { Button } from "@/components/ui/button";
import { site, socialLinks } from "@/lib/site";
import { results } from "@/lib/stats";

/**
 * The introduction. Left: what I do, with three real examples in the first
 * paragraph. Right: the facts a recruiter looks for before reading anything.
 * Below: results, each linked to the project that produced it, so no number
 * stands on the page without somewhere to check it.
 *
 * The page's h1 is the name in the hero; this headline is the first h2.
 */
export function Intro() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:pb-20 sm:pt-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-8">
          <h2 className="font-display max-w-3xl text-balance text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.04] text-text">
            I build web platforms and computer vision systems, start to finish.
          </h2>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-lg">
            Recent work: a gifting platform with local payments in Colombia, a camera station that
            measures garments on a factory line, and a drone that finds people from the air. I do
            the models, the back end, the interface and the deployment.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#contact">{site.cta.label}</Button>
            {site.resumeUrl ? (
              <Button href={site.resumeUrl} variant="ghost" download>
                Download CV
              </Button>
            ) : null}
          </div>
        </div>

        <dl className="grid content-start gap-x-6 gap-y-5 text-[15px] leading-snug sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:pt-3">
          <div>
            <dt className="text-muted">Open to</dt>
            <dd className="mt-1 font-medium text-text">Full-time roles and freelance projects</dd>
          </div>
          <div>
            <dt className="text-muted">Based in</dt>
            <dd className="mt-1 font-medium text-text">
              {site.location.city}, {site.location.country} ({site.location.timezone}), remote
              worldwide
            </dd>
          </div>
          <div>
            <dt className="text-muted">Experience</dt>
            <dd className="mt-1 font-medium text-text">
              4 years full-stack, 3 of them with computer vision
            </dd>
          </div>
          <div>
            <dt className="text-muted">Profiles</dt>
            <dd className="mt-1 flex flex-wrap gap-x-5">
              {socialLinks().map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-my-2.5 py-2.5 font-medium text-text underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-text"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <ul
        aria-label="Results"
        className="mt-14 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-line pt-8 lg:mt-20 lg:grid-cols-4"
      >
        {results.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="group block">
              <span className="font-display block text-[1.75rem] leading-none text-text sm:text-4xl">
                {r.value}
              </span>
              <span className="mt-3 block text-[15px] leading-snug text-muted">{r.label}</span>
              <span className="mt-1.5 block text-[15px] font-medium text-text underline decoration-line decoration-2 underline-offset-4 transition-colors group-hover:decoration-text">
                {r.source}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
