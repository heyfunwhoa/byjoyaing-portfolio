import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { brandMarks, iconVocabulary, keylineIcons } from "./icon-vocabulary.ts";

const root = new URL("../", import.meta.url);
const guide = readFileSync(new URL("docs/brand/brand-guidelines.md", root), "utf8");
const section = guide.slice(guide.indexOf("### Icon vocabulary"), guide.indexOf("Before adding an icon"));

test("every icon named in the brand guide's table is in the Design Lab data", () => {
  const named = [...section.matchAll(/`([A-Z][A-Za-z0-9]+)`/g)].map((match) => match[1]);
  assert.ok(named.length >= 18, "the guide table should list the vocabulary");
  const known = new Set(iconVocabulary.map((entry) => entry.icon));
  for (const name of named) assert.ok(known.has(name), `${name} is in the guide but not in lib/icon-vocabulary.ts`);
});

test("one icon per meaning and one meaning per icon", () => {
  const icons = iconVocabulary.map((entry) => entry.icon);
  const meanings = iconVocabulary.map((entry) => entry.meaning);
  assert.equal(new Set(icons).size, icons.length);
  assert.equal(new Set(meanings).size, meanings.length);
});

test("every Lucide name exists in the installed lucide-react", async () => {
  const lucide = (await import("lucide-react")) as Record<string, unknown>;
  for (const entry of iconVocabulary.filter((item) => item.source === "lucide"))
    assert.ok(lucide[entry.icon], `lucide-react has no ${entry.icon}`);
});

test("every mark has a light and dark file with the bronze dot and 1.8 stroke", () => {
  for (const mark of brandMarks) {
    for (const suffix of ["", "-dark"]) {
      const file = new URL(`public/brand/logos/${mark.file}${suffix}.svg`, root);
      assert.ok(existsSync(file), `${mark.file}${suffix}.svg is missing`);
      const svg = readFileSync(file, "utf8");
      assert.match(svg, /stroke-width="1\.8"/);
      assert.match(svg, /<circle cx="19\.4" cy="4\.6" r="1\.75"/);
    }
  }
});

test("Keyline icons use the 1.8 stroke", () => {
  const files: Record<string, string> = {
    ArrowLeft: "arrow-left", ArrowRight: "arrow-right", ArrowUpRight: "arrow-up-right",
    Bell: "bell", Mail: "mail", Menu: "menu", X: "x",
  };
  for (const name of keylineIcons) {
    const source = readFileSync(new URL(`components/icons/${files[name]}.tsx`, root), "utf8");
    assert.match(source, /strokeWidth=\{1\.8\}/, `${name} should default to a 1.8 stroke`);
  }
});

test("each atlas mark uses its own accent, and Secret Scanning Atlas has no bronze", () => {
  const read = (name: string) => readFileSync(new URL(`public/brand/logos/${name}.svg`, root), "utf8").toUpperCase();
  assert.match(read("stack-atlas-mark"), /#1A3A48/);
  assert.match(read("partner-atlas-mark"), /#6B2D5C/);
  const ssa = read("secret-scanning-atlas-mark");
  assert.match(ssa, /#384593/);
  assert.doesNotMatch(ssa, /#1A3A48|#2F7D5B|#8A6040/);
  assert.doesNotMatch(read("secret-scanning-atlas-mark-dark"), /#D9A67A|#D6B99D/);
});
