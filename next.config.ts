import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 64 is the hero portrait (a phone-sized slot); 75 is everything else.
    qualities: [64, 75],
  },
  // One address for search engines: www goes to the bare domain. Google's
  // verification file is left alone so the www property stays verified.
  async redirects() {
    return [
      {
        source: "/:path((?!googlea11d9f03798b57a0\\.html).*)",
        has: [{ type: "host", value: "www.abdullahsaleem.dev" }],
        destination: "https://abdullahsaleem.dev/:path",
        permanent: true,
      },
      // The old Vercel address served a full copy of the site. Preview
      // deployments use other hosts, so they are not affected.
      {
        source: "/:path*",
        has: [{ type: "host", value: "abdullah-saleem-portfolio-website.vercel.app" }],
        destination: "https://abdullahsaleem.dev/:path*",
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
