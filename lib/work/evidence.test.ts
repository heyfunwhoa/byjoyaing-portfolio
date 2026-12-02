import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { kindBySlug } from "../portfolio-kind.ts";
import { roles } from "../portfolio.ts";
import { evidencePanels, leadershipLevels, unpublishedAreas } from "./evidence.ts";
import { workNarrativeIds } from "./narratives.ts";

const companies = new Set(roles.map((role) => role.company));
const read = (file: string) => readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");
const items = Object.values(evidencePanels).flatMap((panel) => panel.items);
const sideQuestSlugs = Object.entries(kindBySlug)
  .filter(([, kind]) => kind === "side-quest")
  .map(([slug]) => slug);

test("each Work story has one evidence panel and every line cites an employer in the career record", () => {
  assert.deepEqual(Object.keys(evidencePanels).sort(), [...workNarrativeIds].sort());
  assert.ok(evidencePanels["enterprise-selling"].items.length >= 8);
  const ids = new Set<string>();
  for (const item of items) {
    assert.ok(!ids.has(item.id), `duplicate item ${item.id}`);
    ids.add(item.id);
    assert.ok(item.record.length > 0, `${item.title} has no evidence; omit it instead`);
    for (const line of item.record) {
      assert.ok(companies.has(line.company), `${line.company} is not in roles`);
      assert.ok(line.text.trim().length > 10);
    }
  }
});

test("areas without verified evidence are not published, and no figures or management claims are invented", () => {
  const titles = items.map((item) => item.title.toLowerCase());
  for (const missing of unpublishedAreas)
    assert.ok(!titles.some((title) => title.includes(missing.toLowerCase())), missing);
  for (const id of ["security-review", "procurement-negotiation", "customer-handoff", "ai-assisted-selling"])
    assert.ok(items.some((item) => item.id === id), id);
  const blob = JSON.stringify({ items, leadershipLevels });
  // The only dollar figures are the owner-approved Truffle deal range (2026-12-01).
  assert.doesNotMatch(blob.replace(/\$50K to \$600K ARR \(about \$125K on average\)/g, ""), /\$|%|quota attainment|president'?s club|largest|shortened|direct reports? (to|of) me|managed a team|head of sales/i);
});

test("method links stay internal and Work links never point at a Side Quest", () => {
  for (const item of items) {
    if (!item.method) continue;
    assert.ok(item.method.href.startsWith("/"));
    if (item.method.category === "Field Notes") assert.ok(item.method.href.startsWith("/field-notes"));
    if (item.method.category === "Work") {
      assert.ok(item.method.href.startsWith("/work/"));
      assert.ok(!sideQuestSlugs.some((slug) => item.method?.href === `/work/${slug}`));
    }
  }
  const page = read("app/work/page.tsx");
  assert.match(page, /<EvidencePanel panel=\{evidencePanels\[story\.id\]\} \/>/);
  assert.match(page, /<LeadershipLevels \/>/);
  assert.doesNotMatch(page, /EnterpriseStakeholderMap/);
});

test("leadership levels keep past, influence, method and future separate", () => {
  assert.deepEqual(leadershipLevels.map((level) => level.id), ["held", "influence", "method", "next"]);
  const held = leadershipLevels[0];
  assert.match(held.note ?? "", /No direct reports or ownership of a team forecast/);
  assert.match(held.note ?? "", /Hiring input is not the same as owning hiring decisions/);
  for (const item of held.items) {
    const company = item.text.split(",")[0];
    assert.ok(companies.has(company) || companies.has(item.text.split(":")[0]), item.text);
  }
  const method = leadershipLevels.find((level) => level.id === "method");
  assert.ok(method?.items.every((item) => item.href?.startsWith("/field-notes/")));
  const next = leadershipLevels.find((level) => level.id === "next");
  assert.match(next?.label ?? "", /not past titles/);
  assert.ok(next?.items.every((item) => !item.href));
});

test("the sales-motion note adapts to three company stages and stays illustrative", () => {
  const source = read("lib/field-notes/sales-motion.ts");
  for (const stage of ["Founder-led sales", "Early repeatability", "Scaling established demand"]) assert.match(source, new RegExp(stage));
  const page = read("app/field-notes/build-the-motion/page.tsx");
  assert.match(page, /id="your-stage"/);
  assert.match(page, /status="illustrative"/);
  assert.match(page, /not a record of past roles/);
});

test("the anonymized deal publishes only owner-supplied fields, with no name or amount", async () => {
  const { anonymizedDeal } = await import("./anonymized-deal.ts");
  assert.deepEqual(Object.keys(anonymizedDeal), ["company", "industry", "buyingGroup", "cycle", "outcome", "privacy"]);
  assert.ok(companies.has(anonymizedDeal.company));
  assert.doesNotMatch(JSON.stringify(anonymizedDeal), /\$|%|\b(Inc|LLC|Corp)\b/);
  assert.match(read("app/work/page.tsx"), /id="anonymized-deal"/);
});

test("the late-stage guide is labeled methodology and makes no deal claims", async () => {
  const { lateStageSteps, repeatableStandards } = await import("../field-notes/late-stage.ts");
  assert.deepEqual(lateStageSteps.map((s) => s.id), ["close-plan", "security-review", "procurement-legal", "negotiation", "handoff"]);
  const blob = JSON.stringify({ lateStageSteps, repeatableStandards });
  assert.doesNotMatch(blob, /\$|%|Truffle|Rapid7|Darktrace|Forcepoint|customer name|we closed|I closed/i);
  const page = read("app/field-notes/close-to-handoff/page.tsx");
  assert.match(page, /Methodology/);
  assert.match(page, /not a record of specific deals/);
});

test("the AI guide is labeled methodology, keeps a person in the loop and makes no deal claims", async () => {
  const { aiWorkflows, aiTeamStandards } = await import("../field-notes/ai-workflows.ts");
  assert.deepEqual(aiWorkflows.map((w) => w.id), ["account-research", "signal-prioritization", "notes-follow-ups", "competitive-research", "enablement-drafts"]);
  for (const w of aiWorkflows) assert.ok(w.iCheck.length > 20 && w.neverIn.length > 10, w.id);
  assert.doesNotMatch(JSON.stringify({ aiWorkflows, aiTeamStandards }), /\$|%|Rapid7|Darktrace|Forcepoint|we closed|I closed/i);
  const page = read("app/field-notes/ai-in-the-sales-cycle/page.tsx");
  assert.match(page, /Methodology/);
  assert.match(page, /not a record of specific deals/);
});

test("domains and buyers cover the four security roles and match the career record", async () => {
  const { domainsAndBuyers, industriesSold } = await import("./domains.ts");
  assert.deepEqual(domainsAndBuyers.map((row) => row.company), ["Truffle Security", "Darktrace", "Rapid7", "Forcepoint"]);
  for (const row of domainsAndBuyers) {
    const role = roles.find((r) => r.company === row.company);
    assert.ok(role, row.company);
    assert.equal(row.years, role.years);
  }
  assert.ok(industriesSold.length >= 1);
  assert.match(read("app/experience/page.tsx"), /Domains and buyers/);
});
