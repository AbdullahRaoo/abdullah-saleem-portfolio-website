/**
 * Articles. Each one is adapted from something Abdullah already wrote and published
 * about his own work (a LinkedIn post), expanded into a page that can be found by
 * search and linked to. No new claims are added: every fact here is one he has
 * already stated about the project.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  /** Search-result and social description. */
  description: string;
  /** The date it went up on this site. */
  published: string;
  /** Slug of the project this is about. */
  project: string;
  tags: string[];
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: "one-frame-should-never-raise-the-alarm",
    title: "One frame should never raise the alarm",
    description:
      "What a hard-hat detector does in the second it is wrong, and why a safety camera should follow the same person over several frames before it alerts.",
    published: "2026-12-24",
    project: "ppe-monitoring",
    tags: ["Computer vision", "Safety", "Object detection"],
    blocks: [
      {
        type: "p",
        text: "Here are two pictures from an old test of a camera system I built to check hard hats on a site. One of them is wrong.",
      },
      {
        type: "p",
        text: "In the first, a man holds his hard hat in his hand. The system says \"No Hardhat\". That is correct, and it is the difficult case: there is a helmet in the picture, just not on his head.",
      },
      {
        type: "p",
        text: "In the second, a man in a light T-shirt has his helmet beside his head, not on it. The system says \"Hardhat\". That is wrong.",
      },
      {
        type: "p",
        text: "I keep that second picture.",
      },
      { type: "h2", text: "Accuracy is only half the question" },
      {
        type: "p",
        text: "When you build cameras for safety, \"how accurate is it?\" is only half the question. The other half is \"what does it do in the second when it is wrong?\"",
      },
      {
        type: "p",
        text: "A wrong answer costs something in both directions. A false alarm teaches a safety team to stop looking at the screen. A missed violation teaches them the system cannot be trusted. Either way the product has failed, whatever its accuracy figure says.",
      },
      { type: "h2", text: "Why one picture should never decide" },
      {
        type: "p",
        text: "A single frame is a bad witness. A worker turns, a pillar hides half a helmet, motion blurs a face, a hand goes up near the head. These are moments. A real violation, someone who is simply not wearing a hard hat, does not go away after one frame.",
      },
      {
        type: "p",
        text: "So the rule I build to is: look at the same person over several frames, then raise the alarm.",
      },
      { type: "h2", text: "Follow the person, then decide" },
      {
        type: "p",
        text: "In practice that means the system has to know it is looking at the same person from one frame to the next, so it tracks each worker rather than treating every frame as a fresh start. The alert is then a decision about a person over time. One bad frame gets outvoted by the frames around it, and a real violation stays visible long enough to be caught.",
      },
      {
        type: "p",
        text: "It also changes what the product looks like. The PPE monitoring system classifies per worker, Hardhat or No-Hardhat, and keeps a timestamped violation log, so a safety lead can see what was flagged and when, and overrule it.",
      },
      { type: "h2", text: "The case that actually matters" },
      {
        type: "p",
        text: "The missing helmet is the easy case. The helmet in the hand, or beside the head, is the hard one, because the evidence for \"a helmet is here\" is right there in the picture. A system has to reason about where the helmet is relative to the head, and then be built so that when it still gets it wrong, one picture is not enough to ruin anyone's day.",
      },
      {
        type: "p",
        text: "If you run cameras on a site: what do they get wrong most often?",
      },
    ],
  },
  {
    slug: "pixel-to-gps-drone-search",
    title: "From a pixel to a GPS position: how a search-and-rescue drone knows where a person is",
    description:
      "How SkyResQ finds people from the air on a Raspberry Pi with no cloud and no GPU, turns each detection into a real latitude and longitude, and flies a ROS 2 state machine you can audit.",
    published: "2026-12-24",
    project: "uav-sar",
    tags: ["Drones", "ROS 2", "Edge AI", "Computer vision"],
    blocks: [
      {
        type: "p",
        text: "SkyResQ is an autonomous search-and-rescue drone that finds people and can deliver aid on its own, with a human always in command.",
      },
      {
        type: "p",
        text: "In a disaster, the first hours decide who makes it. Ground teams are slow over flooded or hazardous terrain, and flying a drone by hand ties up a skilled operator per aircraft. SkyResQ turns that operator into a supervisor: the aircraft flies the search itself, recognises a survivor, works out where they actually are on the ground, and can drop a payload (water, a comms beacon, a medical kit), then returns home.",
      },
      { type: "h2", text: "Perception on the aircraft, not in the cloud" },
      {
        type: "p",
        text: "Detection runs on a Raspberry Pi in the air. No cloud, no GPU. It uses an ARM-optimised (NCNN and NEON) YOLO model, kept real-time with frame-skipping and a small input size. If the connection drops, it keeps working, which matters because the places you need a rescue drone are the places with poor coverage.",
      },
      { type: "h2", text: "Pixel to GPS" },
      {
        type: "p",
        text: "\"There is a person in the frame\" is not useful to a rescue team. Where they are is. So the system does not stop at a bounding box. It back-projects the detection through the calibrated camera, rotates it by the gimbal and drone attitude, and intersects it with the ground plane to get a real latitude and longitude.",
      },
      { type: "h2", text: "An autonomy state machine you can audit" },
      {
        type: "p",
        text: "The flight logic is a ROS 2 state machine with a short list of states that a person can read and reason about:",
      },
      {
        type: "ol",
        items: [
          "Search the area.",
          "Confirm the detection before acting on it.",
          "Approach, but never directly over the person.",
          "Controlled descent.",
          "Drop the payload.",
          "Return to launch.",
        ],
      },
      {
        type: "p",
        text: "Detections are confidence-gated, and every state has a timeout, so the machine cannot hang waiting for something that is never going to happen.",
      },
      { type: "h2", text: "Test the real firmware, in simulation" },
      {
        type: "p",
        text: "The full stack is tested in simulation (ArduCopter SITL and Gazebo) running the exact code and firmware that flies the real drone. The detector runs on rendered imagery and the geolocation is validated end to end before any hardware risk. After that it flew on the real drone, where it detected and followed a person.",
      },
      { type: "h2", text: "Safety as layers" },
      {
        type: "ul",
        items: [
          "The RC pilot can override autonomy instantly.",
          "A one-action kill switch.",
          "Geofencing.",
          "Autopilot-level failsafes that are independent of the companion computer.",
        ],
      },
      {
        type: "p",
        text: "This project is the through-line of my degree: computer vision that has to run in the real world, on real hardware, with real consequences.",
      },
    ],
  },
  {
    slug: "garment-measurement-factory-floor",
    title: "Measuring garments with a camera: from 1.2 minutes to 10 seconds a piece",
    description:
      "How a computer vision system measures garments in centimetres in seconds, and what taking it from a demo to a live factory floor taught me about lighting, interfaces and speed.",
    published: "2026-12-24",
    project: "magicqc",
    tags: ["Computer vision", "Manufacturing", "Quality control"],
    blocks: [
      {
        type: "p",
        text: "In 2025 an AI-based garment measurement system I built went live on a real factory floor. This is what it replaced, how it works, and what I learned getting it there.",
      },
      {
        type: "p",
        text: "Before it, sizing quality control meant an inspector with a measuring tape checking every point by hand. That is slow and tiring, and two people often get slightly different numbers.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ol",
        items: [
          "The operator lays the garment flat on the station.",
          "An overhead camera captures it and a computer vision model finds the key points.",
          "Measurements such as chest width, sleeve length and body length show up on screen in centimetres, in seconds.",
          "The results go straight into the QC dashboard and are checked against the size spec.",
        ],
      },
      {
        type: "p",
        text: "No tape and no manual entry, and the measurements come out the same every time.",
      },
      { type: "h2", text: "What I learned taking it from a demo to the production floor" },
      {
        type: "ul",
        items: [
          "Factory lighting, wrinkled fabric and dark colours are much harder than a clean dataset.",
          "Operators need a simple interface more than they need a clever model.",
          "The real test is speed: it has to keep up with the line.",
        ],
      },
      { type: "h2", text: "The result" },
      {
        type: "p",
        text: "It cut measurement time per piece from 1.2 minutes to 10 seconds. The system measures to 0.2 cm, and the numbers go into a quality database, so a manager can see where defects cluster instead of guessing.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

/** Rough reading time, for the byline. Never under one minute. */
export function readingMinutes(article: Article): number {
  const words = article.blocks
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
