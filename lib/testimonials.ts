/**
 * Real client testimonials.
 *
 * IMPORTANT, and the reason this file is selective:
 *
 * Most of this work was delivered with a team, and several of the original quotes
 * name the team's brand directly. Rewriting a client's words to say "Abdullah"
 * instead would be fabricating a quote, so those are excluded outright rather than
 * edited.
 *
 * What remains are the quotes whose original wording already refers to the builder
 * as "they" or "the team". They appear here verbatim, not one word changed,
 * attributed to the company that gave them (or, where the client asked not to be
 * named, to what they make). `site.proofNote` carries the honest disclosure that
 * some of this work was delivered with a team.
 *
 * Each quote is keyed to the project slug whose result it corroborates, so it
 * renders as evidence attached to a claim rather than as a floating carousel.
 */
export type Testimonial = {
  /** Matches a `Project.slug` in lib/projects.ts. */
  project: string;
  company: string;
  author: string;
  quote: string;
  /** Shown in the home-page testimonials section. The rest appear on their project's page. */
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    project: "magicqc",
    company: "MagicQC",
    author: "Founder",
    featured: true,
    quote:
      "They didn't just build our website, they built our entire computer-vision size-measurement system from the ground up. Our manufacturing clients now measure garments in seconds with near-zero error. MagicQC wouldn't exist without them.",
  },
  {
    project: "uno-whos-turn",
    company: "The maker of a card game app",
    author: "Creator",
    featured: true,
    quote:
      "Our app uses computer vision to detect Uno cards front and back, no more cheating. It validates every card and tracks whose turn it is. They deployed the vision engine on Raspberry Pi and built a companion mobile app, all running smoothly in real time.",
  },
  {
    project: "hsm-lead-routing",
    company: "HSM Administration",
    author: "Management",
    featured: true,
    quote:
      "Patient inquiries now route automatically through n8n and GoHighLevel, and our WhatsApp chatbot handles lead generation in real time. Manual data entry is gone and response times improved dramatically, a seamless AI-powered lead system that keeps our calendar full.",
  },
  {
    project: "seo-automation-engine",
    company: "Mattia Viotto",
    author: "Management",
    featured: true,
    quote:
      "Our pages used to take hours of manual SEO work. Now the n8n automation handles meta tags, keywords and internal linking automatically. We've seen organic traffic grow 45% with zero extra effort, a reliable workflow that runs silently in the background.",
  },
  {
    project: "canasta-shop",
    company: "La Canasta Shop",
    author: "Management",
    featured: true,
    quote:
      "They helped us bring our authentic Spanish espadrilles to a global audience. Since launch, our online sales have grown significantly, letting us ship our handmade footwear to customers across the European Union.",
  },
  {
    project: "trans-las-gavias",
    company: "Trans Las Gavias",
    author: "Management",
    featured: true,
    quote:
      "Our construction and renovation business needed a website that builds confidence, and they delivered. We've seen a great increase in quality leads from homeowners looking for reliable, guaranteed work.",
  },
  {
    project: "palazzo-del-benessere",
    company: "Palazzo del Benessere",
    author: "Management",
    quote:
      "They translated our vision of holistic wellness into a calming, reassuring online space that clearly explains our 6D Scan and remote consultation services, giving our practice a truly international reach.",
  },
  {
    project: "ferretienda-perez",
    company: "Ferretienda Pérez",
    author: "Management",
    quote:
      "They transformed our online presence with a modern, robust site that showcases our catalog of construction materials and our 24-hour delivery promise, helping us build trust with new commercial clients.",
  },
];

export function testimonialFor(projectSlug: string): Testimonial | undefined {
  return testimonials.find((t) => t.project === projectSlug);
}
