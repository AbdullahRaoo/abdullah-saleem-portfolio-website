import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { getProject } from "@/lib/projects";
import { breadcrumbs, personId, websiteId } from "@/lib/schema";
import { mailto, site } from "@/lib/site";

const title = `Hire a full-stack developer and computer vision engineer · ${site.name}`;
const description =
  "Work with Abdullah Saleem, a full-stack developer and computer vision engineer in Islamabad: platforms and ERP-style systems, business sites, real-time vision, and automation. Open to roles and freelance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${site.url}/hire` },
  openGraph: { title, description, url: `${site.url}/hire`, siteName: site.name },
};

/** What I build, each backed by projects that are on this site. Nothing here is aspirational. */
const services = [
  {
    name: "Full-stack platforms and internal tools",
    body: "Admin panels, ERP and CRM-style systems, dashboards and customer portals on Next.js, TypeScript, Supabase or PostgreSQL, Django and Laravel. Role-based access, payments and email, built to be handed over and extended.",
    proof: ["realroyal", "fenix-brokers", "soyyo"],
  },
  {
    name: "Websites and online stores",
    body: "Fast, search-friendly business sites and e-commerce, in more than one language where the market needs it, with the forms and analytics that make them earn their keep.",
    proof: ["canasta-shop", "palazzo-del-benessere", "animated-film-network"],
  },
  {
    name: "Computer vision that runs on real hardware",
    body: "Real-time detection and tracking on edge devices (Jetson, Raspberry Pi) or on-premise GPUs, from data and training to deployment, with the operator software around the model.",
    proof: ["magicqc", "ppe-monitoring", "uav-sar"],
  },
  {
    name: "Automation and AI agents",
    body: "n8n and API pipelines that move enquiries into your CRM, WhatsApp and voice agents that book appointments, and private AI assistants that run on your own server.",
    proof: ["hsm-lead-routing", "ai-receptionist", "private-ai"],
  },
] as const;

const steps = [
  {
    t: "You send the problem",
    d: "What you want built or automated, and the tools you use today. I reply within a day with how I would build it and what is realistic.",
  },
  { t: "Scope agreed first", d: "What is in, what is out, and what done looks like, written down before any work starts." },
  { t: "A working demo at every milestone", d: "You see running software early and often, not a big reveal at the end." },
  { t: "Handover notes", d: "So your team owns what we build and does not need me to keep it running." },
];

const faqs = [
  {
    q: "Where are you based, and what time zone do you work in?",
    a: `${site.location.city}, ${site.location.country} (${site.location.timezone}). I work remotely, with clients in other time zones, and reply to messages within a day.`,
  },
  {
    q: "Are you looking for a job or for freelance projects?",
    a: "Both. I am open to full-time roles in full-stack development or computer vision (remote, or on site in Islamabad), and to select freelance projects.",
  },
  {
    q: "Can you work with a system we already have?",
    a: "Yes, and it is common. For one publisher I built a fast React front end over their existing PHP backend without touching the editorial workflow. For a hospital I connected WhatsApp, n8n and a CRM so enquiries land in the system without anyone retyping them.",
  },
  {
    q: "Do you work alone?",
    a: "Both. Some projects are mine alone, and larger ones I do with a small team. I say which up front.",
  },
  {
    q: "How do I know the numbers on your case studies are real?",
    a: "Where a number is shown it comes from the client or from my own measurement, and the case studies label demo data and sample outputs as such. If I do not have a number, the page says so instead of guessing.",
  },
  {
    q: "What does a project cost?",
    a: "It depends on scope, so send me what you want built and I will reply with an estimate and an honest view of whether it is worth doing. If something will not work within your budget, I will tell you before you spend anything.",
  },
];

export default function HirePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${site.url}/hire#page`,
        url: `${site.url}/hire`,
        name: title,
        description,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
      },
      ...services.map((s) => ({
        "@type": "Service",
        name: s.name,
        description: s.body,
        provider: { "@id": personId },
        areaServed: "Worldwide",
        serviceType: s.name,
      })),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Hire me", path: "/hire" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <FloatingNav />

      <main id="main" className="mx-auto max-w-4xl px-5 pb-24 pt-14 sm:px-8 sm:pt-28">
        <Link
          href="/"
          className="-my-3 inline-block py-3 text-[13px] font-semibold text-muted transition-colors hover:text-text"
        >
          <span aria-hidden="true">&larr;</span> Back home
        </Link>

        <p className="eyebrow mt-6">Work with me</p>
        <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.03] tracking-tight text-text">
          A developer who can take it from idea to running system.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          I build full-stack platforms, business websites, automation and computer vision systems,
          alone or alongside your team. Based in {site.location.city} ({site.location.timezone}),
          working remotely. Open to full-time roles and select freelance projects.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href={mailto()}>{site.cta.label}</Button>
          {site.resumeUrl ? (
            <Button href={site.resumeUrl} variant="ghost" download>
              Download CV
            </Button>
          ) : null}
          <Button href="/work" variant="ghost">
            See the work
          </Button>
        </div>

        <section className="mt-20" aria-labelledby="build">
          <h2 id="build" className="font-display text-2xl font-bold text-text">
            What I can build for you
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.name} className="flex flex-col rounded-xl border border-line bg-surface p-6">
                <h3 className="font-display text-xl font-bold leading-snug text-text">{s.name}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{s.body}</p>
                <p className="eyebrow mt-5">Proof</p>
                <ul className="mt-2 flex flex-wrap gap-x-4">
                  {s.proof.map((slug) => {
                    const p = getProject(slug);
                    return p ? (
                      <li key={slug}>
                        <Link
                          href={`/work/${slug}`}
                          className="-my-2 inline-block py-3 text-[14px] font-semibold text-text underline underline-offset-4 transition-colors hover:text-signal-strong"
                        >
                          {p.name}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20" aria-labelledby="how">
          <h2 id="how" className="font-display text-2xl font-bold text-text">
            How a project runs
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li key={step.t} className="border-t border-line pt-4">
                <p className="text-[13px] font-semibold text-muted">Step {i + 1}</p>
                <h3 className="font-display mt-1 text-lg font-bold text-text">{step.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20" aria-labelledby="faq">
          <h2 id="faq" className="font-display text-2xl font-bold text-text">
            Questions
          </h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="font-display text-lg font-bold leading-snug text-text">{f.q}</dt>
                <dd className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-16 rounded-xl border border-line bg-surface p-7 sm:p-9">
          <h2 className="font-display text-2xl font-bold text-text">Tell me what you are building.</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            Send the problem and the tools you use today. I will reply within a day with how I would
            build it and what is realistic.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={mailto()}>{site.cta.label}</Button>
            <Button href="/#contact" variant="ghost">
              Use the form
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
