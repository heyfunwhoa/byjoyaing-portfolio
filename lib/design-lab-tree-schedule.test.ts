import assert from "node:assert/strict";
import test from "node:test";
import { categoryTree, countLeaves, pathTo, treeKey, visibleNodes } from "./design-lab-tree.ts";
import { agenda, conflicts, formatHour, lanes, scheduleEvents, weekDays } from "./design-lab-schedule.ts";

test("collapsed tree shows only top-level nodes with set positions", () => {
  const visible = visibleNodes(categoryTree, new Set());
  assert.deepEqual(visible.map((item) => item.node.id), ["identity", "appsec", "cloud"]);
  assert.deepEqual(visible.map((item) => [item.level, item.posInSet, item.setSize]), [[1, 1, 3], [1, 2, 3], [1, 3, 3]]);
});

test("arrow keys follow the WAI-ARIA tree pattern", () => {
  let state = { focused: "identity", expanded: new Set<string>() };
  state = treeKey(categoryTree, state, "ArrowRight");
  assert.ok(state.expanded.has("identity"));
  assert.equal(state.focused, "identity");
  state = treeKey(categoryTree, state, "ArrowRight");
  assert.equal(state.focused, "sso");
  state = treeKey(categoryTree, state, "ArrowRight");
  assert.equal(state.focused, "sso", "leaf ignores ArrowRight");
  state = treeKey(categoryTree, state, "ArrowLeft");
  assert.equal(state.focused, "identity", "leaf ArrowLeft moves to parent");
  state = treeKey(categoryTree, state, "ArrowLeft");
  assert.ok(!state.expanded.has("identity"), "open parent ArrowLeft collapses");
  state = treeKey(categoryTree, state, "End");
  assert.equal(state.focused, "cloud");
  state = treeKey(categoryTree, state, "Home");
  assert.equal(state.focused, "identity");
  const same = treeKey(categoryTree, state, "ArrowUp");
  assert.equal(same, state, "no move past the first node");
});

test("path and leaf counts describe the selection", () => {
  assert.deepEqual(pathTo(categoryTree, "rotation"), ["Identity and access", "Secrets", "Rotation"]);
  assert.equal(countLeaves(categoryTree[0]), 5);
  assert.deepEqual(pathTo(categoryTree, "missing"), []);
});

test("schedule data is in range and conflicts are per owner", () => {
  for (const event of scheduleEvents) {
    assert.ok(event.day >= 0 && event.day < weekDays.length);
    assert.ok(event.start < event.end && event.start >= 8 && event.end <= 17);
    assert.match(event.owner, /^Rep [A-Z]$/);
  }
  assert.deepEqual([...conflicts(scheduleEvents)].sort(), ["e3", "e4"]);
});

test("overlapping events get separate lanes", () => {
  const map = lanes(scheduleEvents);
  assert.deepEqual(map.get("e3"), { lane: 0, lanes: 2 });
  assert.deepEqual(map.get("e4"), { lane: 1, lanes: 2 });
  assert.deepEqual(map.get("e1"), { lane: 0, lanes: 1 });
});

test("agenda groups by day in time order and hours format plainly", () => {
  const days = agenda(scheduleEvents);
  assert.equal(days.length, 5);
  assert.deepEqual(days[1].events.map((event) => event.id), ["e3", "e4"]);
  assert.equal(formatHour(9.5), "9:30 am");
  assert.equal(formatHour(13), "1:00 pm");
  assert.equal(formatHour(12), "12:00 pm");
});
