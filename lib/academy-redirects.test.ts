import assert from "node:assert/strict";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import nextConfig from "../next.config.ts";

const appDir = new URL("../app/", import.meta.url).pathname;

/** Every page route under a folder, as a URL path. */
function pageRoutes(dir: string, base: string): string[] {
  const routes: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      routes.push(...pageRoutes(full, `${base}/${name}`));
    } else if (name === "page.tsx") {
      routes.push(base);
    }
  }
  return routes;
}

/** Apply the config's redirects the way Next matches :path* sources. */
function resolve(
  redirects: { source: string; destination: string }[],
  path: string,
) {
  for (const { source, destination } of redirects) {
    if (source === path) return destination;
    if (source.endsWith("/:path*")) {
      const prefix = source.slice(0, -"/:path*".length);
      if (path.startsWith(`${prefix}/`)) {
        return destination.replace(":path*", path.slice(prefix.length + 1));
      }
    }
  }
  return null;
}

test("every old /ai-academy address redirects permanently to a real Builder Academy page", async () => {
  const redirects = await nextConfig.redirects!();
  for (const rule of redirects) {
    if (rule.source.startsWith("/ai-academy") || rule.source === "/builder-guide") {
      assert.equal(rule.permanent, true, rule.source);
    }
  }
  const current = pageRoutes(join(appDir, "builder-academy"), "/builder-academy");
  assert.ok(current.includes("/builder-academy"));
  for (const route of current) {
    const old = route.replace(/^\/builder-academy/, "/ai-academy");
    if (route.startsWith("/builder-academy/credential-risk") || route.startsWith("/builder-academy/identity-journey")) {
      continue; // These two were always under /builder-academy.
    }
    assert.equal(resolve(redirects, old), route, old);
  }
});

test("the old folder and the retired Builder Guide page are gone", async () => {
  assert.equal(existsSync(join(appDir, "ai-academy")), false);
  assert.equal(existsSync(join(appDir, "builder-guide")), false);
  const redirects = await nextConfig.redirects!();
  assert.equal(resolve(redirects, "/builder-guide"), "/");
});
