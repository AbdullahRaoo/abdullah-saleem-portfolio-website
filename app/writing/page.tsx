import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { breadcrumbs, personId, websiteId } from "@/lib/schema";
import { site } from "@/lib/site";
import { articles, readingMinutes } from "@/lib/writing";

const title = `Writing: computer vision, drones and shipping to a factory floor · ${site.name}`;
const description =
  "Short technical write-ups from real projects: why a safety camera should never alarm on one frame, how a drone turns a pixel into a GPS position, and measuring garments with a camera.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${site.url}/writing` },
  openGraph: { title, description, url: `${site.url}/writing`, siteName: site.name },
};

const fmt = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export default function WritingIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${site.url}/writing#blog`,
        url: `${site.url}/writing`,
        name: `${site.name}: writing`,
        description,
        isPartOf: { "@id": websiteId },
        author: { "@id": personId },
        blogPost: articles.map((a) => ({
          "@type": "BlogPosting",
          headline: a.title,
          url: `${site.url}/writing/${a.slug}`,
          datePublished: a.published,
        })),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Writing", path: "/writing" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <FloatingNav />

      <main id="main" className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8 sm:pt-28">
        <Link
          href="/"
          className="-my-3 inline-block py-3 text-[13px] font-semibold text-muted transition-colors hover:text-text"
        >
          <span aria-hidden="true">&larr;</span> Back home
        </Link>

        <h1 className="font-display mt-6 text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-[1.03] tracking-tight text-text">
          Writing
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Short write-ups from projects I have shipped: what went wrong, what I would build
          differently, and what the real constraint turned out to be.
        </p>

        <ul className="mt-12 divide-y divide-line border-y border-line">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/writing/${a.slug}`} className="group block py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-strong">
                <p className="text-[13px] font-medium text-muted">
                  <time dateTime={a.published}>{fmt(a.published)}</time>
                  <span className="mx-2 text-line" aria-hidden="true">
                    /
                  </span>
                  {readingMinutes(a)} min read
                </p>
                <h2 className="font-display mt-3 text-2xl font-bold leading-snug text-text transition-colors group-hover:text-signal-strong">
                  {a.title}
                </h2>
                <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">{a.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </>
  );
}
