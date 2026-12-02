import assert from "node:assert/strict";
import test from "node:test";
import type { Garage } from "./model.ts";
import { readGarageRows } from "./notion.ts";
import { planGarage } from "./planner.ts";
import { schedules } from "./rules.ts";

const source = { id: "synthetic", evidence: "Reviewed synthetic note" };
function garage(): Garage {
  return {
    vehicle: {
      configuration: "2015-rav4-xle-us",
      inServiceOn: "2015-01-31",
      history: {
        "oil-filter": "reviewed",
        "tire-rotation": "reviewed",
        coolant: "initial",
      },
      oilDuty: "standard",
      previousOil: "0w-20",
    },
    asOf: "2026-06-15",
    maxOdometerAgeDays: 30,
    observations: [{ on: "2026-06-13", miles: 105_001, source }],
    services: [
      {
        operation: "oil-filter",
        status: "completed",
        on: "2026-01-31",
        miles: 100_000,
        source,
      },
      {
        operation: "tire-rotation",
        status: "completed",
        on: "2026-01-31",
        miles: 100_000,
        source,
      },
      {
        operation: "oil-filter",
        status: "purchased",
        on: "2026-05-31",
        miles: 105_000,
        source,
      },
    ],
    tasks: [
      {
        operation: "tire-rotation",
        sourceState: "Planned",
        sourceDueMiles: 109_000,
        source,
      },
    ],
    repairs: [
      {
        label: "Suspension",
        requirements: [
          { kind: "part", label: "Side fitment", state: "conflicted" },
          { kind: "evidence", label: "Torque source", state: "conflicted" },
          { kind: "tool", label: "Required tool", state: "unknown" },
        ],
      },
    ],
  };
}

test("RAV4 plans by the earlier threshold and keeps source state separate", () => {
  const result = planGarage(garage());
  assert.deepEqual(
    result.checks.map(({ state }) => state),
    ["upcoming", "due", "due"],
  );
  assert.equal(result.checks[0].history.anchor?.on, "2026-01-31");
  assert.equal(result.checks[1].sourceTasks[0].sourceState, "Planned");
  assert.equal(result.checks[2].thresholds?.[0].dueOn, "2025-01-31");
  assert.equal(result.repairs[0].state, "blocked");
  assert.equal(result.repairs[0].blockers.length, 3);
});

test("oil policy uncertainty, stale observations and conflicting records stay visible", () => {
  const input = garage();
  delete input.vehicle.previousOil;
  input.maxOdometerAgeDays = 1;
  let result = planGarage(input);
  assert.equal(result.odometer.state, "stale");
  assert.equal(result.checks[0].state, "unknown");
  assert.deepEqual(
    result.checks[0].thresholds?.map(({ dueMiles }) => dueMiles),
    [105_000, 110_000],
  );
  assert.equal(result.checks[1].state, "due");
  input.services.push({ ...input.services[0], miles: 101_000 });
  result = planGarage(input);
  assert.equal(result.checks[0].state, "conflicted");
  assert.throws(
    () => planGarage({ ...input, asOf: "2026-02-30" }),
    /calendar date/,
  );
});

test("unconfirmed newer work blocks anchoring, while matching duplicates retain both sources", () => {
  const input = garage();
  input.services.push({
    ...input.services[0],
    source: { ...source, id: "second" },
  });
  input.services.push({
    operation: "oil-filter",
    status: "unconfirmed",
    on: "2026-06-10",
    source,
  });
  const result = planGarage(input);
  assert.equal(result.checks[0].history.anchor?.sources.length, 2);
  assert.equal(result.checks[0].state, "unknown");
  assert.equal(result.checks[0].thresholds, undefined);
});

test("2014 Forester uses the same planner with its own three rules; 2018 remains gated", () => {
  const input = garage();
  input.vehicle.configuration = "2014-forester-25i-limited-us";
  const result = planGarage(input);
  assert.equal(result.checks[0].thresholds?.[0].dueMiles, 107_500);
  assert.equal(result.checks[1].thresholds?.[0].dueOn, "2026-09-15");
  assert.equal(result.checks[2].thresholds?.[0].dueMiles, 137_500);
  assert.equal(
    schedules[input.vehicle.configuration]?.coolant.recurring.miles,
    75_000,
  );
  input.vehicle.configuration = "2018-forester-25i-touring-us";
  assert.ok(
    planGarage(input).checks.every(
      ({ state, rule }) => state === "unknown" && !rule,
    ),
  );
});

test("Notion row selection uses GET and changed revisions cannot reset an interval", async () => {
  const id = "a".repeat(32);
  const rows = await readGarageRows(
    [
      {
        id,
        operation: "oil-filter",
        revision: "old",
        disposition: "completed",
        evidence: "Synthetic",
      },
    ],
    [{ id, operation: "oil-filter" }],
    "synthetic",
    async (url, init) => {
      assert.equal(url, `https://api.notion.com/v1/pages/${id}`);
      assert.equal(init?.method, "GET");
      return Response.json({
        id,
        last_edited_time: "new",
        properties: {
          Date: { type: "date", date: { start: "2026-01-01", end: null } },
          Mileage: { type: "number", number: 100_000 },
          Status: { type: "select", select: { name: "Done" } },
          "Due Date": { type: "date", date: null },
          "Due Mileage": { type: "number", number: 105_000 },
        },
      });
    },
  );
  assert.equal(rows.services[0].status, "unconfirmed");
  assert.equal(rows.tasks[0].sourceState, "Done");
  assert.equal(rows.tasks[0].sourceDueMiles, 105_000);
});
