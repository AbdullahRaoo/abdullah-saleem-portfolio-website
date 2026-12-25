import Link from "next/link";

import { articles, readingMinutes } from "@/lib/writing";

/**
 * Teaser for /writing. Engineers judge each other on how they explain a problem,
 * and an article is also the thing most likely to be found by search. A list,
 * because titles are what people choose an article by.
 */
export function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20">
      <h2 className="section-title">Notes from the projects</h2>

      <ul className="mt-8 divide-y divide-line border-y border-line sm:mt-10">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/writing/${a.slug}`}
              className="group grid gap-x-8 gap-y-2 py-7 md:grid-cols-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-strong"
            >
              <h3 className="font-display text-xl leading-snug text-text decoration-2 underline-offset-[5px] group-hover:underline md:col-span-5 md:text-[1.4rem]">
                {a.title}
              </h3>
              <p className="text-[16px] leading-relaxed text-muted md:col-span-5">{a.description}</p>
              <p className="text-[14px] text-muted md:col-span-2 md:text-right">
                {readingMinutes(a)} min read
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
