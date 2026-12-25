import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

/** The conversion point: one clear ask, a short form, and what happens next. */
export function Contact() {
  return (
    <section id="contact" className="scroll-mt-6 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-display text-balance text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.06] text-text">
            Hiring, or need something built?
          </h2>
          <p className="mt-6 max-w-md text-muted">
            Tell me about the role or the project, and what you use today. If I am not the right
            person for it, I will say so.
          </p>
          <p className="mt-5 max-w-md text-muted">
            {site.availability} {site.responseTime}
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
