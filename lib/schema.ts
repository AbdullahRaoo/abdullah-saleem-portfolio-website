import { education } from "@/lib/experience";
import type { Project } from "@/lib/projects";
import { site, socialLinks } from "@/lib/site";
import type { Article } from "@/lib/writing";

/**
 * Structured data. Everything hangs off two stable ids, the person and the site,
 * so a search engine can tell that the home page, the case studies and the
 * articles all belong to the same Abdullah Saleem.
 *
 * That matters more than usual here: the name is a common one, and the only thing
 * separating this person from the others is a consistent graph of who made what,
 * where, and which profiles are theirs.
 */

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

/** Date the content last changed, for sitemap and structured data. Bump on real edits. */
export const contentUpdated = "2026-12-25";

const abs = (path: string) => `${site.url}${path}`;

export function personNode() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    givenName: "Abdullah",
    familyName: "Saleem",
    jobTitle: site.role,
    description: site.description,
    url: site.url,
    image: abs("/abdullah-saleem.jpg"),
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
    },
    knowsLanguage: ["en", "ur"],
    knowsAbout: [
      "Full-stack development",
      "Next.js",
      "React",
      "TypeScript",
      "ERP and admin platforms",
      "E-commerce",
      "Workflow automation",
      "Computer vision",
      "Real-time object detection",
      "YOLO",
      "PyTorch",
      "ONNX",
      "Edge AI",
      "ROS 2",
    ],
    sameAs: socialLinks().map((l) => l.href),
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    // The site name Google shows above the result. Short, and the same as everywhere else.
    name: site.name,
    alternateName: ["Abdullah Saleem Portfolio", "abdullahsaleem.dev"],
    inLanguage: "en",
    publisher: { "@id": personId },
  };
}

/** The home page: the site, the person, and the page that is about the person. */
export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode(),
      personNode(),
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profilepage`,
        url: site.url,
        name: site.title,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: contentUpdated,
      },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/** A case study. Marked up as a creative work by the person, not as a product page. */
export function projectGraph(project: Project) {
  const url = abs(`/work/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: project.name,
        headline: project.metaTitle ?? project.name,
        description: project.metaDescription ?? project.whatItIs,
        abstract: project.whatItIs,
        author: { "@id": personId },
        isPartOf: { "@id": websiteId },
        keywords: project.stack.join(", "),
        image: abs(`/work/${project.slug}/opengraph-image`),
        ...(project.year ? { dateCreated: project.year.slice(0, 4) } : {}),
        ...(project.href ? { sameAs: project.href } : {}),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.name, path: `/work/${project.slug}` },
      ]),
    ],
  };
}

export function articleGraph(article: Article) {
  const url = abs(`/writing/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: article.title,
        description: article.description,
        datePublished: article.published,
        dateModified: article.published,
        inLanguage: "en",
        keywords: article.tags.join(", "),
        image: abs(`/writing/${article.slug}/opengraph-image`),
        author: { "@id": personId },
        publisher: { "@id": personId },
        isPartOf: { "@id": websiteId },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Writing", path: "/writing" },
        { name: article.title, path: `/writing/${article.slug}` },
      ]),
    ],
  };
}
