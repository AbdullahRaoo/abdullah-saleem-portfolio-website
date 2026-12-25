import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const INK = "#080E11";
const LINE = "#1E2528";
const TEXT = "#E6F5FB";
const MUTED = "#8FA3AB";
const SIGNAL = "#E77E4C";

async function portrait() {
  const buf = await readFile(path.join(process.cwd(), "assets", "og-portrait.png"));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

/**
 * The share card, one template for every page so a link to any of them looks like
 * it belongs to the same person: the title on the left, the portrait cropped by the
 * bottom edge on the right. Built with inline styles because Satori (next/og) does
 * not read the app's CSS.
 *
 * `accent` is a closing phrase set in the one warm signal colour, as on the site.
 */
export async function ogCard({
  kicker,
  title,
  accent,
  sub,
}: {
  kicker: string;
  title: string;
  accent?: string;
  sub?: string;
}) {
  const photo = await portrait();
  const length = title.length + (accent?.length ?? 0);
  const fontSize = length > 95 ? 42 : length > 70 ? 50 : length > 45 ? 58 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: INK,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 760,
            padding: "60px 0 52px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: MUTED,
            }}
          >
            {kicker}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                fontSize,
                lineHeight: 1.1,
                color: TEXT,
                letterSpacing: -1.5,
              }}
            >
              <span style={{ marginRight: 16 }}>{title}</span>
              {accent ? <span style={{ color: SIGNAL }}>{accent}</span> : null}
            </div>
            {sub ? (
              <div style={{ display: "flex", fontSize: 26, lineHeight: 1.35, color: MUTED, marginTop: 26, maxWidth: 640 }}>
                {sub}
              </div>
            ) : null}
            <div style={{ display: "flex", alignItems: "center", marginTop: 40 }}>
              <div style={{ display: "flex", width: 12, height: 12, borderRadius: 6, background: LINE }} />
              <div style={{ display: "flex", width: 100, height: 1, background: LINE }} />
              <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, background: SIGNAL }} />
              <div style={{ display: "flex", width: 100, height: 1, background: LINE }} />
              <div style={{ display: "flex", width: 12, height: 12, borderRadius: 6, background: LINE }} />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              borderTop: `1px solid ${LINE}`,
              paddingTop: 22,
              width: 600,
            }}
          >
            <span style={{ display: "flex", color: TEXT, fontSize: 26 }}>Abdullah Saleem</span>
            <span style={{ display: "flex", color: MUTED, fontSize: 20, marginTop: 6 }}>
              {site.location.city}, {site.location.country} · abdullahsaleem.dev
            </span>
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt=""
          width={520}
          height={520}
          style={{ position: "absolute", right: 0, bottom: 0 }}
        />
      </div>
    ),
    ogSize
  );
}
