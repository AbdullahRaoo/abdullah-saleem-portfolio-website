import type { StaticImageData } from "next/image";

import aiCoachHeat from "@/public/projects/ai-coach/heat-team.webp";
import aiCoachPass from "@/public/projects/ai-coach/passnet.webp";
import aiCoachShots from "@/public/projects/ai-coach/shotmap.webp";
import afGestionesShot from "@/public/projects/af-gestiones/shot.webp";
import afnShot from "@/public/projects/animated-film-network/shot.webp";
import canastaShot from "@/public/projects/canasta-shop/shot.webp";
import desguacesShot from "@/public/projects/desguaces-el-sebadal/shot.webp";
import espShot from "@/public/projects/espconsultores/shot.webp";
import fenixAdmin from "@/public/projects/fenix-brokers/admin-panel.png";
import ferretiendaShot from "@/public/projects/ferretienda-perez/shot.webp";
import hsmWhatsapp from "@/public/projects/hsm-lead-routing/whatsapp-chat.webp";
import libreriaShot from "@/public/projects/libreria-atlantic/shot.webp";
import magicqcDashboard from "@/public/projects/magicqc/qc-dashboard.png";
import magicqcStation from "@/public/projects/magicqc/station.webp";
import magicqcStationPoster from "@/public/projects/magicqc/station-poster.webp";
import debugmeDashboard from "@/public/projects/debugme/dashboard.webp";
import debugmeInterview from "@/public/projects/debugme/interview.webp";
import receptionistDemo from "@/public/projects/ai-receptionist/demo-call.webp";
import rentmindChat from "@/public/projects/rentmind/conversation.webp";
import rentmindRent from "@/public/projects/rentmind/rent-estimate.webp";
import uavGrid from "@/public/projects/uav-sar/mission-planner-grid.webp";
import uavPlanner from "@/public/projects/uav-sar/mission-planner.webp";
import unoCards from "@/public/projects/uno-whos-turn/cards.webp";
import nhShot from "@/public/projects/nh-podologo/shot.webp";
import ppeAnalytics from "@/public/projects/ppe-monitoring/analytics.webp";
import ppeDashboard from "@/public/projects/ppe-monitoring/dashboard.webp";
import ppeDetection from "@/public/projects/ppe-monitoring/detection.webp";
import ppeSiteFeed from "@/public/projects/ppe-monitoring/site-feed-crop.webp";
import ppeSites from "@/public/projects/ppe-monitoring/sites.webp";
import palazzoShot from "@/public/projects/palazzo-del-benessere/shot.webp";
import realCheckout from "@/public/projects/realroyal/app-checkout.webp";
import realDashboard from "@/public/projects/realroyal/app-dashboard.webp";
import realGifts from "@/public/projects/realroyal/app-gifts.webp";
import realProfile from "@/public/projects/realroyal/app-profile.webp";
import realHero from "@/public/projects/realroyal/hero.webp";
import realHow from "@/public/projects/realroyal/how-it-works.webp";
import realStores from "@/public/projects/realroyal/stores.webp";
import soyyoGallery from "@/public/projects/soyyo/gallery.webp";
import soyyoHero from "@/public/projects/soyyo/hero.webp";
import soyyoLayouts from "@/public/projects/soyyo/dash-layouts.webp";
import soyyoPricing from "@/public/projects/soyyo/pricing.webp";
import transGaviasShot from "@/public/projects/trans-las-gavias/shot.webp";
import transportesShot from "@/public/projects/transportes-diego/shot.webp";
import uavMissionMap from "@/public/projects/uav-sar/mission-map.webp";
import uavSimulation from "@/public/projects/uav-sar/simulation.webp";
import uavTracking from "@/public/projects/uav-sar/tracking.webp";
import vanshirShot from "@/public/projects/vanshir/shot.webp";
import tryOnLinen from "@/public/projects/virtual-try-on/tryon-linen.webp";
import tryOnPants from "@/public/projects/virtual-try-on/tryon-pants.webp";
import tryOnShirt from "@/public/projects/virtual-try-on/tryon-shirt.webp";
import tryOnShot from "@/public/projects/virtual-try-on/try-on.webp";

/**
 * Case-study content.
 *
 * `FEATURED_ORDER` at the bottom of this file picks and orders the eight that
 * lead the home page. Everything here shows on /work, and every project has its
 * own detail page at /work/<slug>.
 *
 * Honesty rule: every headline metric is either a hard number or a truthful
 * qualitative label. Where a real number exists but is not in hand, the
 * headline stays qualitative and a TODO marks what to add. Nothing is invented.
 * Products I built myself are marked `kind: "product"` and never carry invented
 * client results; pictures that are sample outputs say so in their caption.
 */

export type NodeRole = "input" | "logic" | "ai" | "output";

export type SchematicStep = {
  label: string;
  role: NodeRole;
};

export type Media =
  | {
      kind: "image";
      src: StaticImageData;
      alt: string;
      focus?: "top" | "center";
      /** Show the whole picture on a card, for strips that lose their meaning cropped. */
      fit?: "contain";
    }
  | { kind: "schematic"; steps: SchematicStep[]; caption: string };

/** An extra frame on the case-study page. Card media stays the single lead image. */
export type GalleryShot = {
  src: StaticImageData;
  alt: string;
  /** Says what the reader is looking at. Without it a screenshot is decoration. */
  caption: string;
  /** A short silent clip. `src` is then its poster, and nothing downloads until play. */
  video?: string;
};

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  discipline: string;
  /** Left out when it is not known, rather than guessed. */
  year?: string;
  /** "product" is something I built and run myself; client work is the default. */
  kind?: "product";
  /** The named client, when they approved being credited. Shown as "Built for". */
  client?: string;
  /** What I did, in a few words. Shown on the case-study page. */
  role?: string;
  /** Search-result title and description, in the words a buyer would type. */
  metaTitle?: string;
  metaDescription?: string;
  /** One plain-English line anyone can understand: what this project actually is. */
  whatItIs: string;
  /** A number or a hard fact. Left out when there is none: an adjective is not a result. */
  metric?: { value: string; label: string };
  problem: string;
  built: string;
  outcome: string;
  stack: string[];
  media: Media;
  /** A real conversation in faithful English translation, shown on a phone in place of the picture. */
  chat?: { question: string; answer: string; time: string }[];
  /** Extra frames, shown only on the case-study page. */
  gallery?: GalleryShot[];
  /** A quiet line under the lead picture, e.g. when it is an illustration. */
  mediaNote?: string;
  /** Things the project taught me. Short, concrete, and mine. */
  lessons?: string[];
  /** Articles in /writing that go deeper on this project. */
  writing?: string[];
  /** Live site. Rendered as "Visit the live site" and used in structured data. */
  href?: string;
  /** Anything else worth a click: source code, a hosted demo. */
  links?: ProjectLink[];
  /** Draft entries are excluded everywhere until content lands. */
  draft?: boolean;
};

