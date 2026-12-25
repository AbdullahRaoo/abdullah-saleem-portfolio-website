import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 64 is the hero portrait (a phone-sized slot); 75 is everything else.
    qualities: [64, 75],
  },
  // One address for search engines. Without this the bare domain serves a second copy of every page.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "abdullahsaleem.dev" }],
        destination: "https://www.abdullahsaleem.dev/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
