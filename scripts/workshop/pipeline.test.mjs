import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config.ts";
import { readNotionPage } from "./notion.mjs";
import { approveDraft, digest, prepareDraft } from "./pipeline.mjs";

function fixture() {
  const source = {
    id: "synthetic-private-id",
    revision: "synthetic-first-version",
    blocks: [
      {
        id: "private-block",
        text: "A synthetic observation. Private detail stays in the notebook.",
      },
    ],
  };
  const brief = {
    packageId: "workshop-fixture",
    version: 1,
    owner: "Sample Editor",
    claims: [
      {
        id: "note-observation",
        kind: "resource",
        statement: "The sample note tracks an observation.",
        blockId: "private-block",
        excerpt: "A synthetic observation.",
        verification: {
          status: "verified",
          verifiedAt: "2026-01-02",
          verifiedBy: "Sample Reviewer",
          supports: "The test note contains that observation.",
          limitations: "Synthetic example.",
          confidence: "high",
          reviewTrigger: "Source changes",
        },
        reference: {
          title: "Sample guide",
          publisher: "Sample Publisher",
          url: "https://example.com/guide?utm_source=fixture",
          locator: "Introduction",
          rights: "link-only",
          use: "consulted",
        },
      },
    ],
    copy: [
      {
        id: "recordkeeping-tip",
        text: "Keep the observation with your notes.  Check the source.",
        claimIds: ["note-observation"],
      },
    ],
    variants: ["garage-story", "tip", "resource"].map((format) => ({
      slug: `sample-${format}`,
      title: `Sample ${format}`,
      summary: "Example summary",
      format,
      systems: ["suspension"],
      copyIds: ["recordkeeping-tip"],
      claimIds:
        format === "tip" ? [] : ["note-observation", "note-observation"],
      privateMetadata: "Never exported",
    })),
  };
  const approval = {
    decision: "approved",
    reviewer: "Sample Reviewer",
    reviewedAt: "2026-01-03",
    reviewDue: "2026-07-03",
    privacyReviewed: true,
    provenanceReviewed: true,
    rightsReviewed: true,
  };
  return { source, brief, approval };
}

test("three variants share one claim and duplicate prose in the same format collapses", () => {
  const { source, brief, approval } = fixture();
  brief.variants.push({ ...brief.variants[0], slug: "duplicate" });
  const draft = prepareDraft(source, brief);
  assert.equal(draft.records.length, 3);
  assert.deepEqual(draft.duplicates, ["duplicate"]);
  assert.equal(
    draft.records[0].paragraphs[0],
    "Keep the observation with your notes. Check the source.",
  );
  const bundle = approveDraft(draft, { ...approval, digest: digest(draft) });
  assert.equal(bundle.claims[0].reference.url, "https://example.com/guide");
  assert.deepEqual(
    bundle.records.map((record) => record.claimIds),
    Array(3).fill(["note-observation"]),
  );
  assert.doesNotMatch(
    JSON.stringify(bundle),
    /private-block|private-id|sourceFingerprint|excerpt|Never exported/,
  );
});

test("approval invalidates on edits and blocks disputed or detached claims", () => {
  const { source, brief, approval } = fixture();
  const original = digest(prepareDraft(source, brief));
  assert.throws(
    () =>
      approveDraft(prepareDraft({ ...source, revision: "changed" }, brief), {
        ...approval,
        digest: original,
      }),
    /exact draft/,
  );
  brief.claims[0].verification.status = "disputed";
  const draft = prepareDraft(source, brief);
  assert.throws(
    () => approveDraft(draft, { ...approval, digest: digest(draft) }),
    /verification/,
  );
  brief.claims[0].excerpt = "Absent excerpt.";
  assert.throws(() => prepareDraft(source, brief), /matching private source/);
});

test("public fields reject obvious sensitive data and unapproved photos", () => {
  const { source, brief } = fixture();
  for (const candidate of [
    "VIN: 1HGCM82633A004352",
    "private@example.com",
    "https://app.notion.com/p/private",
    "plate: ABC1234",
  ]) {
    brief.variants[0].summary = candidate.replace("plate:", "license plate:");
    assert.throws(() => prepareDraft(source, brief), /sensitive pattern/);
  }
  brief.variants[0].summary = "Generic notes.";
  brief.claims[0].reference.url = "https://example.com/guide?token=private";
  assert.throws(() => prepareDraft(source, brief), /without query/);
  brief.claims[0].reference.url = "https://example.com/guide";
  brief.variants[0].assets = [
    { path: "/images/workshop/sample.png", rights: "unknown" },
  ];
  assert.throws(() => prepareDraft(source, brief), /approved public path/);
});

