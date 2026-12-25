import { ogCard, ogContentType, ogSize } from "@/lib/og";
import { allWork, getProject } from "@/lib/projects";
import { site } from "@/lib/site";

export const alt = `${site.name}: case study`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return allWork.map((p) => ({ slug: p.slug }));
}

/** Clip at a word boundary, so the card never ends mid-word. */
const clip = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;]$/, "")}…`;
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return ogCard({
    kicker: `Case study / ${project?.discipline ?? "Work"}`,
    title: project?.name ?? "Case study",
    sub: project ? clip(project.whatItIs, 120) : undefined,
  });
}
