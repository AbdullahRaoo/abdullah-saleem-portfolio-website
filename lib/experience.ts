/**
 * Work history, education and credentials. One source for the home-page
 * timeline, the /resume page and the downloadable CV, so the three can never
 * disagree.
 *
 * Every line here comes from Abdullah's own LinkedIn and Upwork profiles. Nothing
 * is added to make it sound bigger. The studio he founded is described without a
 * brand name on purpose: the site does not use it.
 */

export type Role = {
  title: string;
  org: string;
  place: string;
  /** Display range, e.g. "Dec 2024 to Jul 2026". */
  period: string;
  /** ISO year-month, for structured data and sorting. */
  start: string;
  end?: string;
  /** One sentence for the home-page timeline. */
  summary: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    title: "Founder and Lead AI Engineer",
    org: "Independent software and AI studio",
    place: "Islamabad, Pakistan",
    period: "Jul 2025 to present",
    start: "2025-07",
    summary:
      "Founded a small software and AI studio and lead its technical work: private AI assistants, AI receptionists and web platforms.",
    bullets: [
      "Build private AI assistants (in-house LLMs) that run on a company's own server, so its files stay in the building.",
      "Build AI receptionists that answer calls and WhatsApp, book into the customer's real calendar and hand sensitive cases to a person.",
      "Shipped two live platforms for a creator-economy client, Real (a gifting platform) and Soyyo (a link-in-bio SaaS).",
    ],
  },
  {
    title: "Freelance AI and Full-Stack Developer",
    org: "Fiverr, Level 2 Seller",
    place: "Remote",
    period: "Feb 2023 to present",
    start: "2023-02",
    summary:
      "120+ projects delivered over about four years: production web applications and AI systems, end to end.",
    bullets: [
      "AI and computer vision: chatbots, automation pipelines, and vision and ML features integrated into real client products (detection, image processing, RAG, LLM integrations).",
      "Full-stack development: Next.js, React, Django, Laravel and Node, from front end to API to deployment.",
      "Deployment and infrastructure: Docker and Linux or VPS, shipping and maintaining live production systems.",
    ],
  },
  {
    title: "Computer Vision Engineer (AI Software Engineer)",
    org: "Robionix Technologies",
    place: "Islamabad, Pakistan (hybrid)",
    period: "Dec 2024 to Jul 2026",
    start: "2024-12",
    end: "2026-07",
    summary:
      "Built and deployed an end-to-end industrial vision system on a live production line, from model training to the operator's screen.",
    bullets: [
      "Engineered and deployed an end-to-end industrial computer vision system now running at a client site: YOLO and PyTorch models integrated into a live production line for real-time inspection.",
      "Deployed models across edge hardware (NVIDIA Jetson and Raspberry Pi), using ONNX export and TensorRT optimisation and quantisation to hit frame rate on constrained devices.",
      "Designed the web (Next.js) and desktop control software operators use to run and monitor the AI systems, so the models ship as a usable product, not a notebook.",
      "Containerised the full stack with Docker and tuned the pipeline between the models and the interfaces to cut latency in real-time use.",
    ],
  },
];

export const education = {
  degree: "BS Computer Engineering",
  school: "National University of Technology (NUTECH)",
  place: "Islamabad, Pakistan",
  period: "Nov 2022 to Jun 2026",
  start: "2022-11",
  end: "2026-06",
  note: "Placed second and third in university project competitions.",
};

export const awards = [
  "Third place, IEEE hackathon (DebugMe, an LLM that runs and evaluates coding interviews).",
  "Second and third place in university project competitions at NUTECH.",
];

/** Self-reported on Upwork; listed as given. */
export const certifications = [
  { name: "Certified LLM Security Professional (CLLMSP)", year: "2026" },
  { name: "ChatGPT Prompt Engineering for Developers", year: "2025" },
  { name: "Front-End Development", year: "2023" },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Urdu", level: "Native" },
];

export const skillGroups = [
  {
    label: "Computer vision and edge",
    items: ["Python", "PyTorch", "YOLO", "OpenCV", "ONNX", "TensorRT", "NCNN", "Jetson", "Raspberry Pi", "ROS 2"],
  },
  {
    label: "Full-stack",
    items: ["Next.js", "React", "TypeScript", "Node.js", "Django", "Laravel", "FastAPI", "PostgreSQL", "Supabase", "MongoDB"],
  },
  {
    label: "Automation and AI",
    items: ["n8n", "WhatsApp API", "GoHighLevel", "LLM routing", "RAG", "LangChain", "OpenAI API"],
  },
  {
    label: "Delivery",
    items: ["Docker", "Linux", "Vercel", "Caddy", "GitHub Actions"],
  },
];

/** The projects worth a line on a one-page CV, by slug. */
export const resumeProjects = [
  "magicqc",
  "ppe-monitoring",
  "uav-sar",
  "realroyal",
  "fenix-brokers",
  "hsm-lead-routing",
] as const;
