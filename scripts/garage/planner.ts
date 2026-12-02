import {
  operations,
  type Day,
  type Garage,
  type Interval,
  type Operation,
  type Repair,
  type Rule,
  type Task,
  type Service,
} from "./model.ts";
import { schedules } from "./rules.ts";

const dayMs = 86_400_000;

export function day(value: unknown): Day {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error("A date must be YYYY-MM-DD.");
  }
  const parsed = new Date(value);
  if (Number.isNaN(+parsed) || parsed.toISOString().slice(0, 10) !== value)
    throw new Error("Invalid calendar date.");
  return value;
}

export function mileage(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0)
    throw new Error("Invalid mileage.");
  return value;
}

function addMonths(on: Day, months: number): Day {
  const start = new Date(on);
  const target = new Date(start);
  const whole = Math.floor(months);
  target.setUTCDate(1);
  target.setUTCMonth(target.getUTCMonth() + whole + 1, 0);
  target.setUTCDate(Math.min(start.getUTCDate(), target.getUTCDate()));
  // Fractional Subaru months use a conservative 30-day planning approximation.
  target.setUTCDate(target.getUTCDate() + Math.floor((months - whole) * 30));
  return target.toISOString().slice(0, 10);
}

export function reconcile(
  services: Service[],
  operation: Operation,
  asOf: Day,
) {
  const related = services.filter((entry) => entry.operation === operation);
  const completed = related.filter((entry) => entry.status === "completed");
  const dated = completed
    .filter((entry) => entry.on && entry.on <= asOf)
    .sort((a, b) => b.on!.localeCompare(a.on!));
  const latest = dated[0];
  const sameDay = dated.filter((entry) => entry.on === latest?.on);
  const miles = [
    ...new Set(
      sameDay.flatMap((entry) =>
        entry.miles === undefined ? [] : [entry.miles],
      ),
    ),
  ];
  const conflict =
    miles.length > 1 ||
    (miles.length === 1 &&
      dated.some(
        (entry) =>
          entry.on !== latest?.on &&
          entry.miles !== undefined &&
          entry.miles > miles[0],
      ));
  return {
    anchor: latest
      ? {
          on: latest.on!,
          miles: miles[0],
          sources: sameDay.map(({ source }) => source),
        }
      : undefined,
    conflict,
    undated: completed.some((entry) => !entry.on),
    pending: related.filter(
      (entry) =>
        entry.status === "unconfirmed" && (!entry.on || entry.on <= asOf),
    ),
    ignored: related.filter(
      (entry) => entry.status !== "completed" || (entry.on && entry.on > asOf),
    ),
  };
}

type Threshold = { dueOn?: Day; dueMiles?: number; interval: Interval };
type Check = {
  operation: Operation;
  rule?: Rule;
  sourceTasks: Task[];
  history: ReturnType<typeof reconcile>;
  state: "upcoming" | "due" | "unknown" | "conflicted";
  reason: string;
  thresholds?: Threshold[];
  initialThreshold?: Threshold;
};

function readiness(repair: Repair) {
  const blockers = repair.requirements.filter(
    ({ state }) => state !== "confirmed",
  );
  return {
    ...repair,
    state:
      repair.requirements.length && !blockers.length
        ? "requirements-confirmed"
        : "blocked",
    blockers,
  };
}

