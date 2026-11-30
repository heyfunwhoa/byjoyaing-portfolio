import assert from "node:assert/strict";
import test from "node:test";
import {
  approvedDestinations,
  atlasSampleMarkers,
  projectToAtlas,
} from "./atlas.ts";

test("public atlas ships with no destinations until the owner approves them", () => {
  assert.equal(approvedDestinations.length, 0);
});

test("design lab samples are labelled samples, not places", () => {
  for (const marker of atlasSampleMarkers) {
    assert.equal(marker.sample, true);
    assert.match(marker.name, /^Sample marker \d+$/);
  }
  const statuses = new Set(atlasSampleMarkers.map((marker) => marker.status));
  assert.deepEqual([...statuses].sort(), ["revisit", "visited", "wish-list"]);
});

test("projection maps corners and clamps out-of-range values", () => {
  assert.deepEqual(projectToAtlas(90, -180), { x: 0, y: 0 });
  assert.deepEqual(projectToAtlas(-90, 180), { x: 360, y: 180 });
  assert.deepEqual(projectToAtlas(0, 0), { x: 180, y: 90 });
  assert.deepEqual(projectToAtlas(120, 400), { x: 360, y: 0 });
});
