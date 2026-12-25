import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { getProject } from "@/lib/projects";
import { articleGraph } from "@/lib/schema";
import { mailto, site } from "@/lib/site";
import { articles, getArticle, readingMinutes } from "@/lib/writing";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const url = `${site.url}/writing/${article.slug}`;
  const title = `${article.title} · ${site.name}`;
  return {
    title: { absolute: title.length <= 78 ? title : article.title },
    description: article.description,
    alternates: { canonical: url },
    authors: [{ name: site.name, url: site.url }],
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url,
      siteName: site.name,
      publishedTime: article.published,
      authors: [site.name],
      tags: article.tags,
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description },
  };
}

const fmt = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const project = getProject(article.project);
  const others = articles.filter((a) => a.slug !== article.slug);

  return (
    <>
      <JsonLd data={articleGraph(article)} />
      <FloatingNav />

      <main id="main" className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8 sm:pt-28">
        <Link
          href="/writing"
          className="-my-3 inline-block py-3 text-[13px] font-semibold text-muted transition-colors hover:text-text"
        >
          <span aria-hidden="true">&larr;</span> All writing
        </Link>

        <article className="mt-6">
          <header>
            <p className="text-[13px] font-medium text-muted">
              {article.tags.join(" / ")}
            </p>
            <h1 className="font-display mt-3 text-[clamp(2rem,4.6vw,3.1rem)] font-extrabold leading-[1.06] tracking-tight text-text">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{article.description}</p>

            <div className="mt-7 flex items-center gap-3 border-y border-line py-4">
              <Image
                src="/abdullah-saleem.jpg"
                alt=""
                width={44}
                height={44}
                className="size-11 rounded-full object-cover"
              />
              <p className="text-[14px] leading-snug text-muted">
                <span className="block font-semibold text-text">{site.name}</span>
                <time dateTime={article.published}>{fmt(article.published)}</time>
                <span className="mx-2 text-line" aria-hidden="true">
                  /
                </span>
                {readingMinutes(article)} min read
              </p>
            </div>
          </header>

          <div className="mt-10 max-w-2xl">
            {article.blocks.map((block, i) => {
              switch (block.type) {
                case "h2":
                  return (
                    <h2 key={i} className="font-display mt-12 text-2xl font-bold leading-snug text-text">
                      {block.text}
                    </h2>
                  );
                case "ul":
                  return (
                    <ul key={i} className="mt-5 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-text/90 marker:text-line">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                case "ol":
                  return (
                    <ol key={i} className="mt-5 list-decimal space-y-2 pl-6 text-[17px] leading-relaxed text-text/90 marker:font-semibold marker:text-muted">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  );
                default:
                  return (
                    <p key={i} className="mt-5 text-[17px] leading-relaxed text-text/90">
                      {block.text}
                    </p>
                  );
              }
            })}
          </div>
        </article>

        {project ? (
          <aside className="mt-14 rounded-xl border border-line bg-surface p-6 sm:p-8">
            <p className="eyebrow">The project behind this</p>
            <h2 className="font-display mt-3 text-xl font-bold text-text">{project.name}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.whatItIs}</p>
            <div className="mt-5">
              <Button href={`/work/${project.slug}`} variant="ghost">
                Read the case study
              </Button>
            </div>
          </aside>
        ) : null}

        <div className="mt-10 rounded-xl border border-line p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-text">Building something like this?</h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
            I am open to full-time roles and select freelance projects in full-stack development and
            computer vision.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={mailto()}>{site.cta.label}</Button>
            <Button href="/hire" variant="ghost">
              How I work
            </Button>
          </div>
        </div>

        {others.length ? (
          <div className="mt-14 border-t border-line pt-8">
            <h2 className="eyebrow">More writing</h2>
            <ul className="mt-4 flex flex-col gap-1">
              {others.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/writing/${a.slug}`}
                    className="-my-2 inline-block py-3 text-[16px] font-semibold text-text underline underline-offset-4 transition-colors hover:text-signal-strong"
                  >
                    {a.title}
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
