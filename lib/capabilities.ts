/**
 * What I work with, and where I used it. Every row names projects on this site,
 * so an engineer can check a skill against real work. If a tool has no project
 * or job behind it, it does not belong here.
 */
export type SkillRow = {
  area: string;
  tools: string[];
  /** `Project.slug`s that used them. */
  projects: string[];
  /** Used in a job with no case study of its own; links to the experience section. */
  job?: string;
};

export const skills: SkillRow[] = [
  {
    area: "Web platforms",
    tools: ["Next.js", "React", "TypeScript", "Laravel", "Django", "PHP"],
    projects: ["realroyal", "fenix-brokers", "magicqc", "rentmind", "soyyo"],
  },
  {
    area: "Databases",
    tools: ["PostgreSQL", "Supabase", "MySQL", "Drizzle"],
    projects: ["realroyal", "fenix-brokers", "magicqc"],
  },
  {
    area: "Computer vision",
    tools: ["PyTorch", "YOLO", "OpenCV", "object tracking"],
    projects: ["magicqc", "ppe-monitoring", "uav-sar"],
  },
  {
    area: "Models on devices",
    tools: ["ONNX", "TensorRT", "NCNN", "Raspberry Pi", "Jetson", "ROS 2"],
    projects: ["uav-sar", "uno-whos-turn"],
    job: "Robionix Technologies",
  },
  {
    area: "Automation and LLMs",
    tools: ["n8n", "WhatsApp API", "GoHighLevel", "LangChain", "RAG"],
    projects: ["hsm-lead-routing", "seo-automation-engine", "private-ai"],
  },
  {
    area: "Deployment",
    tools: ["Docker", "Linux", "GitHub Actions", "Vercel"],
    projects: ["realroyal", "soyyo"],
  },
];
