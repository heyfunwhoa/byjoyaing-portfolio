import { crawlerRules } from "@/lib/crawler-policy";
import { publicSiteOrigin } from "@/lib/site-origin";
import type { MetadataRoute } from "next";

/** Crawler policy lives in lib/crawler-policy.ts (KRU-404). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: crawlerRules(),
    sitemap: `${publicSiteOrigin}/sitemap.xml`,
  };
}
