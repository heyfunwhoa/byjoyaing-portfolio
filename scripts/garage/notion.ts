import { notionReadClient } from "../workshop/notion.mjs";
import type { Operation, Service, Task } from "./model.ts";
import { day, mileage } from "./planner.ts";

type ReviewedRow = {
  id: string;
  revision: string;
  operation: Operation;
  disposition: Service["status"];
  evidence: string;
};
type TaskRow = { id: string; operation: Operation };

type Property = {
  type: string;
  date?: { start: string; end: string | null } | null;
  number?: number | null;
  select?: { name: string } | null;
};
type Row = {
  id: string;
  last_edited_time: string;
  properties: Record<string, Property>;
};

function expectedProperty(row: Row, key: string, type: string) {
  const value = row.properties[key];
  if (value?.type !== type)
    throw new Error("A mapped Notion property is missing or changed type.");
  return value;
}

function optionalDate(property: Property) {
  if (!property.date || property.date.end) return undefined;
  const start = property.date.start;
  return /^\d{4}-\d{2}-\d{2}$/.test(start) ? day(start) : undefined;
}

function optionalMileage(property: Property) {
  return property.number == null ? undefined : mileage(property.number);
}

export async function readGarageRows(
  serviceRows: ReviewedRow[],
  taskRows: TaskRow[],
  token: string,
  fetcher = fetch,
): Promise<{ services: Service[]; tasks: Task[] }> {
  const get = notionReadClient(token, fetcher);
  const pages = new Map<string, Row>();
  for (const id of new Set(
    [...serviceRows, ...taskRows].map((row) => row.id),
  )) {
    if (!/^[a-f0-9]{32}$/i.test(id.replaceAll("-", "")))
      throw new Error("Invalid selected Notion row ID.");
    const row: Row = await get(`pages/${id}`);
    pages.set(id, row);
  }
  return {
    services: serviceRows.map((selection) => {
      const row = pages.get(selection.id)!;
      const unchanged = row.last_edited_time === selection.revision;
      return {
        operation: selection.operation,
        on: optionalDate(expectedProperty(row, "Date", "date")),
        miles: optionalMileage(expectedProperty(row, "Mileage", "number")),
        status: unchanged ? selection.disposition : "unconfirmed",
        source: {
          id: row.id,
          evidence: unchanged
            ? selection.evidence
            : "Selected Notion row changed since review.",
        },
      };
    }),
    tasks: taskRows.map((selection) => {
      const row = pages.get(selection.id)!;
      return {
        operation: selection.operation,
        sourceState:
          expectedProperty(row, "Status", "select").select?.name ??
          "Unspecified",
        sourceDueOn: optionalDate(expectedProperty(row, "Due Date", "date")),
        sourceDueMiles: optionalMileage(
          expectedProperty(row, "Due Mileage", "number"),
        ),
        source: { id: row.id, evidence: "Notion task properties" },
      };
    }),
  };
}