export function planGarage(input: Garage) {
  const { vehicle, observations, services, tasks, repairs } = input;
  const asOf = day(input.asOf);
  if (
    vehicle.oilDuty !== undefined &&
    !["standard", "special"].includes(vehicle.oilDuty)
  ) {
    throw new Error("Invalid operating-condition selection.");
  }
  if (
    vehicle.previousOil !== undefined &&
    !["0w-20", "other"].includes(vehicle.previousOil)
  ) {
    throw new Error("Invalid previous-oil selection.");
  }
  if (
    !Number.isSafeInteger(input.maxOdometerAgeDays) ||
    input.maxOdometerAgeDays < 0
  ) {
    throw new Error("Invalid odometer freshness window.");
  }
  if (vehicle.inServiceOn !== undefined && day(vehicle.inServiceOn) > asOf)
    throw new Error("In-service date is after the plan date.");
  for (const entry of services) {
    if (entry.on !== undefined) day(entry.on);
    if (entry.miles !== undefined) mileage(entry.miles);
  }
  for (const entry of observations) {
    day(entry.on);
    mileage(entry.miles);
  }
  const readings = observations
    .filter(({ on }) => on <= asOf)
    .sort((a, b) => b.on.localeCompare(a.on));
  const latest = readings[0];
  const odometerConflict =
    !!latest &&
    readings.some(
      (entry, index) =>
        index > 0 &&
        (entry.miles > readings[index - 1].miles ||
          (entry.on === readings[index - 1].on &&
            entry.miles !== readings[index - 1].miles)),
    );
  const odometerState = odometerConflict
    ? "conflicted"
    : !latest
      ? "unknown"
      : (+new Date(asOf) - +new Date(latest.on)) / dayMs >
          input.maxOdometerAgeDays
        ? "stale"
        : "fresh";

  const checks = operations.map((operation): Check => {
    const rule = schedules[vehicle.configuration]?.[operation];
    const history = reconcile(services, operation, asOf);
    const sourceTasks = tasks.filter((task) => task.operation === operation);
    const base = { operation, rule, sourceTasks, history };
    const initial = vehicle.history[operation] === "initial";
    const anchor = history.anchor;
    const threshold = (
      interval: Interval,
      from?: { on?: Day; miles?: number },
    ) => ({
      dueOn: from?.on ? addMonths(from.on, interval.months) : undefined,
      dueMiles:
        from?.miles === undefined ? undefined : from.miles + interval.miles,
      interval,
    });
    const initialThreshold = rule?.initial
      ? threshold(rule.initial, { on: vehicle.inServiceOn, miles: 0 })
      : undefined;
    if (!rule)
      return {
        ...base,
        state: "unknown",
        reason: "No verified schedule for this configuration.",
      };
    if (history.conflict || (initial && anchor))
      return {
        ...base,
        state: "conflicted",
        reason: "Service anchors disagree.",
      };
    if (
      history.undated ||
      history.pending.some(({ on }) => !on || !anchor || on >= anchor.on)
    ) {
      return {
        ...base,
        initialThreshold,
        state: "unknown",
        reason: "A possible newer completion needs review.",
      };
    }
    if (
      odometerConflict ||
      (latest &&
        anchor?.miles !== undefined &&
        latest.on >= anchor.on &&
        latest.miles < anchor.miles)
    ) {
      return {
        ...base,
        initialThreshold,
        state: "conflicted",
        reason: "Odometer and service history need reconciliation.",
      };
    }
    if (
      (!initial && vehicle.history[operation] !== "reviewed") ||
      (initial ? !initialThreshold : !anchor)
    ) {
      return {
        ...base,
        initialThreshold,
        state: "unknown",
        reason: "No reviewed service anchor or initial-service decision.",
      };
    }

    const toyotaOil =
      vehicle.configuration === "2015-rav4-xle-us" &&
      operation === "oil-filter";
    const special =
      vehicle.oilDuty === "special" ||
      (toyotaOil && vehicle.previousOil === "other");
    const unknownPolicy =
      !!rule.special &&
      !special &&
      (!vehicle.oilDuty || (toyotaOil && !vehicle.previousOil));
    const ordinary = threshold(rule.recurring, anchor);
    const restricted = rule.special
      ? threshold(rule.special, anchor)
      : ordinary;
    const choices = initial
      ? [initialThreshold!]
      : unknownPolicy
        ? [restricted, ordinary]
        : [special ? restricted : ordinary];
    const states = choices.map(({ dueOn, dueMiles }) => {
      if (
        (dueOn && asOf >= dueOn) ||
        (latest && dueMiles !== undefined && latest.miles >= dueMiles)
      )
        return "due";
      if (!dueOn || dueMiles === undefined || odometerState !== "fresh")
        return "unknown";
      return "upcoming";
    });
    const state = states.every((value) => value === states[0])
      ? states[0]
      : "unknown";
    const reason = unknownPolicy
      ? "Oil duty or previous oil needs review. Both applicable candidates are shown."
      : state === "unknown"
        ? "Date or fresh mileage is missing for at least one threshold."
        : "Whichever threshold is reached first.";
    return { ...base, thresholds: choices, state, reason };
  });

  return {
    asOf,
    odometer: { latest, state: odometerState },
    checks,
    priority: ["conflicted", "due", "unknown", "upcoming"].flatMap((state) =>
      checks
        .filter((check) => check.state === state)
        .map(({ operation }) => operation),
    ),
    repairs: repairs.map(readiness),
  };
}
