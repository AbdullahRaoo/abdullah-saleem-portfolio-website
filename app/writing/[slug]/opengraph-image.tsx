import { ogCard, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/lib/site";
import { articles, getArticle } from "@/lib/writing";

export const alt = `${site.name}: writing`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return ogCard({
    kicker: `Writing / ${article?.tags[0] ?? "Engineering"}`,
    title: article?.title ?? "Writing",
  });
}
