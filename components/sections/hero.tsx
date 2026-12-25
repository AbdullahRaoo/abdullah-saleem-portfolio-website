import { CinematicHero } from "@/components/cinematic-hero";
import { DetectionHero } from "@/components/detection-hero";
import { HeroWork, type HeroWorkItem } from "@/components/hero-work";
import ppeDetection from "@/public/projects/ppe-monitoring/detection.webp";
import realDashboard from "@/public/projects/realroyal/app-dashboard.webp";
import uavPlanner from "@/public/projects/uav-sar/mission-planner.webp";
import tryOnShirt from "@/public/projects/virtual-try-on/tryon-shirt.webp";
import { site } from "@/lib/site";

/**
 * The opening: a full-screen cinematic sequence (see components/cinematic-hero).
 *
 * On desktop it ends with the portrait docked left and real product screens on the
 * right, so the first screen says who this is and shows proof. Phones get the
 * portrait alone; the work follows a moment later in its own section.
 *
 * Every line is a fact stated on that project's own page. The `mark` is the box drawn
 * on the picture: it names the one thing in it worth looking at.
 */
const WORK: HeroWorkItem[] = [
  {
    slug: "ppe-monitoring",
    name: "Safety cameras",
    what: "Site cameras that spot a missing hard hat",
    proof: "Checked worker by worker, in real time, with a dashboard for the safety team",
    src: ppeDetection,
    alt: "Four men outside a building, three with hard hats and one without, faces blurred",
    focus: { x: 0.5, y: 0.75 },
    mark: { x: 60.4, y: 49.6, w: 11.2, h: 18.6, label: "No hard hat, flagged", alert: true },
  },
  {
    slug: "realroyal",
    name: "Gifting platform",
    what: "A gift list where fans buy from local stores",
    proof: "42 stores in Colombia, with local payments built in",
    src: realDashboard,
    alt: "A creator's account page on Real, listing the latest gifts and tips",
    focus: { x: 0.5, y: 0.6 },
    mark: { x: 31, y: 47, w: 59, h: 29.5, label: "Gifts arriving from fans" },
  },
  {
    slug: "virtual-try-on",
    name: "Virtual try-on",
    what: "See clothes on a person without a photoshoot",
    proof: "One photo of the person and one of the garment go in, the picture on the right comes out",
    src: tryOnShirt,
    alt: "A man in a green shirt, a striped shirt on its own, and the same man wearing the striped shirt",
    focus: { x: 0.5, y: 0.2 },
    mark: { x: 76.5, y: 10, w: 14.5, h: 86, label: "Made by AI", end: true },
  },
  {
    slug: "uav-sar",
    name: "Rescue drone",
    what: "A drone that searches an area for people",
    proof: "The operator draws the area, the drone flies it and does the looking on board",
    src: uavPlanner,
    alt: "The drone's control screen: a satellite map with a search area drawn on it",
    focus: { x: 0, y: 0.6 },
    mark: { x: 32, y: 41, w: 20, h: 35.5, label: "The area it will search" },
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