test("Notion retrieval uses read-only requests, follows pagination and nested blocks", async () => {
  const pageId = "f".repeat(32);
  const seen = [];
  const fetcher = async (url, init) => {
    assert.equal(new URL(url).origin, "https://api.notion.com");
    assert.equal(init.method, "GET");
    assert.equal(init.redirect, "error");
    seen.push(url);
    const block = (id, has_children) => ({
      id,
      has_children,
      type: "paragraph",
      paragraph: { rich_text: [{ plain_text: id }] },
    });
    let data = { results: [block("second", false)], has_more: false };
    if (url.includes("pages/"))
      data = {
        id: "synthetic",
        last_edited_time: "revision",
        properties: {
          Status: { id: "status", type: "checkbox", checkbox: true },
        },
      };
    if (url.includes(`blocks/${pageId}/`) && !url.includes("start_cursor"))
      data = {
        results: [block("nested", true)],
        has_more: true,
        next_cursor: "cursor",
      };
    if (url.includes("blocks/nested/"))
      data = { results: [block("child", false)], has_more: false };
    return Response.json(data);
  };
  const result = await readNotionPage(pageId, "synthetic-token", fetcher);
  assert.equal(seen.length, 4);
  assert.deepEqual(
    result.blocks.map(({ text }) => text),
    ["nested", "child", "second"],
  );
  assert.equal(result.properties.Status.checkbox, true);
});

test("CLI exports immutable artifacts readable by the existing Keystatic reader", async () => {
  const dir = mkdtempSync(path.join(tmpdir(), "workshop-fixture-"));
  const { source, brief, approval } = fixture();
  const file = (name) => path.join(dir, name);
  const write = (name, value) =>
    writeFileSync(file(name), JSON.stringify(value));
  const run = (...args) =>
    execFileSync(process.execPath, ["scripts/workshop/cli.mjs", ...args], {
      encoding: "utf8",
    });
  try {
    write("source.json", source);
    write("brief.json", brief);
    run("draft", file("source.json"), file("brief.json"), file("draft.json"));
    const draft = JSON.parse(readFileSync(file("draft.json"), "utf8"));
    write("approval.json", { ...approval, digest: draft.reviewDigest });
    const args = [
      "export",
      file("source.json"),
      file("brief.json"),
      file("approval.json"),
      dir,
    ];
    run(...args);
    assert.equal(
      spawnSync(process.execPath, ["scripts/workshop/cli.mjs", ...args]).status,
      1,
    );

    const version = file("workshop-fixture-v1");
    const copy = (from, to) => {
      const target = path.join(dir, to);
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, readFileSync(path.join(version, from)));
    };
    copy(
      "keystatic/workshop-articles/sample-tip.json",
      "content/workshop/articles/sample-tip.json",
    );
    copy(
      "keystatic/workshop-evidence/workshop-fixture.json",
      "content/workshop/evidence/workshop-fixture.json",
    );
    const reader = createReader(dir, config);
    assert.equal(
      (await reader.collections.workshopArticles.read("sample-tip")).format,
      "tip",
    );
    const evidence =
      await reader.collections.workshopEvidence.read("workshop-fixture");
    assert.equal(
      evidence.claims[0].reference.value.url,
      "https://example.com/guide",
    );
    assert.match(
      readFileSync(path.join(version, "markdown/sample-tip.md"), "utf8"),
      /https:\/\/example.com\/guide/,
    );
    assert.equal(
      JSON.parse(readFileSync(path.join(version, "manifest.json"), "utf8"))
        .files.length,
      8,
    );
    assert.equal(
      spawnSync(process.execPath, [
        "scripts/workshop/cli.mjs",
        "draft",
        file("source.json"),
        file("brief.json"),
        "scripts/workshop/refused.json",
      ]).status,
      1,
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
