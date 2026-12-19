#!/usr/bin/env node
// Brand color check, shared across kristenaing.com and the atlases (same file in each repo).
// 1. Stock Tailwind palette classes (stone, sky, violet, amber, ...) may not appear in new places:
//    brand surfaces and status use kit tokens. Existing uses are recorded per file in
//    brand-colors.baseline.json and may only go down. After removing some, run with
//    --update-baseline to lower the recorded counts.
// 2. The dark-mode page, card and border shades must match the family's dark shade ladder
//    (docs/brand/brand-guidelines.md in heyfunwhoa/byjoyaing-portfolio, "Dark mode shade ladder"),
//    and the light page, card, border and ink must match the shared light base.
// No dependencies. Run: node scripts/check-brand-colors.mjs [--update-baseline]
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const configPath = join(root, "brand-colors.config.json");
const config = existsSync(configPath)
  ? JSON.parse(readFileSync(configPath, "utf8"))
  : { scan: ["app", "components", "lib"], css: "app/globals.css", darkSelector: ".dark" };
const baselinePath = join(root, "brand-colors.baseline.json");

// The family dark shade ladder (December 18, 2026).
const LADDER = { background: "#1b202b", card: "#292f3c", border: "#424855" };
// The shared light base (brand guide, "Shared base").
const LIGHT = { background: "#f3efe6", card: "#fbf8f2", border: "#cfc3b3", foreground: "#232936" };

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const STOCK = new RegExp(
  `(?<![\\w-])(?:[a-z-]+:)*(?:bg|text|border|ring|fill|stroke|from|via|to|decoration|outline|divide|shadow|accent|caret|placeholder)(?:-[xytrbl])?-(?:${PALETTE})-(?:50|[1-9]00|950)(?![\\w-])`,
  "g",
);

function files(dir) {
  const out = [];
  const abs = join(root, dir);
  if (!existsSync(abs)) return out;
  for (const name of readdirSync(abs)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const path = join(abs, name);
    if (statSync(path).isDirectory()) out.push(...files(relative(root, path)));
    else if (/\.(tsx|ts|jsx|js|mjs|css|mdx)$/.test(name) && !/\.test\./.test(name)) out.push(path);
  }
  return out;
}

const counts = {};
for (const dir of config.scan) {
  for (const path of files(dir)) {
    const n = (readFileSync(path, "utf8").match(STOCK) || []).length;
    if (n > 0) counts[relative(root, path).split("\\").join("/")] = n;
  }
}

const problems = [];

if (process.argv.includes("--update-baseline")) {
  const old = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, "utf8")) : null;
  if (old) {
    for (const [file, n] of Object.entries(counts)) {
      if (n > (old[file] ?? 0)) problems.push(`${file}: ${n} stock colors, baseline ${old[file] ?? 0}. The baseline can only go down.`);
    }
  }
  if (problems.length === 0) {
    const sorted = Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(baselinePath, `${JSON.stringify(sorted, null, 2)}\n`);
    console.log(`brand colors: baseline written (${Object.values(counts).reduce((a, b) => a + b, 0)} uses in ${Object.keys(counts).length} files)`);
  }
} else {
  const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, "utf8")) : {};
  for (const [file, n] of Object.entries(counts)) {
    const allowed = baseline[file] ?? 0;
    if (n > allowed) {
      problems.push(
        `${file}: ${n} stock Tailwind color classes (allowed ${allowed}). Use the brand kit's tokens instead (bg-card, text-muted-foreground, the accent, verified/signal/danger).`,
      );
    }
  }
}

// Dark ladder check.
function oklchToHex(L, C, h) {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `#${rgb
    .map((x) => {
      const v = Math.max(0, Math.min(1, x));
      const e = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
      return Math.round(e * 255).toString(16).padStart(2, "0");
    })
    .join("")}`;
}
function toHex(value) {
  const v = value.trim().toLowerCase();
  const m = v.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)/);
  if (m) return oklchToHex(Number(m[1]) / (m[2] ? 100 : 1), Number(m[3]), Number(m[4]));
  const hex = v.match(/^#([0-9a-f]{6})\b/);
  return hex ? `#${hex[1]}` : null;
}
function close(a, b) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return pa.every((x, i) => Math.abs(x - pb[i]) <= 2);
}

const cssPath = join(root, config.css);
if (existsSync(cssPath)) {
  const css = readFileSync(cssPath, "utf8");
  const start = css.indexOf(`${config.darkSelector} {`);
  if (start === -1) {
    problems.push(`${config.css}: no "${config.darkSelector} {" block found for the dark ladder check.`);
  } else {
    const block = css.slice(start, css.indexOf("}", start));
    for (const [token, expected] of Object.entries(LADDER)) {
      const m = block.match(new RegExp(`--${token}:\\s*([^;]+);`));
      const hex = m && toHex(m[1]);
      if (!hex) problems.push(`${config.css}: dark --${token} not found or not a hex/oklch color.`);
      else if (!close(hex, expected)) problems.push(`${config.css}: dark --${token} is ${hex}, the brand ladder says ${expected}.`);
    }
  }
}

if (existsSync(cssPath)) {
  const css = readFileSync(cssPath, "utf8");
  // The first ":root {" block that sets --background holds the light values.
  let block = null;
  for (let i = css.indexOf(":root {"); i !== -1; i = css.indexOf(":root {", i + 1)) {
    const b = css.slice(i, css.indexOf("}", i));
    if (/--background:/.test(b)) { block = b; break; }
  }
  if (!block) problems.push(`${config.css}: no ":root {" block with --background found for the light base check.`);
  else for (const [token, expected] of Object.entries(LIGHT)) {
    const m = block.match(new RegExp(`--${token}:\\s*([^;]+);`));
    const hex = m && toHex(m[1]);
    if (!hex) problems.push(`${config.css}: light --${token} not found or not a hex/oklch color.`);
    else if (!close(hex, expected)) problems.push(`${config.css}: light --${token} is ${hex}, the shared base says ${expected}.`);
  }
}

if (problems.length) {
  console.error(`brand colors: ${problems.length} problem(s)\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
if (!process.argv.includes("--update-baseline")) {
  console.log(`brand colors: ok (${Object.values(counts).reduce((a, b) => a + b, 0)} existing stock uses, none new; light base and dark ladder match)`);
}
