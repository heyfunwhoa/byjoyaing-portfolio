/**
 * Static routes a crawler may index. Capability views and /work/[slug]
 * case studies are added in app/sitemap.ts from their registries.
 * Selected public security lessons explicitly override the noindex parent layout.
 * /builder-academy and /builder-academy/systems stay because they are published essays.
 * Other practice labs, prototypes and private-work remain excluded. See docs/seo/search-console-p0.md for the route review.
 * Search directives do not provide authentication or authorization.
 */
export const indexableStaticPaths = [
  "/",
  "/about",
  "/about/workshop",
  "/about/atlas",
  "/experience",
  "/side-quests",
  "/builder-academy",
  "/projects",
  "/capabilities",
  "/field-notes",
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
  "/field-notes/discovery-to-evaluation",
  "/builder-academy/systems",
  "/builder-academy/identity-journey",
  "/builder-academy/credential-risk",
  "/contact",
] as const;

export const noindexPaths = [
  "/about/workshop/automotive",
  "/builder-academy/journeys/follow-one-click",
  "/builder-academy/programming",
  "/builder-academy/playground",
  "/builder-academy/playground/skill-builder",
  "/builder-academy/playground/research-pipeline",
  "/builder-academy/version-control",
  "/builder-academy/journeys/prompting",
  "/builder-academy/journeys/source-verification",
  "/builder-academy/devops/build-rate-limits",
  "/builder-academy/dependencies/lockfiles",
  "/work/storytelling-guide",
  "/prototype",
  "/private-work",
  "/field-notes/work-stories",
  "/account-signal",
  "/design-lab",
] as const;

export const robotsNoindex = { index: false, follow: false } as const;
