import Image from "next/image";

import { education, languages } from "@/lib/experience";
import { site } from "@/lib/site";

/**
 * Short and plain. Enough to answer "who is this person and how do they work".
 * The portrait earns its place: hiring is a decision about a person.
 */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Desktop only: on a phone the portrait already filled the first screen. */}
        <div className="hidden lg:col-span-4 lg:block">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface">
            <Image
              src={site.photo}
              alt={`${site.name}, ${site.role}`}
              fill
              sizes="(min-width: 1024px) 30vw, 80vw"
              className="object-cover object-bottom"
            />
          </div>
        </div>

        <div className="lg:col-span-8 lg:self-center">
          <h2 className="section-title">About me</h2>
          <div className="mt-6 max-w-2xl space-y-5 text-muted">
            <p>
              I am a computer engineer in {site.location.city}. Most of my work is web software a
              team uses all day: admin panels, product catalogs, quote requests, online stores, and
              the automation that saves someone from typing the same thing twice.
            </p>
            <p>
              For about three years I have also worked on computer vision. At Robionix Technologies
              I put a garment-measuring camera station on a live production line. It measures to
              0.2 cm and takes about 10 seconds per piece, where checking by hand took about 1.2
              minutes. I also built the app its operators use.
            </p>
            <p>
              I prefer to own a job from the first sketch to the server it runs on. On the PPE
              monitoring project, for example, I built both the hard hat detection and the
              dashboard a safety team reads it from.
            </p>
            <p>
              I finished my {education.degree} at NUTECH in June 2026. I
              speak {languages.map((l) => l.name).join(" and ")}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
