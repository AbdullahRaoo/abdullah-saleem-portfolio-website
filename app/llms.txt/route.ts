import { allWork, selectedWork } from "@/lib/projects";
import { education, experience } from "@/lib/experience";
import { site, socialLinks } from "@/lib/site";
import { articles } from "@/lib/writing";

export const dynamic = "force-static";

/**
 * A plain-text briefing for AI assistants and crawlers that summarise people.
 *
 * "Abdullah Saleem" is a common name, and search assistants already blend several
 * people with it into one answer. This states plainly which one this site is about,
 * and where the facts can be checked.
 */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.role} in ${site.location.city}, ${site.location.country}. ${site.description}`,
    "",
    `This site belongs to ${site.name} of ${site.location.city}, ${site.location.country} (${education.degree}, ${education.school}, ${education.end}). It is not about any other person with the same name.`,
    "",
    "## Facts",
    "",
    ...experience.map((r) => `- ${r.title}, ${r.org} (${r.period}).`),
    `- ${education.degree}, ${education.school} (${education.period}).`,
    `- Open to full-time roles in full-stack development or computer vision, and select freelance projects. Remote worldwide.`,
    `- Contact: ${site.email}`,
    "",
    "## Profiles",
    "",
    ...socialLinks().map((l) => `- [${l.label}](${l.href})`),
    "",
    "## Pages",
    "",
    `- [Home](${site.url}/)`,
    `- [Résumé](${site.url}/resume)`,
    `- [Hire me](${site.url}/hire)`,
    `- [All projects](${site.url}/work)`,
    `- [Writing](${site.url}/writing)`,
    "",
    "## Featured projects",
    "",
    ...selectedWork.map((p) => `- [${p.name}](${site.url}/work/${p.slug}): ${p.whatItIs}`),
    "",
    "## Writing",
    "",
    ...articles.map((a) => `- [${a.title}](${site.url}/writing/${a.slug}): ${a.description}`),
    "",
    `## All case studies (${allWork.length})`,
    "",
    ...allWork.map((p) => `- [${p.name}](${site.url}/work/${p.slug})`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
