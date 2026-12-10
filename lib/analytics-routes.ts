import { publicSiteOrigin } from "./site-origin.ts";

/** Reviewed public landing pages. Extend only after route review. */
export const reviewedPublicOrigins = new Set([
  publicSiteOrigin,
  "https://kristenaing.com",
]);

export const reviewedPublicPaths = new Set([
  "/",
  "/about",
  "/experience",
  "/field-notes",
  "/work",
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
