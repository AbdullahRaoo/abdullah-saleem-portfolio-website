import { CinematicHero } from "@/components/cinematic-hero";
import { DetectionHero } from "@/components/detection-hero";
import { HeroWork } from "@/components/hero-work";
import fenixAdmin from "@/public/projects/fenix-brokers/admin-panel.png";
import magicqcDashboard from "@/public/projects/magicqc/qc-dashboard.png";
import ppeDetection from "@/public/projects/ppe-monitoring/detection.webp";
import realDashboard from "@/public/projects/realroyal/app-dashboard.webp";
import { site } from "@/lib/site";

/**
 * The opening: a full-screen cinematic sequence (see components/cinematic-hero).
 *
 * On desktop it ends with the portrait docked left and real product screens on the
 * right, so the first screen says who this is and shows proof. Phones get the
 * portrait alone; the work follows a moment later in its own section.
 *
 * Every line under a tab is a fact stated on that project's case study.
 */
const WORK = [
  {
    slug: "ppe-monitoring",
    name: "Site safety cameras",
    proof: "Hard-hat checks in real time",
    src: ppeDetection,
    photo: true,
    alt: "Workers on a site with detection boxes marking hard hats and vests, faces blurred",
  },
  {
    slug: "realroyal",
    name: "Gifting platform",
    proof: "42 stores, live in Colombia",
    src: realDashboard,
    alt: "The creator dashboard of Real, listing recent gifts and tips",
  },
  {
    slug: "magicqc",
    name: "Garment measuring",
    proof: "1.2 min down to 10 s",
    src: magicqcDashboard,
    alt: "The MagicQC manager dashboard with brands, operators and purchase orders",
  },
  {
    slug: "fenix-brokers",
    name: "B2B catalogue and admin",
    proof: "+50% inquiries in 2 months",
    src: fenixAdmin,
    alt: "The Fenix Brokers admin panel",
  },
];

export function Hero() {
  return (
    <CinematicHero
      detection={<DetectionHero />}
      dashboard={<HeroWork name={site.name} role={site.role} items={WORK} />}
    />
  );
}
