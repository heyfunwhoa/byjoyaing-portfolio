import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fieldNoteTrail, workCaseTrail } from "./collection-trail.ts";

test("Work and Side Quest trails follow kind, not the /work/ URL", () => {
  assert.deepEqual(workCaseTrail("competitive-intelligence-engine", "Competitive Field Briefs"), [
    { href: "/", label: "Home" },
    { href: "/experience", label: "Experience" },
    { label: "Competitive Field Briefs" },
  ]);
  assert.deepEqual(workCaseTrail("detector-coverage-atlas", "secret scanning atlas"), [
    { href: "/", label: "Home" },
    { href: "/side-quests", label: "Projects" },
    { label: "secret scanning atlas" },
  ]);
  assert.deepEqual(workCaseTrail("storytelling-guide", "Two Ways to Tell the Work"), [
    { href: "/", label: "Home" },
    { label: "Two Ways to Tell the Work" },
  ]);
});

test("Field Notes trails stay on that collection", () => {
  assert.deepEqual(fieldNoteTrail("Strategic Enterprise Deal Anatomy"), [
    { href: "/", label: "Home" },
    { href: "/field-notes", label: "Field Notes" },
    { label: "Strategic Enterprise Deal Anatomy" },
  ]);
});

test("source guard: case templates and Field Notes guides mount the breadcrumb", () => {
  const files: Record<string, string> = {
    "app/work/[slug]/page.tsx": "WorkCaseBreadcrumb",
    "components/atlas-case.tsx": "WorkCaseBreadcrumb",
    "components/competitive-intelligence-case.tsx": "WorkCaseBreadcrumb",
    "components/account-intelligence-case.tsx": "WorkCaseBreadcrumb",
    "components/customer-feedback-case.tsx": "WorkCaseBreadcrumb",
    "components/field-asset-case.tsx": "WorkCaseBreadcrumb",
    "components/editorial/editorial-article.tsx": "FieldNoteBreadcrumb",
    "app/field-notes/multithreading/page.tsx": "FieldNoteBreadcrumb",
    "app/field-notes/enterprise-deal/page.tsx": "FieldNoteBreadcrumb",
    "app/field-notes/build-the-motion/page.tsx": "FieldNoteBreadcrumb",
    "app/field-notes/close-to-handoff/page.tsx": "FieldNoteBreadcrumb",
    "app/field-notes/ai-in-the-sales-cycle/page.tsx": "FieldNoteBreadcrumb",
    "app/field-notes/developer-workstations/page.tsx": "FieldNoteBreadcrumb",
  };
  for (const [file, token] of Object.entries(files)) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.match(source, new RegExp(token), file);
    assert.doesNotMatch(source, /@\/components\/ui\//, file);
  }
  const crumb = readFileSync(new URL("../components/breadcrumb-trail.tsx", import.meta.url), "utf8");
  assert.match(crumb, /aria-label="Breadcrumb"/);
  assert.match(crumb, /aria-current="page"/);
  assert.doesNotMatch(crumb, /@\/components\/ui\//);
});

test("homepage does not retell the Work field practice; Field Notes does not fake a catalog", () => {
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(home, /competitive-evidence|A field practice|featured-title/);
  assert.match(home, /EditorialBento/);
  assert.match(home, /Independent research &amp; resources/);
  const notes = readFileSync(new URL("../app/field-notes/page.tsx", import.meta.url), "utf8");
  assert.match(notes, /id: "featured"/);
  assert.match(notes, /Playbook Library/);
  assert.doesNotMatch(notes, /Browse the collections/);
  assert.doesNotMatch(notes, /publicStories/);
  assert.doesNotMatch(notes, /href="\/field-notes\/strategic-account/);
});
