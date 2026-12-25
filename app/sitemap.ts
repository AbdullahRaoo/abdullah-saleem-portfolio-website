import type { MetadataRoute } from "next";

import { allWork } from "@/lib/projects";
import { contentUpdated } from "@/lib/schema";
import { site } from "@/lib/site";
import { articles } from "@/lib/writing";

/**
 * `lastModified` is a real date, bumped in lib/schema.ts when content changes,
 * rather than `new Date()` at build time. A lastmod that changes on every deploy
 * teaches search engines to ignore it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified = contentUpdated) => ({
    url: `${site.url}${path}`,
    lastModified,
    priority,
  });

  return [
    page("", 1),
    page("/work", 0.9),
    page("/hire", 0.8),
    page("/writing", 0.8),
    page("/resume", 0.7),
    page("/contact", 0.7),
    ...allWork.map((p) => page(`/work/${p.slug}`, 0.7)),
    ...articles.map((a) => page(`/writing/${a.slug}`, 0.7, a.published)),
  ];
}
