"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  agenda,
  conflicts,
  dayEnd,
  dayStart,
  formatHour,
  lanes,
  scheduleEvents,
  weekDays,
} from "@/lib/design-lab-schedule";

const hourHeight = 48; // px per hour in the week grid
const owners = ["All", "Rep A", "Rep B"] as const;

export function SchedulerComparison() {
  const headingId = useId();
  const [view, setView] = useState<"week" | "agenda">("week");
  const [owner, setOwner] = useState<(typeof owners)[number]>("All");
  const [selected, setSelected] = useState<string | null>(null);
  const events = scheduleEvents.filter((event) => owner === "All" || event.owner === owner);
  const clash = conflicts(events);
  const laneMap = lanes(events);
  const active = events.find((event) => event.id === selected);
  const hours = Array.from({ length: dayEnd - dayStart }, (_, index) => dayStart + index);

  const status = active
    ? `${active.title}, ${weekDays[active.day]} ${formatHour(active.start)} to ${formatHour(active.end)}, ${active.owner}.${clash.has(active.id) ? " Overlaps another event for the same person." : ""}`
    : `${events.length} fictional events this week${clash.size ? `, ${clash.size} overlapping` : ", no overlaps"}.`;

  return (
    <section id="scheduler-comparison" aria-labelledby={headingId} className="space-y-5">
      <div>
        <p className="editorial-eyebrow text-accent">Compare design alternatives · scheduling</p>
        <h2 id={headingId} className="mt-2 font-display text-2xl">
          Week grid or agenda?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          One made-up work week for two reps. The week grid shows time and overlaps at a glance; the
          agenda reads top to bottom and works better on a phone. Native baseline for the MUI X
          Scheduler candidate (alpha). No time zones, recurrence, drag, saving or calendar sync.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Scheduler demo view" className="flex flex-wrap gap-2">
          {(["week", "agenda"] as const).map((option) => (
            <Button
              key={option}
              type="button"
              aria-pressed={view === option}
              variant={view === option ? "default" : "outline"}
              onClick={() => setView(option)}
            >
              {option === "week" ? "Week grid" : "Agenda"}
            </Button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm">
          Person
          <select
            value={owner}
            onChange={(event) => { setOwner(event.target.value as typeof owner); setSelected(null); }}
            className="min-h-11 rounded-lg border border-border bg-card px-3"
          >
            {owners.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        {view === "week" ? (
          <div
            role="region"
            aria-label="Week grid, scroll horizontally when needed"
            tabIndex={0}
            className="max-w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <div className="grid min-w-[36rem] grid-cols-[3.5rem_repeat(5,minmax(0,1fr))] text-xs">
              <div />
              {weekDays.map((day) => (
                <div key={day} className="border-b border-border pb-1 text-center font-semibold">{day}</div>
              ))}
              <div className="relative" style={{ height: hours.length * hourHeight }}>
                {hours.map((hour, index) => (
                  <span key={hour} className="absolute right-2 -translate-y-1/2 text-muted" style={{ top: index * hourHeight }}>
                    {formatHour(hour).replace(":00", "")}
                  </span>
                ))}
              </div>
              {weekDays.map((day, dayIndex) => (
                <div
                  key={day}
                  className="relative border-l border-border"
                  style={{
                    height: hours.length * hourHeight,
                    backgroundImage: `repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px ${hourHeight}px)`,
                  }}
                >
                  {events
                    .filter((event) => event.day === dayIndex)
                    .map((event) => {
                      const lane = laneMap.get(event.id) ?? { lane: 0, lanes: 1 };
                      const isClash = clash.has(event.id);
                      return (
                        <button
                          key={event.id}
                          type="button"
                          aria-pressed={selected === event.id}
                          aria-label={`${event.title}, ${day} ${formatHour(event.start)} to ${formatHour(event.end)}, ${event.owner}${isClash ? ", overlaps" : ""}`}
                          onClick={() => setSelected(event.id)}
                          className={`absolute overflow-hidden rounded-md border px-1.5 py-1 text-left leading-tight focus-visible:outline-2 focus-visible:outline-offset-1 ${
                            isClash ? "border-dashed border-foreground" : selected === event.id ? "border-foreground" : "border-transparent"
                          } ${selected === event.id ? "border-2" : ""}`}
                          style={{
                            top: (event.start - dayStart) * hourHeight + 1,
                            height: (event.end - event.start) * hourHeight - 2,
                            left: `calc(${(lane.lane / lane.lanes) * 100}% + 2px)`,
                            width: `calc(${100 / lane.lanes}% - 4px)`,
                            background: event.owner === "Rep A"
                              ? "color-mix(in srgb, var(--accent) 30%, var(--card))"
                              : "color-mix(in srgb, var(--foreground) 12%, var(--card))",
                          }}
                        >
                          <span className="block font-semibold">{event.title}</span>
                          <span className="block text-muted">{event.owner}{isClash ? " · overlap" : ""}</span>
                        </button>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <ol className="space-y-4 text-sm">
            {agenda(events).map((day) => (
              <li key={day.label}>
                <h3 className="font-semibold">{day.label}</h3>
                {day.events.length ? (
                  <ul className="mt-1 divide-y divide-border rounded-lg border border-border">
                    {day.events.map((event) => (
                      <li key={event.id}>
                        <button
                          type="button"
                          aria-pressed={selected === event.id}
                          onClick={() => setSelected(event.id)}
                          className={`grid min-h-11 w-full grid-cols-[7.5rem_minmax(0,1fr)] gap-2 px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-1 ${
                            selected === event.id ? "bg-surface-sage" : ""
                          }`}
                        >
                          <span className="tabular-nums text-muted">{formatHour(event.start)}–{formatHour(event.end)}</span>
                          <span>
                            {event.title} · {event.owner}
                            {clash.has(event.id) && <span className="ml-2 rounded border border-dashed border-foreground px-1 text-xs">Overlap</span>}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-muted">Nothing scheduled.</p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>

      <p role="status" aria-live="polite" className="text-sm">{status}</p>

      <p className="max-w-2xl text-xs leading-5 text-muted">
        When to use it: a week grid when people plan around free time and overlaps; an agenda when
        they mostly ask &ldquo;what&apos;s next?&rdquo; Real scheduling also needs time zones, all-day events
        and recurrence, which this demo leaves out on purpose.
      </p>
    </section>
  );
}
