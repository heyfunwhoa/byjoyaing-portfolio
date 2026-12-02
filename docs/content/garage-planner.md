# Private garage planner

KRU-397 Phase 5. Notion owns service history and task state. This local script evaluates reviewed records and writes a dated private report. No route, job, or CMS field consumes that report.

## Run

Use Node 22 or newer. Keep the input and output in a restricted directory outside every Git checkout. The complete typed input is in [model.ts](../../scripts/garage/model.ts), with a synthetic example in [planner.test.ts](../../scripts/garage/planner.test.ts).

```sh
node --experimental-strip-types --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/garage/cli.ts /path/to/private/input.json /path/to/private/report.json
```

Include an explicit `asOf` day and mileage freshness window. Record a dated odometer observation and its source. A stale lower mileage cannot prove there is time left. A credible historical reading at or above the threshold can establish that a mileage threshold was already crossed. A confirmed time threshold remains usable without a fresh odometer.

For vehicle narrative entries, provide reviewed individual service operations. For structured Notion rows, optionally include:

- `notion.services` with row `id`, exact `revision` (last edited time), `operation`, reviewed `disposition`, and `evidence`.
- `notion.tasks` with row `id` and `operation`.
- `WORKSHOP_NOTION_TOKEN` through the local secret environment. Limit the integration to reading the selected Notion sources.

The adapter fetches explicit rows with GET. It maps the RAV4 service log's Date and Mileage and Upcoming Maintenance's Status, Due Date, and Due Mileage. Missing values remain missing. If a reviewed row changes, it comes back unconfirmed until rereviewed. If a selected row is inaccessible or its mapped shape changes, the run fails without emitting a partial plan. Narrative pages stay in the existing private history and are manually reconciled into individual operations.

## Interpret the report

- Source tasks and calculated maintenance states are independent. A planned task, a parts purchase, and a completed service have different meanings. A title, estimate, or status checkbox alone cannot create a completion anchor.
- Set `vehicle.history[operation]` to `reviewed` only after identifying the latest supported completion. Use `initial` only when reviewed evidence establishes that this is the first service. Leave the key absent when history is insufficient. A possible newer completion blocks the calculation. Same-date records with matching mileage share an anchor. Conflicting mileage or an odometer regression is surfaced.
- The rule's earlier mileage or time threshold is used. The output shows both candidates if the oil policy is uncertain. Toyota's shorter oil interval can apply under specified operating conditions or when the previous oil was not 0W-20. Subaru's fractional months use whole calendar months plus a rounded-down fraction of 30 days for planning.
- Recurring thresholds are planning reminders relative to the supported service anchor. Consult the complete manufacturer schedule for other operations, exceptions, and application details. Initial intervals shown alongside unknown history are reference thresholds and do not reset service.
- For repair preparation, list required parts, tools, and evidence. Each is confirmed, missing, unknown, or conflicted. A checklist with all entries confirmed indicates checklist readiness only. An unresolved strut position or torque source blocks the RAV4 suspension checklist.

## Verification and review

| Review | Result |
|---|---|
| US 2015 RAV4 XLE rules | Checked the Toyota 5,000/10,000-mile maintenance entries, later 0W-20 notes, and coolant replacement footnote. Oil uses conditional thresholds, tire rotation uses the recurring schedule, and coolant distinguishes initial and recurring service. |
| RAV4 private comparison | Read the vehicle chronology and checked it against the Phase 1 Service Log and Upcoming Maintenance snapshots. The later narrative supported oil/filter and rotation anchors. Both oil candidates and tire rotation were upcoming as of the private comparison. Coolant remained unknown because the older flush mention and later placeholder did not establish a completion anchor. Suspension readiness remained blocked on fitment and torque. |
| US 2014 Forester 2.5i Limited | Checked Subaru's 2014 Forester schedule and notes for oil/filter, rotation and coolant. Used the same contracts for all three. The private comparison left the latest oil-and-filter combination and coolant unconfirmed and found rotation due by time on the last reviewed entry. |
| 2018 Forester Touring | Configuration is representable. Its live inputs, schedule and verification are gated on RAV4 owner acceptance and a model-year source check. No 2014 thresholds are inherited. |
| Direct Notion API and privacy | GET-only behavior, field mapping, and revision handling tested with synthetic responses. The private comparison used connected Notion evidence and an off-checkout reviewed input, because the local integration token was unavailable. The temporary input and report were removed after comparison. No private source data is stored in Git or a public build. |

Sources: [2015 Toyota RAV4 Warranty & Maintenance Guide](https://assets.sia.toyota.com/publications/en/omms-s/T-MMS-15RAV4/pdf/2015_Toyota_RAV4_WMG.pdf) and [2014 Subaru Warranty and Maintenance Booklet](https://techinfo.subaru.com/stis/doc/warrantyBooklet/2014_war_and_maint.pdf). Checked December 2, 2026. Revisit if the vehicle configuration, operating conditions, or manufacturer guidance changes.
