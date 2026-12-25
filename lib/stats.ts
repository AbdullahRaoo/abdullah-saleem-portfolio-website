import { allWork } from "@/lib/projects";

/** How many are written up here. Read from the case studies, never typed in. */
export const documentedWork = allWork.length;

/**
 * The results under the introduction. Each one links to the project it came
 * from. Client-reported or measured only; an adjective is not a result.
 *
 * The 120+ is Abdullah's career total across solo and team work. The site
 * documents a subset, and /work says so.
 */
export const results = [
  { value: "42 stores", label: "to buy gifts from, on one platform in Colombia", source: "Real", href: "/work/realroyal" },
  { value: "+50%", label: "client inquiries, two months after launch", source: "Fenix Brokers", href: "/work/fenix-brokers" },
  { value: "+45%", label: "organic traffic, reported by the client", source: "SEO automation", href: "/work/seo-automation-engine" },
  { value: "120+", label: "projects delivered, alone and in teams", source: `${documentedWork} written up`, href: "/work" },
] as const;
