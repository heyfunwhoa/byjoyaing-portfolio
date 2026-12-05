import assert from "node:assert/strict";
import test from "node:test";
import {
  biggestDrop,
  flowNodes,
  flows,
  funnelStages,
  funnelSummary,
  nodeTotal,
  sankeyLayout,
  stepConversion,
} from "./design-lab-flows.ts";

test("funnel stages only ever shrink", () => {
  for (let index = 1; index < funnelStages.length; index += 1)
    assert.ok(funnelStages[index].count <= funnelStages[index - 1].count);
});

test("step conversion is relative to the previous stage", () => {
  assert.deepEqual(stepConversion(funnelStages), [null, 53, 47, 47, 36]);
});

test("biggest drop and summary are computed, not hard-coded", () => {
  const drop = biggestDrop(funnelStages);
  assert.equal(drop.from.id, "target");
  assert.equal(drop.lost, 56);
  assert.equal(
    funnelSummary(funnelStages),
    "5 of 120 target accounts reached closed won (4.2%). The biggest drop is Target accounts to Engaged: 56 lost.",
  );
});

test("every flow connects a source to a target that exists", () => {
  const ids = new Map(flowNodes.map((node) => [node.id, node.side]));
  for (const flow of flows) {
    assert.equal(ids.get(flow.from), "source");
    assert.equal(ids.get(flow.to), "target");
    assert.ok(flow.value > 0);
  }
});

test("both columns carry the same total", () => {
  const sum = (side: "source" | "target") =>
    flowNodes.filter((node) => node.side === side).reduce((total, node) => total + nodeTotal(node.id), 0);
  assert.equal(sum("source"), sum("target"));
});

test("sankey layout keeps nodes inside the chart and bands proportional", () => {
  const layout = sankeyLayout(flowNodes, flows, { width: 400, height: 240, nodeWidth: 12, gap: 16 });
  for (const rect of Object.values(layout.nodes)) {
    assert.ok(rect.y >= 0 && rect.y + rect.height <= 240.01);
  }
  const a = layout.links.find((link) => link.flow.from === "partner-a" && link.flow.to === "central")!;
  const b = layout.links.find((link) => link.flow.from === "partner-b" && link.flow.to === "west")!;
  assert.equal(Math.round((a.width / b.width) * 100) / 100, 3);
  assert.match(a.path, /^M12,[\d.]+ C/);
});
