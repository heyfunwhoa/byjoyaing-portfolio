import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import record from "../../content/about/page.json" with { type: "json" };
import { educationCaptionLines, readAboutEditorial } from "./editorial.ts";

const read = (file: string) =>
  readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");

test("the About page renders one validated record and keeps interaction in code", () => {
  const page = readAboutEditorial(record);
  assert.equal(page.headline, "Strategist. Leader. Builder.");
  assert.match(page.lead[0], /enterprise cybersecurity sales, team development and GTM strategy/);
  assert.match(page.lead[1], /advertising background at UT Austin/);
  assert.match(page.lead[1], /broader sales and team ownership/);
  assert.equal(
    page.philosophyHeading,
    "People first. Problem-driven. Systems-minded.",
  );
  assert.equal(page.principles.length, 3);
  assert.equal(page.interests.length, 4);
  assert.equal(page.metaDescription, record.metaDescription);
  assert.equal("owner" in page, false);
  assert.equal("publicationStatus" in page, false);
  const source = read("app/about/page.tsx");
  assert.match(source, /aboutPage/);
  assert.match(source, /<CelestialFrame/);
  assert.match(source, /<BrandAvatar variant="leader" portrait={heroBrandAvatarPortrait}/);
  assert.match(source, /<CapabilityOrbit/);
  assert.match(source, /<CareerRail/);
  assert.match(source, /<ToolsMap/);
  assert.doesNotMatch(source, /Curious by nature/);
  assert.doesNotMatch(
    read("lib/public-personal.ts"),
    /I enjoy the process of discovering/,
  );
});

test("education captions preserve credential details and status", () => {
  const page = readAboutEditorial(record);
  assert.deepEqual(
    page.education.map(educationCaptionLines),
    [
      [
        "Bachelor of Science in Advertising.",
        "Business Foundations.",
        "The University of Texas at Austin.",
      ],
      ["MBA, IT Management.", "Western Governors University."],
      ["AWS Certified Cloud Practitioner.", "Foundational."],
      ["AWS Certified AI Practitioner.", "Foundational."],
    ],
  );
  for (const item of page.education) {
    const lines = educationCaptionLines(item);
    assert.equal(lines.join(" "), item);
  }
  assert.deepEqual(educationCaptionLines("One line only"), ["One line only"]);
  assert.deepEqual(educationCaptionLines("B.S. Advertising. The University of Texas at Austin."), [
    "B.S. Advertising.",
    "The University of Texas at Austin.",
  ]);
});

test("malformed About content and missing required fields fail closed", () => {
  const clone = () => structuredClone(record);
  assert.throws(() => readAboutEditorial(null));
  assert.throws(() => readAboutEditorial([]));
  for (const change of [
    { id: "home" },
    { headline: "  " },
    { href: "/work" },
    { roles: [] },
    { classification: "private" },
    { publicationStatus: "approved" },
    { contentVersion: 0 },
    { reviewDue: "2026-02-30" },
    { lastReviewed: "yesterday" },
    { lead: [] },
    { education: [""] },
    { values: ["Curiosity", "Growth"] },
    { principles: record.principles.slice(0, 2) },
  ])
    assert.throws(() => readAboutEditorial({ ...clone(), ...change }));

  const { headline, ...missingHeadline } = clone();
  assert.equal(headline, record.headline);
  assert.throws(() => readAboutEditorial(missingHeadline));

  const duplicate = clone();
  duplicate.interests[1].id = duplicate.interests[0].id;
  assert.throws(() => readAboutEditorial(duplicate));

  const badInterest = clone();
  badInterest.interests[0].id = "Electronic music";
  assert.throws(() => readAboutEditorial(badInterest));

  const linkedInterest = clone();
  (linkedInterest.interests[0] as { href?: string }).href = "/side-quests";
  assert.throws(() => readAboutEditorial(linkedInterest));

  const blankPrinciple = clone();
  blankPrinciple.principles[0].body = "";
  assert.throws(() => readAboutEditorial(blankPrinciple));
});

test("the atlas shows only the owner's fourteen visited countries, each matched to a map shape", async () => {
  const { visitedPlaces } = await import("../atlas.ts");
  const { worldCountries } = await import("../atlas-world.ts");
  const names = new Set(worldCountries.map((c) => c.name));
  assert.deepEqual(
    visitedPlaces.map((p) => p.label).sort(),
    ["Belgium", "Canada", "Cuba", "Denmark", "England", "France", "Germany", "Japan", "Mexico", "Norway", "Philippines", "Sweden", "Switzerland", "The Netherlands"],
  );
  const { europeCountries } = await import("../atlas-europe.ts");
  const europe = new Set(europeCountries.map((c) => c.name));
  for (const place of visitedPlaces) {
    assert.ok(names.has(place.mapName), place.mapName);
    if (place.region === "Europe") assert.ok(europe.has(place.mapName), `Europe close-up: ${place.mapName}`);
    // Notes are the owner's words only; none are published until supplied.
    assert.equal(place.story, undefined, place.label);
  }
  const atlasModule = await import("../atlas.ts");
  assert.deepEqual(Object.keys(atlasModule).sort(), ["atlasRegions", "visitedPlaces"]);
});

test("atlas base maps are generated from the committed geometry and match the theme tokens", async () => {
  const { readFileSync } = await import("node:fs");
  const css = readFileSync(new URL("../../app/globals.css", import.meta.url), "utf8");
  const token = (block: string, name: string) => block.match(new RegExp(`--${name}: (#[0-9a-f]{6});`))![1];
  const light = css.slice(0, css.indexOf("html.dark {"));
  const dark = css.slice(css.indexOf("html.dark {"));
  const { worldCountries } = await import("../atlas-world.ts");
  const { europeCountries } = await import("../atlas-europe.ts");
  for (const [map, count] of [["world", worldCountries.length], ["europe", europeCountries.length]] as const) {
    for (const [theme, block] of [["light", light], ["dark", dark]] as const) {
      const svg = readFileSync(new URL(`../../public/atlas/${map}-${theme}.svg`, import.meta.url), "utf8");
      assert.equal(svg.match(/<path /g)?.length, count, `${map}-${theme} path count`);
      assert.match(svg, new RegExp(`fill="${token(block, "surface-mist")}" stroke="${token(block, "border")}"`), `${map}-${theme} colours`);
    }
  }
});
