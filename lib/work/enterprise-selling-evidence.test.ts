import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { kindBySlug } from "../portfolio-kind.ts";
import { roles } from "../portfolio.ts";
import { enterpriseSellingStages, unpublishedStages } from "./enterprise-selling-evidence.ts";

const companies = new Set(roles.map((role) => role.company));
const read = (file: string) => readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");

test("every enterprise selling stage cites an employer in the career record", () => {
  assert.ok(enterpriseSellingStages.length >= 8);
  const ids = new Set<string>();
  for (const stage of enterpriseSellingStages) {
    assert.ok(!ids.has(stage.id), `duplicate stage ${stage.id}`);
    ids.add(stage.id);
    assert.ok(stage.record.length > 0, `${stage.stage} has no evidence; omit it instead`);
    for (const line of stage.record) {
      assert.ok(companies.has(line.company), `${line.company} is not in roles`);
      assert.ok(line.text.trim().length > 10);
    }
  }
});

test("stages without verified evidence are not published, and no figures are invented", () => {
  const names = enterpriseSellingStages.map((stage) => stage.stage.toLowerCase());
  for (const missing of unpublishedStages)
    assert.ok(!names.some((name) => name.includes(missing.toLowerCase().split(" ")[0])), missing);
  const blob = JSON.stringify(enterpriseSellingStages);
  assert.doesNotMatch(blob, /\$|%|\b\d{2,}\b|quota attainment|president'?s club|largest/i);
});

test("method links stay internal and keep Field Notes separate from Side Quests", () => {
  const sideQuestSlugs = Object.entries(kindBySlug)
    .filter(([, kind]) => kind === "side-quest")
    .map(([slug]) => slug);
  for (const stage of enterpriseSellingStages) {
    if (!stage.method) continue;
    assert.ok(stage.method.href.startsWith("/"));
    if (stage.method.category === "Field Notes") assert.ok(stage.method.href.startsWith("/field-notes"));
    if (stage.method.category === "Work") {
      assert.ok(stage.method.href.startsWith("/work/"));
      assert.ok(!sideQuestSlugs.some((slug) => stage.method?.href === `/work/${slug}`), "Work links cannot point at a Side Quest");
    }
  }
  assert.match(read("app/work/page.tsx"), /<EnterpriseSellingEvidence \/>/);
  assert.doesNotMatch(read("app/work/page.tsx"), /EnterpriseStakeholderMap/);
});
