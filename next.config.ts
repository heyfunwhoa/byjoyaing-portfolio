import type { NextConfig } from "next";
import { siteSecurityHeaders } from "./lib/security-headers.ts";

const nextConfig: NextConfig = {
  // The dev server treats its advertised host as localhost. Browsers and
  // Playwright that open 127.0.0.1 are otherwise blocked from dev assets.
  allowedDevOrigins: ["127.0.0.1"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: siteSecurityHeaders(process.env.NODE_ENV === "development"),
      },
      {
        source: "/connect/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'none'; connect-src 'self'",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/approach", destination: "/about", permanent: true },
      // Work merged into Experience (Dec 2026). #enterprise-sales, #people-leadership
      // and #gtm-strategy anchors carry over; /work/[slug] case studies are unchanged.
      { source: "/work", destination: "/experience", permanent: true },
      // Builder Academy moved from /ai-academy (Nov 2026). Keep old links working.
      { source: "/ai-academy", destination: "/builder-academy", permanent: true },
      {
        source: "/ai-academy/:path*",
        destination: "/builder-academy/:path*",
        permanent: true,
      },
      // Retired orphan page; Home does the same job.
      { source: "/builder-guide", destination: "/", permanent: true },
      // The employer-specific card became a neutral work card (Dec 2026).
      // Printed QR codes for the old address keep working.
      { source: "/connect/truffle", destination: "/connect/work", permanent: true },
      { source: "/connect/truffle/qr.png", destination: "/connect/work/qr.png", permanent: true },
    ];
  },
};

export default nextConfig;
