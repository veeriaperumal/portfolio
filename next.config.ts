import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* ── Performance: enable React strict mode for dev warnings ── */
  reactStrictMode: true,

  /* ── Performance: compress with gzip/brotli on Vercel edge ── */
  compress: true,

  /* ── Images: allow remote patterns for any future CDN images ── */
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  /* ── Headers: security & caching ── */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
