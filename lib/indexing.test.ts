import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { indexableStaticPaths, noindexPaths } from "./indexing.ts";

const root = path.resolve(import.meta.dirname, "..");

const noindexSource: Record<string, string> = {
  "/about/workshop/automotive": "app/about/workshop/automotive/page.tsx",
  "/builder-academy/journeys/follow-one-click": "app/builder-academy/journeys/layout.tsx",
  "/builder-academy/programming": "app/builder-academy/programming/page.tsx",
  "/builder-academy/playground": "app/builder-academy/playground/layout.tsx",
  "/builder-academy/playground/skill-builder": "app/builder-academy/playground/layout.tsx",
  "/builder-academy/playground/research-pipeline": "app/builder-academy/playground/layout.tsx",
  "/builder-academy/version-control": "app/builder-academy/version-control/page.tsx",
  "/builder-academy/journeys/prompting": "app/builder-academy/journeys/layout.tsx",
  "/builder-academy/journeys/source-verification": "app/builder-academy/journeys/layout.tsx",
  "/builder-academy/devops/build-rate-limits": "app/builder-academy/devops/layout.tsx",
  "/builder-academy/dependencies/lockfiles": "app/builder-academy/dependencies/layout.tsx",
  "/work/storytelling-guide": "app/work/storytelling-guide/page.tsx",
  "/prototype": "app/prototype/page.tsx",
  "/private-work": "app/private-work/page.tsx",
  "/field-notes/work-stories": "app/field-notes/work-stories/page.tsx",
  "/account-signal": "app/account-signal/page.tsx",
  "/design-lab": "app/design-lab/page.tsx",
};

test("the sitemap list and the noindex list do not overlap", () => {
  const indexed = new Set<string>(indexableStaticPaths);
  for (const pathName of noindexPaths) {
    assert.equal(indexed.has(pathName), false, pathName);
  }
  assert.equal(indexed.has("/builder-academy/programming"), false);
  assert.equal(indexed.has("/experience"), true);
  assert.equal(indexed.has("/"), true);
  const sitemap = readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
  assert.match(sitemap, /indexableStaticPaths/);
  assert.match(sitemap, /projects\.filter/);
  assert.equal(sitemap.includes("programming"), false);
  assert.equal(sitemap.includes("storytelling-guide"), false);
});

test("every noindex route sets robotsNoindex in its page or a parent layout", () => {
  assert.deepEqual(Object.keys(noindexSource).sort(), [...noindexPaths].sort());
  for (const [route, file] of Object.entries(noindexSource)) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.match(source, /robotsNoindex/, route);
  }
});

test("selected public security lessons override the excluded parent and enter the sitemap", () => {
  for (const route of ["/builder-academy/identity-journey", "/builder-academy/credential-risk"]) {
    assert.ok(new Set<string>(indexableStaticPaths).has(route), route);
    const source = readFileSync(path.join(root, `app${route}/page.tsx`), "utf8");
    assert.match(source, /robots: \{ index: true, follow: true \}/, route);
  }
  assert.ok(new Set<string>(indexableStaticPaths).has("/builder-academy/systems"));
  assert.ok(noindexPaths.includes("/private-work"));
});
