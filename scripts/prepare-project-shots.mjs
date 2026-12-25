/**
 * Turns the raw screenshots into sized, optimized WebP for the project cards and
 * case-study pages. Sources are the supplied downloads and the sibling studio repo's
 * `public/projects` folder, which also holds the privacy-cleaned versions.
 *
 * Three things here are deliberate rather than incidental:
 *  - People are blurred and usernames are redacted. The PPE frames and the drone
 *    simulation screenshots come from the cleaned copies in the studio repo, not the
 *    raw captures: the raw PPE frames show identifiable colleagues, and the raw
 *    simulation shows another person's home-directory name.
 *  - The first try-on image is cropped to the bare person / garment / result triptych.
 *    The source carries a watermark band that is someone else's mark, which reads
 *    as the wrong name on a personal portfolio. The other three are composed from the
 *    clean per-garment frames instead.
 *  - Everything is capped at 1600px wide. Sources run up to 3.7MB PNGs and the cards render
 *    at ~600px, so shipping them raw would cost the LCP budget for nothing.
 *
 * Run: npm run shots
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";

import sharp from "sharp";

// Path to the studio site's public/projects folder, which holds the privacy-cleaned copies.
// Set it when regenerating; the outputs are committed, so day-to-day builds never need it.
const STUDIO = process.env.STUDIO_PROJECTS;
if (!STUDIO) {
  console.error("Set STUDIO_PROJECTS to the studio site's public/projects folder, then run again.");
  process.exit(1);
}
const OUT = "public/projects";

const W1600 = { width: 1600 };

/** [source, destination, options] */
const JOBS = [
  // ---- PPE Monitoring (faces blurred in the studio copies)
  [`${STUDIO}/ppe-monitoring/site-feed-private.webp`, "ppe-monitoring/site-feed-crop.webp", { crop: { left: 200, top: 112, width: 1130, height: 706 }, width: 1130 }],
  [`${STUDIO}/ppe-monitoring/detection-private.webp`, "ppe-monitoring/detection.webp", W1600],
  [`${STUDIO}/ppe-monitoring/dashboard.webp`, "ppe-monitoring/dashboard.webp", W1600],
  [`${STUDIO}/ppe-monitoring/sites.webp`, "ppe-monitoring/sites.webp", W1600],
  [`${STUDIO}/ppe-monitoring/analytics.webp`, "ppe-monitoring/analytics.webp", W1600],

  // ---- UAV search and rescue (usernames redacted in the studio copies)
  [`${STUDIO}/uav-sar/drone-view-2.webp`, "uav-sar/tracking.webp", W1600],
  [`${STUDIO}/uav-sar/simulation-2.webp`, "uav-sar/simulation.webp", W1600],
  // ground-station.webp and mission-map.webp (UAV) and hsm-lead-routing/whatsapp-chat.webp were cut from
  // one-off screenshots that are no longer on disk. The committed WebP files are the masters;
  // they are intentionally not regenerated here.

  // ---- Virtual try-on, first frame: crop the watermark band and the letterbox.
  [
    `${STUDIO}/ai-virtual-try-on/gallery-1.jpeg`,
    "virtual-try-on/try-on.webp",
    { crop: { left: 0, top: 138, width: 1200, height: 528 }, width: 1200 },
  ],

  // ---- Real (live platform)
  [`${STUDIO}/realroyal/hero-desktop.png`, "realroyal/hero.webp", W1600],
  [`${STUDIO}/realroyal/app-profile.png`, "realroyal/app-profile.webp", W1600],
  [`${STUDIO}/realroyal/app-checkout.png`, "realroyal/app-checkout.webp", W1600],
  [`${STUDIO}/realroyal/app-dashboard.png`, "realroyal/app-dashboard.webp", W1600],
  [`${STUDIO}/realroyal/app-gifts.png`, "realroyal/app-gifts.webp", W1600],
  [`${STUDIO}/realroyal/how-it-works.png`, "realroyal/how-it-works.webp", W1600],
  [`${STUDIO}/realroyal/stores.png`, "realroyal/stores.webp", W1600],

  // ---- Soyyo (live SaaS)
  [`${STUDIO}/soyyo/hero-desktop.png`, "soyyo/hero.webp", W1600],
  [`${STUDIO}/soyyo/dash-layouts.webp`, "soyyo/dash-layouts.webp", W1600],
  [`${STUDIO}/soyyo/gallery.png`, "soyyo/gallery.webp", W1600],
  [`${STUDIO}/soyyo/pricing.png`, "soyyo/pricing.webp", W1600],

  // ---- AI Coach: rendered report outputs with sample values, not client data
  [`${STUDIO}/ai-coach/heat/team.webp`, "ai-coach/heat-team.webp", W1600],
  [`${STUDIO}/ai-coach/passnet.webp`, "ai-coach/passnet.webp", W1600],
  [`${STUDIO}/ai-coach/shotmap.webp`, "ai-coach/shotmap.webp", W1600],

  // ---- MagicQC: second view
];

/** Person | garment | result, side by side on a neutral ground. */
const TRIPTYCHS = [
  ["shirt", "tryon-shirt"],
  ["pants", "tryon-pants"],
  ["linen", "tryon-linen"],
];

async function single([src, rel, opts]) {
  const dest = path.join(OUT, rel);
  await mkdir(path.dirname(dest), { recursive: true });

  let img = sharp(src);
  if (opts.crop) img = img.extract(opts.crop);

  const info = await img
    .resize({ width: opts.width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(dest);

  console.log(`${rel.padEnd(38)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}

async function triptych(prefix, name) {
  const dest = path.join(OUT, "virtual-try-on", `${name}.webp`);
  await mkdir(path.dirname(dest), { recursive: true });

  const parts = await Promise.all(
    ["person", "garment", "result"].map((kind) => sharp(`${STUDIO}/tryon/${prefix}-${kind}.webp`).toBuffer())
  );
  const metas = await Promise.all(parts.map((b) => sharp(b).metadata()));
  const gap = 12;
  const height = Math.max(...metas.map((m) => m.height));
  const width = metas.reduce((sum, m) => sum + m.width, 0) + gap * (parts.length - 1);

  let x = 0;
  const layers = parts.map((input, i) => {
    const layer = { input, left: x, top: 0 };
    x += metas[i].width + gap;
    return layer;
  });

  const info = await sharp({
    create: { width, height, channels: 3, background: "#eeeeee" },
  })
    .composite(layers)
    .webp({ quality: 84 })
    .toFile(dest);

  console.log(`${`virtual-try-on/${name}.webp`.padEnd(38)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}

async function run() {
  for (const job of JOBS) await single(job);
  for (const [prefix, name] of TRIPTYCHS) await triptych(prefix, name);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