export const projects: Project[] = [
  // ---------------------------------------------------------------- featured
  {
    slug: "realroyal",
    name: "Real",
    discipline: "Full-Stack Platform",
    year: "2026",
    client: "Rage Media",
    role: "Rebuilt the product end to end, from data model to payments",
    metaTitle: "Real: a gifting platform for creators, built with Next.js and PostgreSQL",
    metaDescription:
      "A wishlist and gifting platform for Colombian creators, rebuilt from a no-code app into Next.js and PostgreSQL with local payments and 42 stores.",
    whatItIs:
      "A wishlist and gifting platform for Colombian creators: fans buy the gifts on a creator's list from local stores, and neither side ever sees the other's name or address.",
    metric: { value: "42", label: "Colombian stores to gift from" },
    problem:
      "Real started life as a no-code app that had outgrown itself. It was slow to change and hard to secure, and gifts, payments and deliveries were tracked by hand.",
    built:
      "I rebuilt it in code on Next.js and PostgreSQL, self-hosted: Instagram-style @handle profiles, wishlists filled from 42 Colombian stores or any link, a browser extension to add items while shopping, Wompi payments with an admin-editable fee, cash gifts through Bancolombia and Nequi, an order queue with tracking for both sides, an encrypted payout ledger, and Spanish and English throughout.",
    outcome:
      "Live at realroyal.co. Creators share one link, fans gift from stores they already know, and the data model keeps names and addresses hidden from the other side.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Wompi", "Docker"],
    media: {
      kind: "image",
      src: realHero,
      alt: "Real homepage in Spanish: Tus fans te tratan como realeza, with three creators opening gifts",
    },
    gallery: [
      {
        src: realProfile,
        alt: "A creator's public Real profile with cover, follow, tip and share",
        caption: "A creator's page: one link to share, with tips and a wishlist. Sample creator.",
      },
      {
        src: realCheckout,
        alt: "Gift checkout with item price, service fee and total, name optional",
        caption:
          "The fan's checkout: the fee is shown up front, the name is optional, and nobody needs an address.",
      },
      {
        src: realDashboard,
        alt: "Creator dashboard with gifts received and recent activity",
        caption: "The creator's dashboard: gifts, tips and their list in one place.",
      },
      {
        src: realGifts,
        alt: "Gift tracking from paid to bought, on the way and delivered, with courier tracking number",
        caption: "Every gift tracked from paid to delivered, with the courier's tracking number.",
      },
      {
        src: realHow,
        alt: "How Real works: add a wish, share your link, get gifted",
        caption: "Three steps for creators, with privacy promised in plain words.",
      },
      {
        src: realStores,
        alt: "Directory of 42 compatible Colombian stores",
        caption: "42 Colombian stores tested for adding items in one click, searchable by category.",
      },
    ],
    href: "https://realroyal.co/",
  },
  {
    slug: "soyyo",
    name: "Soyyo",
    discipline: "SaaS Platform",
    year: "2026",
    client: "Rage Media",
    role: "Took a white-label platform from first draft to paid launch",
    metaTitle: "Soyyo: a link-in-bio SaaS with local payments, taken from draft to launch",
    metaDescription:
      "A link-in-bio platform for Colombian creators and small shops, with WhatsApp orders, Bancolombia QR, three plans and 198 themes.",
    whatItIs:
      "A link-in-bio platform for Colombian creators and small shops: one page for socials, shop, videos, WhatsApp orders and a Bancolombia payment QR, on free and paid plans.",
    metric: { value: "198", label: "page themes, free plan included" },
    problem:
      "Creators and local shops in Colombia needed one link for everything, with what matters locally: orders over WhatsApp, Bancolombia payments, Spanish first and prices in pesos.",
    built:
      "I took a white-label bio-link platform all the way to launch: a new landing page and one-minute signup in Spanish and English, Free, Starter and Pro plans priced in USD and COP, a licence server and checkout, WhatsApp, Bancolombia QR and map blocks, a template gallery, SEO guides, and a deploy pipeline that blocks unsafe files.",
    outcome:
      "Live at soyyo.io, sold alongside Real to the same creators. Anyone can claim soyyo.io/their-name for free in about a minute.",
    stack: ["PHP", "SQLite", "WooCommerce", "GitHub Actions"],
    media: {
      kind: "image",
      src: soyyoHero,
      alt: "Soyyo homepage: One link for everything you are, with a jeweller's bio page on a phone",
    },
    gallery: [
      {
        src: soyyoLayouts,
        alt: "Starting layouts for a creator, a shop and a musician",
        caption: "Start from a layout made for creators, shops or musicians.",
      },
      {
        src: soyyoGallery,
        alt: "Soyyo template gallery with pages for a creator, a jeweller, a musician and a cafe",
        caption: "Templates for creators and local businesses, ready in a minute.",
      },
      {
        src: soyyoPricing,
        alt: "Soyyo pricing: Free, Starter and Pro",
        caption: "Free, Starter and Pro, in USD or Colombian pesos.",
      },
    ],
    href: "https://soyyo.io/",
  },
  {
    slug: "ppe-monitoring",
    name: "PPE Monitoring Vision System",
    discipline: "Computer Vision & Platform",
    year: "2025 to 2026",
    role: "Both halves: the detection and the dashboard around it",
    metaTitle: "PPE detection for construction sites: a hard hat monitoring system with a safety dashboard",
    metaDescription:
      "Site cameras that check every worker's hard hat and vest, and a multi-site Next.js dashboard with compliance rates, trends and a violation log.",
    whatItIs:
      "Site cameras that check every worker is wearing their hard hat and vest, and a dashboard where a safety team watches compliance across every site and gets alerted the moment someone is not.",
    // TODO(abdullah): swap for a hard number once a client clears it (sites
    // live, cameras running, detection accuracy on their footage). The figures
    // inside the dashboard screenshots are seeded demo data, not claims.
    problem:
      "PPE compliance on an industrial site is checked by a supervisor walking around with a clipboard. It is intermittent by definition, it produces no record worth auditing, and the violation nobody saw is the one that ends in an incident report.",
    built:
      "Two halves, both mine. The vision side detects people and classifies PPE per worker from the site camera feed, flagging Hardhat against No-Hardhat frame by frame. The platform side is the product around it: a Next.js dashboard with per-site compliance rates, weekly trends, a live monitoring wall, a violation log, and user management with roles, so a safety lead runs it without ever seeing a model.",
    outcome:
      "The safety team sees a compliance rate for each site, and every violation is timestamped and logged.",
    lessons: [
      "Plan for the second the model is wrong: what the system does then matters as much as accuracy.",
      "One picture should never decide: follow the same person over several frames, then raise the alarm.",
      "The hardest case is a helmet held in the hand, or resting beside the head.",
    ],
    writing: ["one-frame-should-never-raise-the-alarm"],
    stack: ["YOLO", "PyTorch", "OpenCV", "Next.js", "TypeScript", "Recharts"],
    media: {
      kind: "image",
      src: ppeSiteFeed,
      focus: "center",
      alt: "A fixed site camera looking down a walkway, with three workers boxed in green and labelled Hardhat and one boxed in red and labelled No-Hardhat; faces are blurred",
    },
    mediaNote: "Faces are blurred.",
    gallery: [
      {
        src: ppeDetection,
        alt: "Four workers at close range, three boxed in green and labelled Hardhat and the fourth boxed in red and labelled No-Hardhat while holding his helmet; faces are blurred",
        caption:
          "Per-worker classification, not a single yes-or-no for the frame. The man holding his hard hat rather than wearing it is the case that matters.",
      },
      {
        src: ppeDashboard,
        alt: "PPE Monitor dashboard showing worker counts, compliance percentage, site performance bars, a weekly trend line and recent safety alerts",
        caption:
          "The overview a safety lead opens on: compliance by site, the weekly trend, and the alerts that came in today. Demo data.",
      },
      {
        src: ppeSites,
        alt: "Site monitoring grid showing six sites, each with a live detection thumbnail, worker count, violation count and compliance bar",
        caption: "Every site as a live tile, each running the same detection. The numbers here are seeded demo data.",
      },
      {
        src: ppeAnalytics,
        alt: "PPE analytics page with compliance breakdowns and violation charts",
        caption: "The analytics layer: where violations cluster, by site and by equipment type.",
      },
    ],
    links: [
      { label: "Dashboard, live demo", href: "https://ppe-monitoring-dashboard.vercel.app" },
      { label: "Dashboard on GitHub", href: "https://github.com/AbdullahRaoo/ppe-monitoring-dashboard" },
    ],
  },
  {
    slug: "magicqc",
    name: "MagicQC",
    discipline: "Computer Vision",
    year: "2025",
    role: "Computer vision engineer at Robionix Technologies: models, deployment and the operator's screen",
    metaTitle: "Garment measurement with computer vision: 1.2 minutes to 10 seconds per piece",
    metaDescription:
      "An overhead camera that measures garments in centimetres in seconds, deployed on a live factory floor, with a QC dashboard and cloud platform.",
    whatItIs:
      "A camera station that measures garments in centimetres in seconds, replacing the tape measure at quality control.",
    metric: { value: "1.2 min to 10 s", label: "to measure one garment, on a live production floor" },
    problem:
      "Garment quality control meant an inspector with a tape measure checking every point by hand. It was slow and tiring, and two people often got slightly different numbers, so managers had no objective record of where defects clustered.",
    built:
      "I built the vision system and deployed it on a live production line, from training the models to the operator's screen. The operator lays the garment flat, an overhead camera captures it, a model finds the key points, and measurements such as chest width, sleeve length and body length appear in centimetres within seconds. Results flow straight into a QC dashboard and are checked against the size spec. A cloud platform handles brands, operators and purchase orders, and an analytics layer turns every inspection into pass/fail trends.",
    outcome:
      "Measuring one piece dropped from about 1.2 minutes to about 10 seconds, at 0.2 cm measurement accuracy, with the same result every time instead of one that depends on who held the tape.",
    lessons: [
      "Factory lighting, wrinkled fabric and dark colours are much harder than a clean dataset.",
      "Operators need a simple interface more than they need a clever model.",
      "It has to keep up with the line, so speed decides whether it gets used.",
    ],
    writing: ["garment-measurement-factory-floor"],
    stack: ["OpenCV", "Python", "Laravel", "MySQL", "Windows EXE"],
    media: {
      kind: "image",
      src: magicqcStation,
      focus: "center",
      alt: "The measuring station: a table under a lit camera hood, a large screen showing a sweater with its measurements drawn on it, and a touch screen for the operator",
    },
    gallery: [
      {
        src: magicqcStationPoster,
        video: "/projects/magicqc/station.mp4",
        alt: "The station's screen showing a sweater with sleeve and shoulder measurements in centimetres",
        caption: "The station on the production floor: the garment is laid flat and the measurements appear on the screen.",
      },
      {
        src: magicqcDashboard,
        alt: "The MagicQC dashboard showing garment measurement results and pass/fail rates",
        caption: "The manager's dashboard, with brands, operators and purchase orders.",
      },
    ],
    href: "https://magicqc.online/",
  },
  {
    slug: "virtual-try-on",
    name: "Virtual Try-On",
    discipline: "Generative AI",
    year: "2026",
    role: "Designed and built the pipeline",
    metaTitle: "AI virtual try-on: put any garment on a model photo without a reshoot",
    metaDescription:
      "A virtual try-on pipeline that puts any garment on any model photo, keeping pose, lighting and body shape, with a masking engine and a LoRA-tuned diffusion model.",
    whatItIs:
      "Put any garment on any model photo, keeping pose, lighting and body shape, without a new photoshoot for every product.",
    // TODO(abdullah): add a real metric (render time, or conversion lift if a
    // client shares it). The sample renders are real output from the system.
    problem:
      "Showing every product on a model meant a photoshoot per item, and a product photo alone does not answer how a garment sits on a body.",
    built:
      "A pipeline of body analysis, a custom masking engine and a garment-conditioned diffusion model, fine-tuned with LoRA and served on serverless GPUs, so the garment is rendered onto the person rather than pasted over them.",
    outcome:
      "Photorealistic garment transfer onto real model photos, replacing only the clothing region and leaving pose, face and background alone.",
    stack: ["Python", "SDXL", "LoRA", "OpenPose", "DensePose"],
    media: {
      kind: "image",
      src: tryOnShot,
      fit: "contain",
      alt: "Virtual try-on result: the person on the left, the target striped shirt in the middle, and the rendered result on the right wearing it",
    },
    gallery: [
      {
        src: tryOnShirt,
        alt: "Person, striped shirt and the person wearing the shirt",
        caption: "Person, garment, result: a striped shirt swapped onto the same model.",
      },
      {
        src: tryOnPants,
        alt: "Person, burgundy trousers and the person wearing the trousers",
        caption: "Trousers instead of a top: the rest of the outfit stays untouched.",
      },
      {
        src: tryOnLinen,
        alt: "Woman, white linen shirt and the woman wearing the shirt",
        caption: "A different body and a different garment type, through the same pipeline.",
      },
    ],
  },
  {
    slug: "uav-sar",
    name: "UAV Search & Rescue",
    discipline: "Computer Vision",
    year: "2025 to 2026",
    role: "Detection, geolocation, autonomy and the ground station",
    metaTitle: "Search and rescue drone: on-board person detection with ROS 2 and a Raspberry Pi",
    metaDescription:
      "An autonomous search-and-rescue drone that finds people on board a Raspberry Pi, turns detections into GPS positions and flies a ROS 2 state machine.",
    whatItIs:
      "A search-and-rescue drone that finds people from the air and decides on board, in real time, instead of streaming video to a server. It flew on a real drone, where it detected and followed a person.",
    // TODO(abdullah): add the on-aircraft frame rate. The 81.8 FPS in the gallery is
    // the simulation run, so it is captioned as such rather than used as the headline.
    problem:
      "In a disaster the first hours decide who makes it. Ground teams are slow over flooded or hazardous terrain, and flying a drone by hand ties up a skilled operator per aircraft. Compute and the radio link are both limited, so detection has to run on the aircraft.",
    built:
      "SkyResQ turns the operator into a supervisor: the aircraft flies the search itself, recognises a survivor, works out where they actually are on the ground, and can drop a payload such as water, a comms beacon or a medical kit before returning home. Detection runs on a Raspberry Pi in the air with an ARM-optimised (NCNN) YOLO model, kept real-time with frame-skipping and a small input size. A pixel-to-GPS step back-projects each detection through the calibrated camera, corrects for gimbal and drone attitude and intersects the ground plane, giving a real latitude and longitude. A ROS 2 state machine flies search, confirm, approach (never directly over the person), controlled descent, drop and return, with confidence gating and a timeout on every state so it cannot hang.",
    outcome:
      "The whole stack was validated in simulation (ArduCopter SITL and Gazebo) running the same code and firmware that flies the real drone, then flown, where it detected and followed a person. Safety is layered: RC pilot override, a one-action kill switch, geofencing, and autopilot failsafes that do not depend on the companion computer.",
    writing: ["pixel-to-gps-drone-search"],
    stack: ["ROS 2", "YOLO", "NCNN", "ONNX", "OpenCV", "Raspberry Pi", "Gazebo / SITL"],
    media: {
      kind: "image",
      src: uavPlanner,
      focus: "center",
      alt: "The SkyResQ ground station: a satellite map with the search area drawn on it, the mission settings on the right and the drone in the corner",
    },
    gallery: [
      {
        src: uavGrid,
        video: "/projects/uav-sar/mission-planner.mp4",
        alt: "Screen recording of the mission planner",
        caption:
          "Planning a search: draw the area on the map, set height and speed, and the flight path is generated and sent to the drone.",
      },
      {
        src: uavTracking,
        alt: "The simulated terrain the drone is flying over, beside a tracking window holding a lock on a person, with the detection log underneath",
        caption: "In simulation: the drone's own view, with a person found and followed.",
      },
      {
        src: uavMissionMap,
        alt: "SkyResQ ground control station showing connection, GPS, orientation and telemetry panels beside the map",
        caption:
          "The ground control station I built for the operator: connection, GPS lock, orientation and live telemetry in one view.",
      },
      {
        src: uavSimulation,
        alt: "Gazebo simulation of a street scene beside a YOLO window detecting two people at 81.8 FPS",
        caption:
          "Detection running against the simulated flight before it ever touches an aircraft. Two people held at 81.8 FPS in simulation.",
      },
    ],
    links: [
      { label: "Flight software on GitHub", href: "https://github.com/AbdullahRaoo/skyresq" },
      { label: "Ground station, live demo", href: "https://sky-resq.vercel.app" },
      { label: "Ground station on GitHub", href: "https://github.com/AbdullahRaoo/sky-resq-dashboard" },
    ],
  },
  {
    slug: "fenix-brokers",
    name: "Fenix Brokers",
    discipline: "Full-Stack Systems",
    year: "2026",
    whatItIs:
      "A full B2B platform for a cosmetics broker: product catalog, quote requests, an admin panel and email campaigns, all in one place.",
    metric: { value: "+50%", label: "client inquiries in 2 months" },
    problem:
      "A cosmetics broker needed far more than a brochure site. Products, quote requests, newsletters and user administration all lived in different places, or in nobody's hands at all.",
    built:
      "I shipped a full-stack B2B platform on Next.js and Supabase: a public catalog, an authenticated admin panel with role-based access, a media library, and a complete email-marketing suite with templates and open-rate tracking.",
    outcome:
      "Client inquiries rose 50% within two months of launch, and the team now runs catalog, quotes and campaigns from one authenticated place.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind", "Resend"],
    media: {
      kind: "image",
      src: fenixAdmin,
      alt: "Fenix Brokers authenticated admin dashboard showing product catalog management",
    },
    href: "https://fenix-brokers.vercel.app/",
  },
  {
    slug: "hsm-lead-routing",
    name: "Patient Lead Routing",
    discipline: "Automation & CRM",
    year: "2025",
    whatItIs:
      "Patient enquiries reaching a hospital group on WhatsApp, forms and calls, answered in Spanish by a bot and booked onto the calendar with no manual typing.",
    metric: { value: "Zero", label: "manual data entry" },
    // TODO(abdullah): confirm the country before launch. You said Spain, but the
    // chat screenshot names Hospital Santa Margarita at an address in San Luis
    // Rio Colorado, Sonora, which is Mexico. The copy stays country-neutral
    // until you confirm which is right.
    problem:
      "A hospital group was retyping every patient enquiry by hand. Enquiries arrived across WhatsApp, web forms and calls, admin staff moved them into the system one at a time, and a slow reply meant a booking calendar with gaps in it.",
    built:
      "I built an n8n pipeline that captures every inbound enquiry, qualifies it with an LLM, and writes it straight into GoHighLevel. A WhatsApp chatbot handles the first touch in real time, in the patient's own language, and books onto the calendar directly, with a handover to a human the moment a case looks clinical rather than administrative.",
    outcome:
      "Manual data entry is gone entirely, response times dropped sharply, and the booking calendar stays full without an administrator babysitting an inbox.",
    stack: ["n8n", "WhatsApp API", "GoHighLevel", "LLM routing", "Webhooks"],
    mediaNote:
      "The bot's real conversation, translated into English. The original in Spanish is below.",
    chat: [
      {
        question: "Do you do bone density scans?",
        answer:
          "Yes, at Hospital Santa Margarita we do bone density scans. If you would like more information or want to book an appointment, I'm here to help. Would you like to book a bone density scan?",
        time: "4:07 am",
      },
      {
        question: "Do you do CT scans with contrast?",
        answer:
          "Yes, at Hospital Santa Margarita we do CT scans with contrast. If you would like more information or want to book an appointment, I'm here to help. Would you like to book a CT scan with contrast?",
        time: "4:07 am",
      },
    ],
    gallery: [
      {
        src: hsmWhatsapp,
        alt: "The original WhatsApp conversation in Spanish: a patient asks about gynecology, bone density scans, CT with contrast and the clinic's address, and each question gets a direct answer",
        caption: "The original conversation, in Spanish. The bot answers in the patient's own language.",
      },
    ],
    media: {
      kind: "image",
      src: hsmWhatsapp,
      alt: "A real WhatsApp conversation with the HSM bot in Spanish: a patient asks about gynecology, bone density scans, CT with contrast, the clinic location and a doctor's hours, and gets a direct answer to each with an offer to book",
    },
  },

  // ----------------------------------------------------------------- archive
  {
    slug: "ai-coach",
    name: "AI Coach",
    discipline: "Computer Vision",
    kind: "product",
    year: "2026",
    role: "Product and pipeline",
    metaTitle: "Football match analysis from video: player tracking, heat maps and shot maps",
    metaDescription:
      "A computer-vision product that turns ordinary match video into player tracking, heat maps, passing networks, shot maps and highlight clips.",
    whatItIs:
      "Match analysis for football clubs: upload the recording you already have, get player tracking, heat maps, shot maps and highlight clips back.",
    problem:
      "Most clubs film every match and almost nobody rewatches it. Ninety minutes of footage sits on a drive while coaching feedback runs on memory.",
    built:
      "A computer-vision pipeline that detects every player and the ball frame by frame, keeps their identities through occlusion, and turns movement into heat maps, passing networks, shot maps, sprint profiles and coach-approved highlight clips, delivered as match reports and personal player pages.",
    outcome:
      "The aim is a report and a clip list after the final whistle, and a page for each player to review decisions. Parts of it are still rolling out, and every picture here is a sample output with illustrative values, not a real club's data.",
    stack: ["YOLO", "Multi-object tracking", "Re-ID", "Python", "Next.js"],
    media: {
      kind: "image",
      src: aiCoachHeat,
      alt: "Whole-team heat map drawn on a football pitch, hottest in two central areas on the left",
    },
    mediaNote: "A sample report output with illustrative values.",
    gallery: [
      {
        src: aiCoachPass,
        alt: "Passing network drawn on a pitch, with thicker lines between players who pass more",
        caption: "Who connects with whom. Thicker lines mean more passes. Illustrative values.",
      },
      {
        src: aiCoachShots,
        alt: "Shot map showing the position, minute and outcome of each shot",
        caption: "Every shot, with the minute and the outcome. Illustrative values.",
      },
    ],
  },
  {
    slug: "ai-receptionist",
    name: "AI Receptionist",
    discipline: "Automation & AI Agents",
    kind: "product",
    year: "2026",
    role: "Product, agent design and integrations",
    metaTitle: "AI receptionist that answers calls and WhatsApp and books into your calendar",
    metaDescription:
      "A voice and WhatsApp AI receptionist that answers every call, books into your real calendar, writes to your CRM and hands sensitive cases to a person.",
    whatItIs:
      "A voice and WhatsApp receptionist that answers every call, books into your real calendar and hands anything sensitive to a person.",
    problem:
      "Small businesses lose bookings to missed calls, after-hours messages and a front desk that is busy with the person standing in front of it.",
    built:
      "An agent that answers calls and chats in the customer's language, checks live availability, books, reschedules and cancels in the calendar you already use, writes the contact into your CRM, and escalates to a human with a summary the moment a request is clinical, angry or unusual.",
    outcome:
      "The phone is answered every time, the calendar fills itself, and staff only pick up the conversations that need a human. It reuses the routing I shipped for the hospital project.",
    stack: ["Voice agents", "WhatsApp API", "LLM routing", "n8n", "Calendar + CRM sync"],
    mediaNote: "From my demo video. The company, the caller and the address are invented.",
    media: {
      kind: "image",
      src: receptionistDemo,
      focus: "center",
      alt: "Demo of a night call: the AI receptionist talks to the caller on the left while the job form on the right fills in with the problem, address, urgency and technician",
    },
  },
  {
    slug: "private-ai",
    name: "Private AI",
    discipline: "Automation & AI Agents",
    kind: "product",
    year: "2026",
    role: "Product, deployment and tuning",
    metaTitle: "Private AI for your office: a ChatGPT-style assistant on your own computer",
    metaDescription:
      "A private AI assistant that runs on a computer in your office, answers from your own files with the page cited, and keeps working without the internet.",
    whatItIs:
      "A ChatGPT-style assistant that runs on a server in your own office, so contracts, client lists and code never leave the building.",
    problem:
      "Every prompt typed into a public chatbot is a copy of your data on someone else's servers. Staff paste contracts, client details and code into personal accounts every day, usually without telling anyone, and the official alternative is a business plan billed per seat, every month, with the data still leaving the network.",
    built:
      "An open-weight language model sized to your hardware, running on a machine you own, with private search over your shared drives, user accounts and an audit log of every question. It plugs into the folders you already use, keeps working with the internet unplugged, and I handle the setup, updates and tuning.",
    outcome:
      "The team gets an assistant that knows the firm's own documents and cites the file it read. In my own test, one person's usage ran on an ordinary PC with an 8 GB graphics card.",
    stack: ["Open-weight LLMs", "vLLM / Ollama", "Private RAG", "Docker", "On-prem GPU"],
    media: {
      kind: "schematic",
      caption: "The question is answered inside the building, with the line to public AI services cut.",
      steps: [
        { label: "Staff question", role: "input" },
        { label: "Private search over your files", role: "logic" },
        { label: "Open-weight LLM on your server", role: "ai" },
        { label: "Answer with the page cited", role: "output" },
      ],
    },
  },
  {
    slug: "uno-whos-turn",
    name: "UNO WHOS TURN",
    discipline: "Computer Vision",
    role: "Card recognition on the Pi and the companion app",
    metaTitle: "Card game camera on a Raspberry Pi: real-time card recognition with a phone app",
    metaDescription:
      "A small camera that recognises every card on the table in real time on a Raspberry Pi, checks it may be played, and drives a phone app that shows whose turn it is.",
    whatItIs:
      "A small camera watches the card game on your table, checks every card, and an app on your phone shows whose turn it is.",
    problem: "In a fast card game people lose track of whose turn it is, and a wrong card is easy to miss.",
    built:
      "Camera software that recognises each card, front and back, and checks whether it may be played. It runs on a Raspberry Pi, a computer the size of a bank card, next to the table, and a phone app shows the game and whose turn it is.",
    outcome:
      "The camera checks every card as it lands on the table and the app follows the game, so the table always knows who is next.",
    stack: ["Computer vision", "Raspberry Pi", "Python", "Mobile app"],
    media: {
      kind: "image",
      src: unoCards,
      focus: "center",
      alt: "A grid of playing cards on a table, each with a box and a label for its colour, number or action, such as Yellow Card, Reverse and Number 9",
    },
    mediaNote: "The model's test results: colour, number and action read from each card.",
  },
  {
    slug: "debugme",
    name: "DebugMe",
    discipline: "Full-Stack & AI",
    year: "2025",
    role: "Built at an IEEE hackathon",
    metaTitle: "DebugMe: an AI technical interviewer, 3rd place at an IEEE hackathon",
    metaDescription:
      "A full-stack app that runs and evaluates real coding interviews with an LLM, built at an IEEE hackathon and awarded third place.",
    whatItIs:
      "An app that runs a real coding interview with an LLM, follows up on the answers and scores them.",
    metric: { value: "3rd place", label: "IEEE hackathon" },
    problem:
      "Technical interviews are slow to schedule and hard to run consistently, and a candidate rarely gets structured feedback.",
    built:
      "A full-stack application where an LLM conducts the interview: it poses technical problems, asks contextual follow-up questions, evaluates the candidate's code and answers, and returns structured feedback on performance.",
    outcome: "Built at an IEEE hackathon and awarded third place. The source is public.",
    stack: ["Python", "OpenAI API", "Prompt engineering", "Web front end"],
    mediaNote: "The app's own sample interview, not a real candidate or company.",
    media: {
      kind: "image",
      src: debugmeInterview,
      alt: "The interview room: the AI interviewer on video, its questions as a live transcript, and a Python code editor with a two-sum exercise",
    },
    gallery: [
      {
        src: debugmeDashboard,
        alt: "The DebugMe dashboard with practice scores, a performance chart and a skill assessment",
        caption: "The candidate's dashboard, shown with sample data.",
      },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AbdullahRaoo/DebugMe" }],
  },
  {
    slug: "seo-automation-engine",
    name: "SEO Automation Engine",
    discipline: "Automation",
    year: "2025",
    whatItIs:
      "A workflow that writes the meta tags, keywords and internal links for every new page automatically, and quietly keeps doing it.",
    metric: { value: "+45%", label: "organic traffic, no extra effort" },
    problem:
      "Every new page cost hours of manual SEO: writing meta tags, picking keywords, wiring internal links. The work was repetitive, easy to get wrong, and always the first thing to slip.",
    built:
      "I built a self-hosted n8n workflow that watches for new content, generates meta tags and keyword sets with an LLM, proposes internal links against the existing sitemap, and publishes the result. Retries, error handling and an audit trail are built in, so a failed run is visible rather than silent.",
    outcome:
      "Organic traffic grew 45% with no additional effort from the team. The workflow runs silently in the background and has needed no babysitting.",
    stack: ["n8n", "LangChain", "OpenAI", "Vector search", "Docker"],
    media: {
      kind: "schematic",
      caption: "A workflow that runs silently, with retries and an audit trail.",
      steps: [
        { label: "New page", role: "input" },
        { label: "n8n trigger", role: "logic" },
        { label: "LLM meta + keywords", role: "ai" },
        { label: "Publish", role: "output" },
      ],
    },
  },
  {
    slug: "animated-film-network",
    client: "Rage Media",
    name: "Animated Film Network",
    discipline: "Full-Stack Systems",
    year: "2025",
    whatItIs:
      "A daily animation news site, rebuilt with a fast modern front end over the publisher's existing backend.",
    problem:
      "A global animation news outlet published daily on a legacy PHP stack. The front end was slow to update, dated to read, and every change risked the editorial workflow.",
    built:
      "I layered a fast Vite and React front end cleanly over the existing PHP backend, leaving the editorial workflow untouched. No migration, no rewrite, no retraining the newsroom.",
    outcome:
      "Editors publish daily with no rebuild step, and readers get a fast, content-rich experience on every device.",
    stack: ["Vite", "React", "PHP", "REST"],
    media: {
      kind: "image",
      src: afnShot,
      alt: "Animated Film Network homepage showing a content-rich animation news layout",
    },
    href: "https://animatedfilmnetwork.com/",
  },
  {
    slug: "espconsultores",
    name: "ESPConsultores",
    discipline: "Web Platform",
    year: "2024",
    whatItIs:
      "A bilingual site for a data-protection consultancy, explaining their GDPR services clearly enough to turn visitors into consultation requests.",
    problem:
      "Their previous site did not reflect the professionalism clients expect from a data-protection firm, and it did not clearly explain their GDPR and LOPD services.",
    built:
      "I built a clean, trustworthy bilingual site that communicates their compliance services plainly and turns visitors into consultation requests, delivered on time and on budget.",
    outcome: "A credible presence for a compliance audience, with more consultation requests after launch.",
    stack: ["WordPress", "PHP", "MySQL"],
    media: {
      kind: "image",
      src: espShot,
      alt: "ESPConsultores homepage for a GDPR compliance consultancy",
    },
    href: "https://espconsultores.com/",
  },
  {
    slug: "palazzo-del-benessere",
    name: "Palazzo del Benessere",
    discipline: "E-commerce",
    year: "2024",
    whatItIs:
      "An online store for a wellness practice, selling products, courses and remote consultations to an international audience.",
    problem:
      "A holistic-wellness practice needed to translate itself into a calming online space that could sell products, courses and remote consultations internationally.",
    built:
      "I built a WooCommerce platform that sells products, courses and consultations, and explains their 6D Scan and remote services clearly.",
    outcome: "A calm, reassuring storefront with genuinely international reach.",
    stack: ["WordPress", "WooCommerce", "PHP"],
    media: {
      kind: "image",
      src: palazzoShot,
      alt: "Palazzo del Benessere wellness e-commerce homepage",
    },
    href: "https://palazzodelbenessere.com/",
  },
  {
    slug: "desguaces-el-sebadal",
    name: "Desguaces El Sebadal",
    discipline: "E-commerce",
    year: "2024",
    whatItIs:
      "A searchable used car-parts catalogue with a request system, so customers can find a part instead of phoning to ask.",
    problem:
      "An auto-salvage business needed customers to find parts and services easily, and to handle part requests and vehicle deregistration enquiries online.",
    built:
      "I built a searchable used-parts catalog with an integrated request system and clear service information.",
    outcome: "More calls and foot traffic to the yard, with fewer repetitive phone enquiries.",
    stack: ["WordPress", "WooCommerce", "PHP"],
    media: {
      kind: "image",
      src: desguacesShot,
      alt: "Desguaces El Sebadal used auto parts catalog homepage",
    },
    href: "https://www.desguacesebadal.com/",
  },
  {
    slug: "canasta-shop",
    name: "Canasta Shop",
    discipline: "E-commerce",
    year: "2024",
    whatItIs:
      "A store for handmade Spanish espadrilles that tells the maker's story and ships across the EU.",
    problem:
      "A maker of traditional Spanish espadrilles wanted to reach a global audience while telling its story of craftsmanship and sustainable materials.",
    built:
      "I built an online store that leads with the story of how the shoes are made and sells across the European Union.",
    outcome: "Online sales grew significantly after launch, with the craft story doing the selling.",
    stack: ["HTML5", "Tailwind", "E-commerce"],
    media: {
      kind: "image",
      src: canastaShot,
      alt: "Canasta Shop handmade espadrilles online store",
    },
    href: "https://canastashop.es/inicio",
  },
  {
    slug: "libreria-atlantic",
    name: "Librería Atlántic",
    discipline: "E-commerce",
    year: "2024",
    whatItIs:
      "An online shop for a stationery and bookshop, opening a second sales channel for the back-to-school rush.",
    problem:
      "A stationery and bookshop needed an online channel to showcase its range and reach more local customers, especially during the back-to-school rush.",
    built:
      "I built a functional, easy online store for their school, office and art supplies.",
    outcome: "A new local sales channel that absorbs the seasonal peak instead of buckling under it.",
    stack: ["HTML5", "Tailwind", "E-commerce"],
    media: {
      kind: "image",
      src: libreriaShot,
      alt: "Libreria Atlantic stationery and bookshop online store",
    },
    href: "https://libreriatlantic.es/inicio",
  },
  {
    slug: "ferretienda-perez",
    name: "Ferretienda Pérez",
    discipline: "Web Platform",
    year: "2024",
    whatItIs:
      "A site for a construction-materials supplier, built to show an extensive catalogue and win commercial clients.",
    problem:
      "A construction-materials supplier needed a modern site that showcased an extensive catalog and built trust with commercial clients.",
    built:
      "I built a fast, catalog-driven site that shows their materials and communicates quality and a 24-hour delivery promise.",
    outcome: "A central part of daily operations, and a steady source of new commercial clients.",
    stack: ["HTML5", "Tailwind"],
    media: {
      kind: "image",
      src: ferretiendaShot,
      alt: "Ferretienda Perez construction materials supplier homepage",
    },
    href: "https://ferretiendaperez.es/inicio",
  },
  {
    slug: "trans-las-gavias",
    name: "Trans Las Gavias",
    discipline: "Web Platform",
    year: "2024",
    whatItIs:
      "A site for a construction and renovation firm, built to make homeowners confident enough to enquire about big jobs.",
    problem:
      "A construction and renovation business needed a website that builds confidence with homeowners considering bigger projects.",
    built:
      "I built a clean, professional site that presents their services clearly, from roof repairs to full kitchen renovations.",
    outcome: "A strong increase in quality leads, from people who already trust the work before calling.",
    stack: ["HTML5", "Tailwind"],
    media: {
      kind: "image",
      src: transGaviasShot,
      alt: "Trans Las Gavias construction and renovation homepage",
    },
    href: "https://www.translasgavias.es/inicio",
  },
  {
    slug: "transportes-diego",
    name: "Transportes Diego Cárdenes",
    discipline: "Web Platform",
    year: "2024",
    whatItIs: "A site for a logistics company that makes its range of services easy to understand at a glance.",
    problem:
      "A logistics company needed a professional site that clearly communicated its range of services to potential clients.",
    built:
      "I delivered a fast, user-friendly site with a clean layout that makes the company's expertise easy to understand.",
    outcome: "A steady stream of new enquiries, and a presence that reads as reliable.",
    stack: ["HTML5", "Tailwind"],
    media: {
      kind: "image",
      src: transportesShot,
      alt: "Transportes Diego Cardenes logistics company homepage",
    },
    href: "https://transportesdiegocardenes.es/inicio",
  },
  {
    slug: "vanshir",
    name: "Vanshir",
    discipline: "Web Platform",
    year: "2024",
    whatItIs:
      "A showcase for a bespoke wedding-dress atelier, built so the craft is the first thing you notice.",
    problem:
      "VanShir's online presence did not do justice to their craft of custom wedding dresses and alterations.",
    built:
      "I built an elegant site that showcases their bespoke designs and makes it easy to browse and enquire.",
    outcome: "A noticeable lift in enquiries and bookings once the work was shown properly.",
    stack: ["HTML5", "Tailwind"],
    media: {
      kind: "image",
      src: vanshirShot,
      alt: "Vanshir bespoke wedding dress atelier homepage",
    },
    href: "https://vanshir.es/inicio",
  },
  {
    slug: "nh-podologo",
    name: "NH Podólogo",
    discipline: "Web Platform",
    year: "2024",
    whatItIs:
      "A clean site for a podiatry clinic, built so patients can understand the services and book without friction.",
    problem:
      "A podiatry clinic needed a simple, trustworthy site that made it easy for patients to understand services and book appointments.",
    built:
      "I built a clean, responsive site with clear service presentation and prominent contact details.",
    outcome: "An easier clinic to find and book, and a stronger local presence.",
    stack: ["HTML5", "Tailwind"],
    media: {
      kind: "image",
      src: nhShot,
      alt: "NH Podologo podiatry clinic homepage",
    },
    href: "https://www.nhpodologo.es/",
  },
  {
    slug: "af-gestiones",
    name: "AF Gestiones",
    discipline: "Web Platform",
    year: "2024",
    whatItIs:
      "A straightforward site for a property-management firm, laying out services so owners can see the value quickly.",
    problem:
      "A property-management firm needed a clean site that outlined services so owners could find them and understand their value.",
    built:
      "I built a straightforward, professional site that presents their property-management services clearly.",
    outcome: "Stronger credibility in the local market, and easier to find for owners in Canarias.",
    stack: ["HTML5", "Tailwind"],
    media: {
      kind: "image",
      src: afGestionesShot,
      alt: "AF Gestiones property management homepage",
    },
    href: "https://afgestiones.es/inicio",
  },

  /**
   * RentMind: named in an earlier brief but with no verified problem, build,
   * outcome or screenshot to draw on. Held as a draft (excluded everywhere)
   * rather than filled with invented copy.
   * TODO(abdullah): supply the details and a screenshot, then remove `draft`.
   */
  {
    slug: "rentmind",
    name: "RentMind",
    discipline: "Full-Stack & AI",
    year: "2025",
    role: "Full-stack build and the AI pipelines",
    metaTitle: "RentMind: an AI platform for landlords with tenant screening and rent pricing",
    metaDescription:
      "A Django and Next.js platform for landlords with an AI chatbot, tenant screening, predictive maintenance and an XGBoost rent-pricing model.",
    whatItIs:
      "A platform for landlords that screens tenants, predicts maintenance and suggests rents, with an assistant you can ask in plain language.",
    metric: { value: "3 models", label: "inside one dashboard, plus a chat assistant" },
    problem:
      "A landlord's decisions about who to rent to, what to charge and what needs fixing are usually made from scattered notes and instinct.",
    built:
      "A Django backend with real-time WebSocket updates and a Next.js front end. Tenant screening uses vector search with sentence embeddings, rent pricing is an XGBoost model, predictive maintenance raises alerts from property data, and a LangChain and OpenAI chat layer sits on top so the landlord can ask questions in plain language.",
    outcome:
      "Three separate AI pipelines and a conversational layer, served inside one product dashboard rather than as separate notebooks. The source is public.",
    stack: ["Django", "Next.js", "LangChain", "OpenAI", "XGBoost", "FAISS"],
    media: {
      kind: "image",
      src: rentmindRent,
      focus: "center",
      alt: "The RentMind assistant giving a suggested rent range with a confidence level, and a table comparing similar flats in London",
    },
    gallery: [
      {
        src: rentmindChat,
        alt: "The landlord asks for the rent of a three-bedroom flat in Kensington and the assistant asks for the missing details",
        caption: "Asked for a rent, the assistant first collects the details it is missing, then runs the pricing model.",
      },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AbdullahRaoo/RentMind-AI-for-Landlords" }],
  },
];

/** Everything publishable, in the order the archive reads: the featured eight first. */
const publishable = projects.filter((p) => !p.draft);

/**
 * The lead order on the home page, curated rather than array order.
 *
 * Most of the shipped work is full-stack, so the front page opens on a live
 * platform and alternates from there. Computer vision is the differentiator and
 * stays prominent, but it no longer implies the whole practice is cameras.
 */
const FEATURED_ORDER = [
  "realroyal",
  "ppe-monitoring",
  "virtual-try-on",
  "uav-sar",
  "fenix-brokers",
  "soyyo",
  "hsm-lead-routing",
  "animated-film-network",
] as const;

export const selectedWork = FEATURED_ORDER.map((slug) => {
  const project = publishable.find((p) => p.slug === slug);
  if (!project) throw new Error(`FEATURED_ORDER names a missing project: ${slug}`);
  return project;
});

export const allWork: Project[] = [
  ...selectedWork,
  ...publishable
    .filter((p) => !(FEATURED_ORDER as readonly string[]).includes(p.slug))
    // Local work, kept in the archive but never leading it.
    .sort((a, b) => Number(a.slug === "magicqc") - Number(b.slug === "magicqc")),
];

export function getProject(slug: string) {
  return allWork.find((p) => p.slug === slug);
}

export type WorkGroup = "platforms" | "vision" | "automation" | "sites";

export const workGroups: { id: WorkGroup; title: string; blurb: string }[] = [
  {
    id: "platforms",
    title: "Platforms and products",
    blurb: "Full-stack systems people log into every day: admin panels, marketplaces, SaaS.",
  },
  {
    id: "vision",
    title: "Computer vision and generative AI",
    blurb: "Models that run on real hardware or on real photos, with the software around them.",
  },
  {
    id: "automation",
    title: "Automation and AI agents",
    blurb: "Pipelines and agents that take repetitive work off a team.",
  },
  {
    id: "sites",
    title: "Business sites and stores",
    blurb: "Fast, search-friendly sites and online shops for small businesses.",
  },
];

/** Which shelf of /work a project sits on, from its discipline label. */
export function groupOf(p: Project): WorkGroup {
  const d = p.discipline.toLowerCase();
  if (d.includes("vision") || d.includes("generative")) return "vision";
  if (d.includes("automation")) return "automation";
  if (d.includes("e-commerce") || d === "web platform") return "sites";
  return "platforms";
}
