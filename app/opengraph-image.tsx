import { ogCard, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpengraphImage() {
  return ogCard({
    kicker: "Full-Stack Developer / Computer Vision Engineer",
    title: "I build web platforms and",
    accent: "computer vision systems.",
  });
}
