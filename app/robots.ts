import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";

/* ==============================================================
 * Robots.txt — tells crawlers which paths to index
 * Next.js renders this at /robots.txt
 * ============================================================== */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
