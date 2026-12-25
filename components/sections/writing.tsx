import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionWire } from "@/components/ui/section-wire";
import { articles, readingMinutes } from "@/lib/writing";

/**
 * Teaser for /writing. Engineers judge each other on how they explain a hard
 * part, and a short article is also the thing most likely to be found by search
 * and linked to. Three, each about a project already shown above.
 */
export function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-28">
      <SectionWire label="Writing" />

      <Reveal>
        <h2 className="font-display mt-10 max-w-2xl text-[clamp(1.9rem,4vw,2.6rem)] font-bold leading-tight text-text">
          How I think about the hard parts.
        </h2>
        <p className="mt-5 max-w-xl text-muted">
          Short write-ups from the projects above: what went wrong, what I would build differently,
          and what the real constraint turned out to be.
        </p>
      </Reveal>

      <Reveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug} className="flex">
              <Link
                href={`/writing/${a.slug}`}
                className="group flex w-full flex-col rounded-xl border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-strong"
              >
                <p className="text-[12px] font-medium text-muted">
                  {a.tags[0]} <span className="text-line">/</span> {readingMinutes(a)} min read
                </p>
                <h3 className="font-display mt-3 text-xl font-bold leading-snug text-text">{a.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{a.description}</p>
                <span className="mt-5 text-[13px] font-semibold text-signal-strong">
                  Read the article{" "}
                  <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <div className="mt-10 text-center">
          <Button href="/writing" variant="ghost">
            All writing
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
