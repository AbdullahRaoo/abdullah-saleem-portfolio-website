import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { ProjectCard } from "@/components/project-card";
import { Footer } from "@/components/sections/footer";
import { Reveal } from "@/components/ui/reveal";
import { allWork, groupOf, workGroups } from "@/lib/projects";
import { breadcrumbs, personId, websiteId } from "@/lib/schema";
import { site } from "@/lib/site";
import { documentedWork } from "@/lib/stats";

const title = `Projects: full-stack platforms, computer vision, automation and business sites · ${site.name}`;
const description =
  "Case studies from a full-stack developer and computer vision engineer: platforms and SaaS, real-time vision on real hardware, AI agents and automation, and business sites.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${site.url}/work` },
  openGraph: { title, description, url: `${site.url}/work`, siteName: site.name },
};

/**
 * Rows of three with no gap at the end: when the count does not divide by three,
 * the first two or four cards sit two to a row and are larger.
 */
function halves(count: number) {
  const left = count % 3;
  return left === 0 ? 0 : left === 2 ? 2 : 4;
}

export default function WorkIndexPage() {
  const groups = workGroups
    .map((g) => ({ ...g, items: allWork.filter((p) => groupOf(p) === g.id) }))
    .filter((g) => g.items.length > 0);

  const listSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${site.url}/work#page`,
        url: `${site.url}/work`,
        name: "Projects",
        description,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: allWork.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${site.url}/work/${p.slug}`,
            name: p.name,
          })),
        },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={listSchema} />
      <FloatingNav />

      <main id="main" className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-28">
        {/* Header is static, not revealed: a reveal ships opacity 0 into the server
            HTML, and this block holds the page's LCP text. */}
        <Link
          href="/"
          className="-my-3 inline-block py-3 text-[13px] font-semibold text-muted transition-colors hover:text-text"
        >
          <span aria-hidden="true">&larr;</span> Back home
        </Link>

        <h1 className="font-display mt-6 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.02] tracking-tight text-text">
          Work I have shipped.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Platforms, business sites and storefronts, the automation between them, and the computer
          vision systems. {documentedWork} of them written up properly here, out of 120+ shipped:
          what each one is, what it took, and what it changed.
        </p>

        <nav aria-label="Project groups" className="mt-8 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-[13px] font-semibold text-muted transition-colors hover:border-muted hover:text-text"
            >
              {g.title} <span className="ml-2 font-normal tabular-nums">{g.items.length}</span>
            </a>
          ))}
        </nav>

        {groups.map((g) => {
          // A project without a screenshot is a line of text, not a stand-in picture.
          const pictured = g.items.filter((p) => p.media.kind === "image");
          const plain = g.items.filter((p) => p.media.kind !== "image");
          return (
          <section key={g.id} id={g.id} className="mt-16 scroll-mt-6">
            <h2 className="font-display text-2xl font-bold text-text">{g.title}</h2>
            <p className="mt-2 max-w-2xl text-[15px] text-muted">{g.blurb}</p>
            <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
              {pictured.map((project, i) => (
                <Reveal
                  key={project.slug}
                  className={
                    pictured.length === 1
                      ? "md:col-span-2 lg:col-span-6"
                      : i < halves(pictured.length)
                        ? "lg:col-span-3"
                        : "lg:col-span-2"
                  }
                >
                  <ProjectCard
                    project={project}
                    size={pictured.length === 1 ? "lead" : g.id === "sites" ? "compact" : "default"}
                  />
                </Reveal>
              ))}
            </div>
            {plain.length > 0 ? (
              <ul className="mt-12 divide-y divide-line border-y border-line">
                {plain.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}`} className="group grid gap-x-10 gap-y-1.5 py-5 md:grid-cols-12">
                      <h3 className="font-display text-xl leading-tight text-text decoration-2 underline-offset-[5px] group-hover:underline md:col-span-4">
                        {p.name}
                      </h3>
                      <div className="md:col-span-8">
                        <p className="text-[15px] leading-relaxed text-muted">{p.whatItIs}</p>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-text">
                          {p.metric ? `${p.metric.value} ${p.metric.label}. ` : ""}
                          <span className="text-muted">
                            {p.kind === "product" ? "Own product. " : ""}
                            {p.stack.slice(0, 4).join(", ")}
                          </span>
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
          );
        })}
      </main>

      <Footer />
    </>
  );
}
