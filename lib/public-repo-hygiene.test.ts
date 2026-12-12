import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { enforcedCsp, reportOnlyCsp, siteSecurityHeaders } from "./security-headers.ts";

const root = path.resolve(import.meta.dirname, "..");
const skip = new Set(["node_modules", ".next", ".git", "test-results", "playwright-report", "storybook-static"]);
const textFile = /\.(md|mdx|ts|tsx|js|mjs|json|txt|yml|yaml)$/;

function* files(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) yield* files(full);
    else if (textFile.test(name) && name !== "package-lock.json") yield full;
  }
}

test("public files carry no private workspace links or personal contact details", () => {
  // Patterns are assembled so this file does not match itself.
  const banned = [
    ["app.notion", "com/p/"].join("."),
    ["linear.app", "krusty/"].join("/"),
    ["281", "703", "1337"].join("-"),
    ["kristen.aing", "gmail.com"].join("@"),
  ];
  const hits: string[] = [];
  for (const file of files(root)) {
    const text = readFileSync(file, "utf8");
    for (const pattern of banned) if (text.includes(pattern)) hits.push(`${path.relative(root, file)}: ${pattern}`);
  }
  assert.deepEqual(hits, []);
});

test("site headers block framing everywhere and keep the full CSP report-only", () => {
  const prod = siteSecurityHeaders(false);
  const value = (key: string) => prod.find((h) => h.key === key)?.value;
  assert.equal(value("X-Frame-Options"), "DENY");
  assert.equal(value("Content-Security-Policy"), enforcedCsp);
  for (const directive of ["frame-ancestors 'none'", "base-uri 'self'", "object-src 'none'", "form-action 'self'"])
    assert.ok(enforcedCsp.includes(directive), directive);
  assert.doesNotMatch(enforcedCsp, /script-src|default-src/, "script policy stays report-only until previews are clean");
  assert.equal(value("Content-Security-Policy-Report-Only"), reportOnlyCsp);
  assert.ok(reportOnlyCsp.startsWith("default-src 'self'"));
  assert.equal(siteSecurityHeaders(true).some((h) => h.key === "Content-Security-Policy-Report-Only"), false);
  const config = readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.match(config, /siteSecurityHeaders\(process\.env\.NODE_ENV === "development"\)/);
});

test("the repository states its license and the site links to it", () => {
  const license = readFileSync(path.join(root, "LICENSE"), "utf8");
  assert.match(license, /^Copyright \(c\) 2026 Kristen Aing\. All rights reserved\./);
  assert.match(license, /Natural Earth/);
  const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
  assert.equal(pkg.license, "UNLICENSED");
  assert.match(readFileSync(path.join(root, "app/layout.tsx"), "utf8"), /© 2026 Kristen Aing\. All rights reserved\./);
});
