import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { breadcrumbs, personId, websiteId } from "@/lib/schema";
import { mailto, site } from "@/lib/site";

const title = `Contact ${site.name}, full-stack developer and computer vision engineer`;
const description =
  "Write to Abdullah Saleem about a full-time role or a freelance project in web development, automation or computer vision. Replies usually within a day.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${site.url}/contact` },
  openGraph: { title, description, url: `${site.url}/contact`, siteName: site.name },
};

const link =
  "-my-2 inline-block py-2 font-medium text-text underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-text";

/** Where every "Get in touch" button on the site leads. */
export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${site.url}/contact#page`,
        url: `${site.url}/contact`,
        name: title,
        description,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <FloatingNav />

      <main
        id="main"
        className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-5 pb-24 pt-14 sm:px-8 sm:pt-28 lg:grid-cols-12 lg:grid-rows-[auto_1fr]"
      >
        <div className="lg:col-span-5">
          <Link
            href="/"
            className="-my-2 mb-6 inline-flex min-h-11 items-center text-[15px] font-medium text-muted transition-colors hover:text-text"
          >
            &larr; Home
          </Link>
          <h1 className="font-display text-balance text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.03] tracking-tight text-text">
            Write to me about a role or a project.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            A few lines are enough: what you need, and what you use today. If I am not the right
            person for it, I will say so.
          </p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div className="rounded-xl border border-line bg-surface p-5 sm:p-8">
            <h2 className="font-display mb-5 text-2xl leading-tight text-text">Send a message</h2>
            <ContactForm />
          </div>
        </div>

        <dl className="grid content-start gap-5 border-t border-line pt-6 text-[15px] leading-snug lg:col-span-5">
          <div>
            <dt className="text-muted">Email</dt>
            <dd className="mt-1">
              <a href={mailto()} className={link}>
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">LinkedIn</dt>
            <dd className="mt-1">
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                {site.name}
                <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">Based in</dt>
            <dd className="mt-1 font-medium text-text">
              {site.location.city}, {site.location.country} ({site.location.timezone})
            </dd>
          </div>
          <div>
            <dt className="text-muted">Reply time</dt>
            <dd className="mt-1 font-medium text-text">Usually within a day</dd>
          </div>
        </dl>
      </main>

      <Footer />
    </>
  );
}
