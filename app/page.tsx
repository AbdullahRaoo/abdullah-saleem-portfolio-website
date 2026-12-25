import { JsonLd } from "@/components/json-ld";
import { FloatingNav } from "@/components/nav";
import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Work } from "@/components/sections/work";
import { Writing } from "@/components/sections/writing";
import { homeGraph } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={homeGraph()} />

      <FloatingNav />

      <main id="main">
        <Hero />
        <Intro />
        <TrustStrip />
        <Work />
        <Testimonials />
        <Experience />
        <Capabilities />
        <Writing />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
