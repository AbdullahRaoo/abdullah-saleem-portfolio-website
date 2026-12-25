import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { mailto, site } from "@/lib/site";
import { stats } from "@/lib/stats";

/**
 * The introduction, deliberately placed after the console, where the words
 * get room instead of competing with the panels. The page's h1 is the name in
 * the hero; this headline is the first h2.
 */
export function Intro() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-28">
      <Reveal>
        <p className="eyebrow max-sm:hidden">Full-Stack Developer &amp; Computer Vision Engineer</p>
        <h2 className="font-display max-w-4xl sm:mt-5 text-[clamp(2.4rem,5.6vw,4.4rem)] font-extrabold leading-[1.0] tracking-tight text-text">
          I build the software a business{" "}
          <span className="text-signal-strong">actually runs on</span>.
        </h2>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-lg">
          Admin platforms and ERP, B2B sites and storefronts, and the automation that removes the
          manual work between them. And when a product needs to see, I build the computer vision
          inside it: real-time detection that ships on real hardware, not a notebook.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href={mailto()}>{site.cta.label}</Button>
          {site.resumeUrl ? (
            <Button href={site.resumeUrl} variant="ghost" download>
              Download CV
            </Button>
          ) : null}
          <Button href="#work" variant="ghost">
            View work
          </Button>
        </div>

        {/* The three facts a recruiter looks for before anything else. */}
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] text-muted">
          <span className="inline-flex items-center gap-2 font-medium text-text">
            <span className="size-2 rounded-full bg-[#3ecf8e]" aria-hidden="true" />
            Open to full-time roles and freelance
          </span>
          <span className="text-line" aria-hidden="true">
            /
          </span>
          <span>
            {site.location.city}, {site.location.country} ({site.location.timezone})
          </span>
          <span className="text-line" aria-hidden="true">
            /
          </span>
          <span>Remote worldwide</span>
        </p>
      </Reveal>

      {/* Stat strip */}
      <Reveal delay={0.05}>
        <dl className="mt-10 grid sm:mt-14 grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="font-display block text-3xl font-bold leading-none text-text">
                  {stat.value}
                </span>
                <span className="mt-2 block text-[15px] text-muted">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
