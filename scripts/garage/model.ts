export const operations = ["oil-filter", "tire-rotation", "coolant"] as const;
export type Operation = (typeof operations)[number];
export type Day = string;
export type Source = { id: string; evidence: string };
export type Vehicle = {
  configuration:
    | "2015-rav4-xle-us"
    | "2014-forester-25i-limited-us"
    | "2018-forester-25i-touring-us";
  inServiceOn?: Day;
  oilDuty?: "standard" | "special";
  previousOil?: "0w-20" | "other";
  // A missing operation indicates incomplete history. Use "initial" only after explicit review.
  history: Partial<Record<Operation, "initial" | "reviewed">>;
};
export type Observation = { on: Day; miles: number; source: Source };
export type Service = {
  operation: Operation;
  status: "completed" | "planned" | "purchased" | "deferred" | "unconfirmed";
  on?: Day;
  miles?: number;
  source: Source;
};
export type Task = {
  operation: Operation;
  sourceState: string;
  sourceDueOn?: Day;
  sourceDueMiles?: number;
  source: Source;
};
export type Requirement = {
  kind: "part" | "tool" | "evidence";
  label: string;
  state: "confirmed" | "missing" | "unknown" | "conflicted";
};
export type Repair = { label: string; requirements: Requirement[] };
export type Garage = {
  vehicle: Vehicle;
  asOf: Day;
  maxOdometerAgeDays: number;
  observations: Observation[];
  services: Service[];
  tasks: Task[];
  repairs: Repair[];
};
export type Interval = { miles: number; months: number };
export type Rule = {
  initial?: Interval;
  recurring: Interval;
  special?: Interval;
  source: string;
  locator: string;
};
