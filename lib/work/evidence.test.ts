import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { kindBySlug } from "../portfolio-kind.ts";
import { roles } from "../portfolio.ts";
import { evidencePanels, leadershipLevels, unpublishedAreas } from "./evidence.ts";
import { storyHighlights } from "./short-stories.ts";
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
  assert.doesNotMatch(blob, /\$|%|quota attainment|president'?s club|largest|shortened|direct reports? (to|of) me|managed a team|head of sales/i);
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
  const page = read("components/editorial/selected-work.tsx");
  assert.match(page, /Go deeper in Field Notes/);
  assert.match(read("app/experience/page.tsx"), /<LeadershipLevels \/>/);
  assert.doesNotMatch(page, /EnterpriseStakeholderMap/);
});

test("leadership levels distinguish past contributions, exercises and future responsibilities", () => {
  // The per-employer list moved out: Experience shows it once, in the timeline.
  assert.deepEqual(leadershipLevels.map((level) => level.id), ["method", "next"]);
  const method = leadershipLevels.find((level) => level.id === "method");
  assert.ok(method?.items.every((item) => item.href?.startsWith("/field-notes/")));
  const next = leadershipLevels.find((level) => level.id === "next");
  assert.match(next?.label ?? "", /Operating approach/);
  assert.ok(next?.items.every((item) => !item.href));
  assert.match(next?.label ?? "", /Proposed/);
  assert.deepEqual(next?.items.map((item) => item.text.split(":")[0]), ["Commercial strategy", "Revenue execution", "People", "Operating discipline", "Cross-functional alignment"]);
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
  assert.match(read("components/editorial/selected-work.tsx"), /"anonymized-deal"/);
  assert.match(read("lib/work/short-stories.ts"), /anonymizedDeal\.outcome/);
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
  assert.equal(domainsAndBuyers[0].years, "2024-");
  assert.ok(industriesSold.length >= 1);
  assert.match(read("components/experience-timeline.tsx"), /market\.buyers/);
});


test("Home and Experience share one outcome and stable anchor per professional story", () => {
  assert.deepEqual(Object.keys(storyHighlights), [...workNarrativeIds]);
  assert.deepEqual(Object.values(storyHighlights).map((story) => story.id), ["enterprise-sales", "people-leadership", "gtm-strategy"]);
  assert.match(storyHighlights["enterprise-selling"].outcome, /won and expanded/);
  assert.match(storyHighlights["team-enablement"].outcome, /SDR I coached was promoted to AE/);
  assert.match(storyHighlights["competitive-evidence"].outcome, /adopted by teams/);
  for (const source of ["app/page.tsx", "components/work-explorer.tsx", "components/editorial/selected-work.tsx"]) assert.match(read(source), /storyHighlights/);
  assert.doesNotMatch(JSON.stringify(storyHighlights), /\$|%|managed a team|direct reports/i);
});
