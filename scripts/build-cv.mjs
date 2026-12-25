/**
 * Prints /resume to public/abdullah-saleem-cv.pdf with a headless Chromium browser, so the
 * downloadable CV is generated from the same data and markup as the page and cannot disagree
 * with it. Needs the site running (production build recommended: the dev indicator is hidden
 * in print, but a production server is closer to what visitors get).
 *
 *   npm run build && npm start        # in one terminal
 *   npm run cv                        # in another
 *
 * Set CV_URL to point somewhere else, CHROME_PATH to use a specific browser.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const url = process.env.CV_URL ?? "http://localhost:3000/resume";
const out = path.resolve("public/abdullah-saleem-cv.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

// A throwaway profile: if the same browser is already open, a headless launch with the default
// profile hands off to that window and exits without printing anything.
const profile = mkdtempSync(path.join(tmpdir(), "cv-print-"));

execFileSync(
  browser,
  [
    "--headless=new",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=10000",
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "inherit" }
);

console.log(`wrote ${out}  ${(statSync(out).size / 1024).toFixed(0)}KB  from ${url}`);
