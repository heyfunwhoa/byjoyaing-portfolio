import assert from "node:assert/strict";
import test from "node:test";
import {
  radarMax,
  radarMetrics,
  radarPoint,
  radarPolygon,
  radarSeries,
  radarSummary,
} from "./design-lab-radar.ts";

test("radar points start at 12 o'clock and scale with the score", () => {
  assert.deepEqual(radarPoint(0, 6, 10, 10, 100, 150), { x: 150, y: 50 });
  assert.deepEqual(radarPoint(0, 6, 5, 10, 100, 150), { x: 150, y: 100 });
  assert.deepEqual(radarPoint(0, 6, 0, 10, 100, 150), { x: 150, y: 150 });
  const quarter = radarPoint(1, 4, 10, 10, 100, 150);
  assert.deepEqual(quarter, { x: 250, y: 150 });
});

test("out-of-range scores are clamped to the chart", () => {
  assert.deepEqual(radarPoint(0, 6, 14, 10, 100, 150), radarPoint(0, 6, 10, 10, 100, 150));
  assert.deepEqual(radarPoint(0, 6, -3, 10, 100, 150), { x: 150, y: 150 });
});

test("polygon has one vertex per metric", () => {
  assert.equal(radarPolygon([1, 2, 3, 4, 5, 6], 10, 100, 150).split(" ").length, 6);
});

test("demo data is fictional, complete and in range", () => {
  for (const series of radarSeries) {
    assert.match(series.label, /^Scanner [A-Z]$/);
    assert.equal(series.scores.length, radarMetrics.length);
    assert.ok(series.scores.every((score) => score >= 0 && score <= radarMax));
  }
});

test("summary names the highest and lowest category", () => {
  assert.equal(
    radarSummary(radarSeries[0], radarMetrics),
    "Scanner A scores highest on Cloud keys (9 of 10) and lowest on AI providers (4 of 10).",
  );
});
