import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { ProjectCard } from "@/components/project-card";
import { ProjectVisual } from "@/components/project-visual";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { allWork, getProject, groupOf } from "@/lib/projects";
import { projectGraph } from "@/lib/schema";
import { site } from "@/lib/site";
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
    <div className="pt-2">
      <h2 className="font-display text-2xl leading-tight text-text">{label}</h2>
      <p className="mt-3 text-[16px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[15px] text-muted">{label}</dt>
      <dd className="mt-1 text-[15px] font-medium leading-snug text-text">{children}</dd>
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const testimonial = testimonialFor(project.slug);
  // Same kind of work first, so a visitor who came for vision sees more vision.
  const group = groupOf(project);
  const others = allWork
    .filter((p) => p.slug !== project.slug && p.media.kind === "image")
    .sort((a, b) => Number(groupOf(b) === group) - Number(groupOf(a) === group))
    .slice(0, 3);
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

        {links.length ? (
          <ul className="mt-5 flex flex-wrap gap-x-6">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-my-1 inline-block py-2.5 text-[16px] font-medium text-text underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-text"
                >
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <dl className="mt-7 grid gap-x-8 gap-y-5 border-y border-line py-6 sm:grid-cols-2">
          {project.role ? <Fact label="My role">{project.role}</Fact> : null}
          {project.client ? <Fact label="Built for">{project.client}</Fact> : null}
          {project.kind === "product" ? (
            <Fact label="Type">A product I built and run myself</Fact>
          ) : null}
          <Fact label="Built with">{project.stack.join(", ")}</Fact>
        </dl>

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

        <div className="mt-12 flex flex-col gap-10">
          <Block label="The problem">{project.problem}</Block>
          <Block label="What I built">{project.built}</Block>
          <Block label="The outcome">{project.outcome}</Block>

          {testimonial ? (
            <figure className="border-t border-line pt-8">
              <h2 className="sr-only">What the client said</h2>
              <blockquote className="font-display text-pretty text-[1.4rem] font-medium! leading-[1.32] text-text">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-[15px] text-muted">
                <span className="font-medium text-text">{testimonial.company}</span>,{" "}
                {testimonial.author.toLowerCase()}
              </figcaption>
            </figure>
          ) : null}

          {project.lessons?.length ? (
            <div className="pt-2">
              <h2 className="font-display text-2xl leading-tight text-text">What I learned</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-muted marker:text-line">
                {project.lessons.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.gallery?.length ? (
            <div className="pt-2">
              <h2 className="font-display text-2xl leading-tight text-text">{project.gallery.some((g) => g.video) ? "Video and screens" : "Screens"}</h2>
              <div className="mt-5 flex flex-col gap-8">
                {project.gallery.map((shot) => (
                  <figure key={shot.caption}>
                    <div className="overflow-hidden rounded-xl border border-line bg-ink">
                      {shot.video ? (
                        <video
                          controls
                          muted
                          playsInline
                          preload="none"
                          poster={shot.src.src}
                          width={shot.src.width}
                          height={shot.src.height}
                          aria-label={shot.alt}
                          className={
                            shot.src.height > shot.src.width
                              ? "mx-auto h-auto w-full max-w-[385px]"
                              : "h-auto w-full"
                          }
                        >
                          <source src={shot.video} type="video/mp4" />
                        </video>
                      ) : (
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          sizes="(min-width: 896px) 896px, 92vw"
                          className={
                            // A phone-shaped capture keeps a phone's width instead of being blown up.
                            shot.src.height > shot.src.width * 1.4
                              ? "mx-auto h-auto w-full max-w-[385px]"
                              : "mx-auto h-auto w-full"
                          }
                          style={{ maxWidth: Math.min(shot.src.width, 896) }}
                        />
                      )}
                    </div>
                    <figcaption className="mt-3 text-[14px] leading-relaxed text-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : null}

          {articles.length ? (
            <div className="pt-2">
              <h2 className="font-display text-2xl leading-tight text-text">I wrote about this</h2>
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
        <div className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-bold text-text">Working on something like this?</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            Tell me what you are trying to build. I usually reply within a day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={site.cta.href}>{site.cta.label}</Button>
            <Button href="/work" variant="ghost">
              All projects
            </Button>
          </div>
        </div>

        {others.length > 0 ? (
          <div className="mt-16 border-t border-line pt-8">
            <h2 className="font-display text-2xl leading-tight text-text">More work</h2>
            <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-3">
              {others.map((p) => (
                <ProjectCard key={p.slug} project={p} size="compact" />
              ))}
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </>
  );
}
