import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import record from "../../content/home/page.json" with { type: "json" };
import { readHomeEditorial } from "./editorial.ts";

const read = (file: string) =>
  readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");

test("the homepage renders one validated cover and keeps the bento in code", () => {
  const page = readHomeEditorial(record);
  assert.equal(page.headline, "Revenue & GTM Leader.");
  assert.equal(page.headlineAccent, "Hands-on Operator.");
  assert.equal(page.philosophy, "People first. Problem-driven. Systems-minded.");
  assert.equal(page.eyebrow, "Enterprise Cybersecurity Sales & GTM Leadership");
  assert.match(page.body, /10\+ years/);
  assert.match(page.body, /enterprise cybersecurity/);
  assert.doesNotMatch(page.body, /Head of Sales|Founding AE/);
  assert.match(page.body, /I'm Kristen Aing/);
  assert.equal(page.caption, "Curious by nature. Builder by instinct.");
  assert.equal(page.metaDescription, record.metaDescription);
  assert.equal("owner" in page, false);
  assert.equal("publicationStatus" in page, false);

  const source = read("app/page.tsx");
  assert.match(source, /homePage/);
  assert.match(source, /<CelestialFrame/);
  assert.match(source, /<BrandAvatar/);
  assert.match(source, /<EditorialBento/);
  assert.match(source, /storyHighlights/);
  assert.match(source, /Professional evidence/);
  assert.match(source, /<AtlasResources/);
  assert.match(source, /href="\/about"/);
  assert.match(source, /href="\/experience"/);
  assert.doesNotMatch(source, /I sell into complex enterprise security decisions/);
  assert.doesNotMatch(source, /Curious by nature/);

  const image = read("app/opengraph-image.tsx");
  assert.match(image, /homePage\.eyebrow/);
  assert.match(image, /homePage\.headline/);
  assert.doesNotMatch(image, /Enterprise Cybersecurity Sales & GTM Leadership/);
});

test("malformed Home content and missing required fields fail closed", () => {
  const clone = () => structuredClone(record);
  assert.throws(() => readHomeEditorial(null));
  assert.throws(() => readHomeEditorial([]));
  for (const change of [
    { id: "about" },
    { headline: "  " },
    { headlineAccent: "" },
    { href: "/work" },
    { roles: [] },
    { sideQuest: "detector-coverage-atlas" },
    { classification: "private" },
    { publicationStatus: "approved" },
    { contentVersion: 0 },
    { reviewDue: "2026-02-30" },
    { lastReviewed: "yesterday" },
    { body: " " },
  ])
    assert.throws(() => readHomeEditorial({ ...clone(), ...change }));

  const { philosophy, ...missingPhilosophy } = clone();
  assert.equal(philosophy, record.philosophy);
  assert.throws(() => readHomeEditorial(missingPhilosophy));
});

test("dark editorial cards hover to navy, not the old green, in both themes", () => {
  for (const file of ["components/editorial-bento.tsx", "components/editorial-project-card.tsx"]) {
    const src = readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /303A32/i, file);
    assert.match(src, /bg-surface-dark [^"]*text-surface-dark-ink [^"]*hover:bg-surface-dark-hover/, file);
  }
});

test("homepage puts professional evidence before supporting work, in reading order", () => {
  const source = read("app/page.tsx");
  const order = [
    'id="home-title"',
    'id="professional-evidence-title"',
    "<EditorialBento",
    'id="build-title"',
    'id="close-title"',
  ].map((marker) => source.indexOf(marker));
  assert.ok(order.every((index) => index > -1), "every homepage section is present");
  assert.deepEqual([...order].sort((a, b) => a - b), order);
  assert.doesNotMatch(source, /Open to Strategic Enterprise AE|Let’s talk about the role|your next hire|contactHref\("role"\)/i);
  assert.match(source, /href="\/contact"/);
  assert.doesNotMatch(read("public/llms.txt"), /Open to Strategic Enterprise AE/i);
  const resources = read("components/atlas-resources.tsx");
  // Staged release: the atlases are named and offer a walkthrough request, not a link to the live sites.
  assert.match(resources, /name: "stack atlas"/);
  assert.match(resources, /name: "secret scanning atlas"/);
  assert.match(resources, /contactHref\(`walkthrough-\$\{resource\.id\}`\)/);
  assert.doesNotMatch(resources, /kristenaing\.com"/);
  // The only link is the walkthrough request; no link to the live atlas sites yet.
  assert.doesNotMatch(resources, /href="https?:/);
  const atlas = JSON.parse(read("content/work/studies/detector-coverage-atlas.json"));
  assert.doesNotMatch(atlas.summary, /TruffleHog|Truffle Security/i);
  // Claims the evidence audit marks as unconfirmed stay off Home.
  assert.doesNotMatch(source, /shortened|ramp time|largest|managed a team|direct reports to me/i);
  // No dollar figures on Home (owner decision, 2026-12-03).
  assert.equal(source.match(/\$\d[\dK]*/g), null);
});
