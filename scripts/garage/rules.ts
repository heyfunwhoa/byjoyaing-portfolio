import type { Operation, Rule, Vehicle } from "./model.ts";

const toyota =
  "https://assets.sia.toyota.com/publications/en/omms-s/T-MMS-15RAV4/pdf/2015_Toyota_RAV4_WMG.pdf";
const subaru =
  "https://techinfo.subaru.com/stis/doc/warrantyBooklet/2014_war_and_maint.pdf";

export const schedules: Partial<
  Record<Vehicle["configuration"], Record<Operation, Rule>>
> = {
  "2015-rav4-xle-us": {
    "oil-filter": {
      recurring: { miles: 10_000, months: 12 },
      special: { miles: 5_000, months: 6 },
      source: toyota,
      locator:
        "Maintenance Log, 5,000/10,000-mile entries and subsequent 0W-20 notes",
    },
    "tire-rotation": {
      recurring: { miles: 5_000, months: 6 },
      source: toyota,
      locator: "Maintenance Log, 5,000/10,000-mile entries",
    },
    coolant: {
      initial: { miles: 100_000, months: 120 },
      recurring: { miles: 50_000, months: 60 },
      source: toyota,
      locator: "Maintenance Log, 105,000-mile entry, footnote 3",
    },
  },
  "2014-forester-25i-limited-us": {
    "oil-filter": {
      initial: { miles: 3_000, months: 3 },
      recurring: { miles: 7_500, months: 7.5 },
      special: { miles: 3_750, months: 3.75 },
      source: subaru,
      locator: "2014 MY Forester schedule, items 1–2 and severe-use note 1",
    },
    "tire-rotation": {
      initial: { miles: 3_000, months: 3 },
      recurring: { miles: 7_500, months: 7.5 },
      source: subaru,
      locator: "2014 MY Forester schedule, rotate and inspect tires",
    },
    coolant: {
      initial: { miles: 137_500, months: 132 },
      recurring: { miles: 75_000, months: 72 },
      source: subaru,
      locator: "2014 MY Forester schedule, engine coolant",
    },
  },
};
