import { publicSiteOrigin } from "./site-origin.ts";

/** Reviewed production origins; PostHog retains its existing landing-page-only scope. */
export const reviewedPublicOrigins = new Set([
  publicSiteOrigin,
  "https://kristenaing.com",
]);

export const reviewedPublicPaths = new Set([
  "/",
  "/about",
  "/experience",
  "/field-notes",
  "/contact",
  "/side-quests",
  "/builder-academy",
]);

export function isReviewedPublicPage(url: URL) {
  return (
    reviewedPublicOrigins.has(url.origin) &&
    reviewedPublicPaths.has(url.pathname)
  );
}

/**
 * Vercel-only reviewed published pages (KRU-436). Exact paths, never prefixes.
 * A coverage test requires an explicit decision whenever the public sitemap changes.
 * Noindex, unlisted, connection, admin and API routes are intentionally excluded.
 */
export const reviewedVercelPublicPaths = new Set([
  ...reviewedPublicPaths,
  "/about/workshop",
  "/about/atlas",
  "/projects",
  "/capabilities",
  "/capabilities/revenue-strategy",
  "/capabilities/gtm-engineering",
  "/capabilities/revenue-operations",
  "/capabilities/ai-product",
  "/capabilities/sales-enablement",
  "/field-notes/discovery-notebook",
  "/field-notes/playbooks",
  "/field-notes/sales-coaching",
  "/field-notes/enterprise-deal",
  "/field-notes/multithreading",
  "/field-notes/build-the-motion",
  "/field-notes/close-to-handoff",
  "/field-notes/ai-in-the-sales-cycle",
  "/field-notes/developer-workstations",
  "/field-notes/rotation-audit",
  "/builder-academy/systems",
  "/builder-academy/identity-journey",
  "/builder-academy/credential-risk",
  "/work/detector-coverage-atlas",
  "/work/competitive-intelligence-engine",
  "/work/a-keys-day",
]);

export function isReviewedVercelPublicPage(url: URL) {
  return reviewedPublicOrigins.has(url.origin) && reviewedVercelPublicPaths.has(url.pathname);
}
