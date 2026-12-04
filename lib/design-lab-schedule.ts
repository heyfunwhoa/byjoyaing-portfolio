/** Fictional week of events for the Design Lab scheduler demo. Times are plain hours with no time zone. */

export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;

export type ScheduleEvent = {
  id: string;
  title: string;
  owner: string;
  day: number; // index into weekDays
  start: number; // hour, 24h, may be fractional (9.5 = 9:30)
  end: number;
};

export const dayStart = 8;
export const dayEnd = 17;

export const scheduleEvents: readonly ScheduleEvent[] = [
  { id: "e1", title: "Pipeline review", owner: "Rep A", day: 0, start: 9, end: 10 },
  { id: "e2", title: "Discovery call", owner: "Rep B", day: 0, start: 13, end: 14 },
  { id: "e3", title: "Partner sync", owner: "Rep A", day: 1, start: 10, end: 11 },
  { id: "e4", title: "Demo prep", owner: "Rep A", day: 1, start: 10.5, end: 12 },
  { id: "e5", title: "Security review", owner: "Rep B", day: 2, start: 14, end: 15.5 },
  { id: "e6", title: "Forecast call", owner: "Rep A", day: 3, start: 9, end: 9.5 },
  { id: "e7", title: "Territory planning", owner: "Rep B", day: 3, start: 11, end: 13 },
  { id: "e8", title: "Customer onboarding", owner: "Rep B", day: 4, start: 15, end: 16 },
];

export function formatHour(value: number) {
  const hour = Math.floor(value);
  const minutes = Math.round((value - hour) * 60);
  const suffix = hour >= 12 ? "pm" : "am";
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function overlaps(a: ScheduleEvent, b: ScheduleEvent) {
  return a.id !== b.id && a.day === b.day && a.start < b.end && b.start < a.end;
}

/** Events that overlap another event for the same owner. */
export function conflicts(events: readonly ScheduleEvent[]) {
  const ids = new Set<string>();
  for (const a of events)
    for (const b of events)
      if (a.owner === b.owner && overlaps(a, b)) ids.add(a.id);
  return ids;
}

/** Side-by-side lanes for overlapping events on one day, so blocks never cover each other. */
export function lanes(events: readonly ScheduleEvent[]) {
  const result = new Map<string, { lane: number; lanes: number }>();
  for (let day = 0; day < weekDays.length; day += 1) {
    const today = events.filter((event) => event.day === day).sort((a, b) => a.start - b.start);
    const ends: number[] = [];
    const assigned: { id: string; lane: number }[] = [];
    for (const event of today) {
      let lane = ends.findIndex((end) => end <= event.start);
      if (lane < 0) lane = ends.length;
      ends[lane] = event.end;
      assigned.push({ id: event.id, lane });
    }
    for (const item of assigned) result.set(item.id, { lane: item.lane, lanes: Math.max(ends.length, 1) });
  }
  return result;
}

export function agenda(events: readonly ScheduleEvent[]) {
  return weekDays.map((label, day) => ({
    label,
    events: events.filter((event) => event.day === day).sort((a, b) => a.start - b.start),
  }));
}
