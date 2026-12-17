import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { primaryNav } from "./site-nav.ts";

function source(path: string) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

test("primary navigation is four items and Academy is shown as coming soon, not linked", () => {
  // Home is the name link in the header. Work and Projects are held back from the header for the staged release.
  assert.deepEqual(
    primaryNav.map((link) => link.label),
    ["About", "Experience", "Field Notes", "Contact"],
  );
  const sideQuests = source("app/side-quests/page.tsx");
  assert.doesNotMatch(sideQuests, /href="\/builder-academy"/);
  assert.doesNotMatch(sideQuests, /href="\/projects#directory"/);
  assert.match(sideQuests, /<ComingSoonTag \/>/);
  assert.match(sideQuests, /Account Signals/);
  assert.match(sideQuests, /<SampleDataNote/);
  assert.doesNotMatch(source("app/layout.tsx"), /"\/builder-academy"/);
  assert.doesNotMatch(sideQuests, /Other explorations/);
  const academy = source("components/ai-academy/academy.tsx");
  assert.match(academy, /<LearningPathPicker/);
  assert.match(academy, /href:\s*"\/side-quests"/);
});

test("project pages lead with the problem, the contribution, and one example", () => {
  const lead = source("components/project-story-lead.tsx");
  const problem = lead.indexOf("The problem");
  const contribution = lead.indexOf("My contribution");
  const example = lead.indexOf("One example");
  assert.ok(problem > 0 && problem < contribution && contribution < example);
  for (const file of ["app/work/[slug]/page.tsx", "components/field-asset-case.tsx"]) {
    const page = source(file);
    const leadUse = page.indexOf("<ProjectStoryLead");
    const details = page.indexOf('<DisclosureSection');
    const status = page.indexOf('id="where-it-stands"');
    assert.ok(leadUse > 0 && leadUse < details && details < status, file);
    assert.equal(page.match(/\{(?:project\.)?sales\.maturityDetail\}/g)?.length, 1, `${file}: one recorded stage`);
    assert.doesNotMatch(page, /label: "Current status"/, `${file}: no duplicate status destination`);
  }
  assert.equal(source("components/field-asset-case.tsx").match(/project\.sales\.myRole/g)?.length, 1);
});

test("collection openers state their jobs", () => {
  assert.match(source("components/editorial-bento.tsx"), /How I sell and coach/);
  assert.match(source("components/editorial-bento.tsx"), /What I’m learning in the field/);
  assert.match(source("components/editorial-bento.tsx"), /What I build on my own/);
  assert.match(source("app/experience/page.tsx"), /<SelectedWork \/>/);
  assert.match(source("app/experience/page.tsx"), /industriesSold\.join/);
  assert.match(source("app/projects/page.tsx"), /Selected projects/);
  assert.match(source("app/field-notes/page.tsx"), /A working notebook on how I sell, coach, and make sense of security markets/);
  assert.match(source("app/contact/page.tsx"), /talk about the work/);
});
