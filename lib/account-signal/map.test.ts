import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { pipelineOutcomes, pipelineSteps } from "./map.ts";

test("every map step points at a real file and function, and every link resolves", () => {
  const ids = new Set(pipelineSteps.map((step) => step.id));
  const outcomes = new Set(Object.keys(pipelineOutcomes));
  for (const step of pipelineSteps) {
    const source = readFileSync(new URL(`../../${step.file}`, import.meta.url), "utf8");
    assert.match(source, new RegExp(`export (async )?(function|class|type|interface|const) ${step.fn}\\b`), `${step.file} ${step.fn}`);
    assert.ok(step.next.length > 0, step.id);
    for (const link of step.next) assert.ok(ids.has(link.to) || outcomes.has(link.to), `${step.id} -> ${link.to}`);
  }
});

test("the map follows the order the pipeline runs in", () => {
  const pipeline = readFileSync(new URL("./pipeline.ts", import.meta.url), "utf8");
  const order = ["canonicalSourceUrl(", "rejectUnsafeSnapshot(", "contentHash(", "store.get(", "buildBrief(", "store.add("];
  const positions = order.map((call) => pipeline.indexOf(call));
  assert.ok(positions.every((p) => p > 0), "pipeline calls present");
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.deepEqual(pipelineSteps.map((s) => s.id), ["snapshot", "source-check", "safety-check", "hash", "compare", "brief", "store"]);
});
