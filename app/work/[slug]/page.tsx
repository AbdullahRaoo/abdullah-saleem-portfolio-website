import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { ProjectVisual } from "@/components/project-visual";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { allWork, getProject } from "@/lib/projects";
import { projectGraph } from "@/lib/schema";
import { mailto, site } from "@/lib/site";
import { testimonialFor } from "@/lib/testimonials";
import { getArticle } from "@/lib/writing";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allWork.map((p) => ({ slug: p.slug }));
}

/** Keep the brand on the title when it fits, drop it when it would push the title past what Google shows. */
function pageTitle(name: string, metaTitle?: string) {
  if (!metaTitle) return `${name} · ${site.name}`;
  const withBrand = `${metaTitle} · ${site.name}`;
  return withBrand.length <= 72 ? withBrand : metaTitle;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = pageTitle(project.name, project.metaTitle);
  const description = project.metaDescription ?? project.whatItIs;
  const url = `${site.url}/work/${project.slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, siteName: site.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-6">
      <h2 className="eyebrow">{label}</h2>
      <p className="mt-3 text-[16px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-2 text-[14px] leading-snug text-text/90">{children}</dd>
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const testimonial = testimonialFor(project.slug);
  const others = allWork.filter((p) => p.slug !== project.slug).slice(0, 3);
  const articles = (project.writing ?? [])
    .map((s) => getArticle(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const links = [
    ...(project.href ? [{ label: "Visit the live site", href: project.href }] : []),
    ...(project.links ?? []),
  ];

  return (
    <>
      <JsonLd data={projectGraph(project)} />
      <FloatingNav />

      <main id="main" className="mx-auto max-w-4xl px-5 pb-24 pt-14 sm:px-8 sm:pt-28">
        <Link
          href="/work"
          className="-my-3 inline-block py-3 text-[13px] font-semibold text-muted transition-colors hover:text-text"
        >
          <span aria-hidden="true">&larr;</span> All work
        </Link>

        <div className="mt-6 flex items-center gap-2 text-[13px] font-medium text-muted">
          <span>{project.discipline}</span>
          {project.year ? (
            <>
              <span className="text-line" aria-hidden="true">
                /
              </span>
              <span>{project.year}</span>
            </>
          ) : null}
        </div>

        <h1 className="font-display mt-3 text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-[1.03] tracking-tight text-text">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text/90">{project.whatItIs}</p>

        {project.role || project.client || project.kind ? (
          <dl className="mt-7 grid gap-x-8 gap-y-5 border-y border-line py-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.role ? <Fact label="My role">{project.role}</Fact> : null}
            {project.client ? <Fact label="Built for">{project.client}</Fact> : null}
            {project.kind === "product" ? (
              <Fact label="Type">A product I built and run myself</Fact>
            ) : null}
          </dl>
        ) : null}

        <div className="mt-9 overflow-hidden rounded-xl border border-line bg-surface">
          <ProjectVisual project={project} priority whole />
        </div>
        {project.mediaNote ? (
          <p className="mt-3 text-[13px] text-muted">{project.mediaNote}</p>
        ) : null}

        {project.metric ? (
          <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="font-display text-4xl font-bold text-text">{project.metric.value}</span>
            <span className="text-[17px] text-muted">{project.metric.label}</span>
          </p>
        ) : null}

        <div className="mt-10 flex flex-col gap-8">
          <Block label="The problem">{project.problem}</Block>
          <Block label="What I built">{project.built}</Block>
          <Block label="The outcome">{project.outcome}</Block>

          {project.lessons?.length ? (
            <div className="border-t border-line pt-6">
              <h2 className="eyebrow">What I learned</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-muted marker:text-line">
                {project.lessons.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.gallery?.length ? (
            <div className="border-t border-line pt-6">
              <h2 className="eyebrow">Inside it</h2>
              <div className="mt-5 flex flex-col gap-8">
                {project.gallery.map((shot) => (
                  <figure key={shot.caption}>
                    <div className="overflow-hidden rounded-xl border border-line bg-ink">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        sizes="(min-width: 896px) 896px, 92vw"
                        className={
                          // A phone-shaped capture keeps a phone's width instead of being blown up.
                          shot.src.height > shot.src.width * 1.4
                            ? "mx-auto h-auto w-full max-w-[385px]"
                            : "h-auto w-full"
                        }
                      />
                    </div>
                    <figcaption className="mt-3 text-[14px] leading-relaxed text-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : null}

          <div className="border-t border-line pt-6">
            <h2 className="eyebrow">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-line bg-surface px-2.5 py-1 text-[13px] font-medium text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {testimonial ? (
            <figure className="border-t border-line pt-6">
              <h2 className="eyebrow">What the client said</h2>
              <blockquote className="mt-3 border-l-2 border-primary/50 pl-4 text-[16px] leading-relaxed text-text/90">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-3 pl-4 text-[13px] text-muted">
                {testimonial.company}, {testimonial.author}
              </figcaption>
            </figure>
          ) : null}

          {links.length ? (
            <div className="border-t border-line pt-6">
              <h2 className="eyebrow">See it</h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-my-2 inline-block py-3 text-[15px] font-semibold text-signal-strong underline underline-offset-4"
                    >
                      {l.label} <span aria-hidden="true">&#8599;</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {articles.length ? (
            <div className="border-t border-line pt-6">
              <h2 className="eyebrow">Go deeper</h2>
              <ul className="mt-3 flex flex-col gap-1">
                {articles.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/writing/${a.slug}`}
                      className="-my-2 inline-block py-3 text-[15px] font-semibold text-text underline underline-offset-4 transition-colors hover:text-signal-strong"
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Next actions */}
        <div className="mt-16 rounded-xl border border-line bg-surface p-7 sm:p-9">
          <h2 className="font-display text-2xl font-bold text-text">Working on something like this?</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            Tell me what you are trying to build. I will tell you honestly whether it is worth doing.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={mailto()}>{site.cta.label}</Button>
            <Button href="/work" variant="ghost">
              See all work
            </Button>
          </div>
        </div>

        {others.length > 0 ? (
          <div className="mt-16 border-t border-line pt-8">
            <h2 className="eyebrow">More work</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group flex items-baseline justify-between gap-4 rounded-lg border border-line bg-surface px-4 py-3 transition-colors hover:border-primary/40"
                  >
                    <span className="font-display text-[17px] font-bold text-text">{p.name}</span>
                    <span className="shrink-0 text-[13px] text-muted">{p.discipline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </main>

      <Footer />
    </>
  );
}
