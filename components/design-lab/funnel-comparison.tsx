"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { funnelStages, funnelSummary, stepConversion } from "@/lib/design-lab-flows";

const views = [
  { id: "funnel", label: "Funnel" },
  { id: "bars", label: "Bar chart" },
  { id: "table", label: "Table" },
] as const;
type View = (typeof views)[number]["id"];

const width = 520;
const rowHeight = 44;
const labelWidth = 150;
const chartWidth = width - labelWidth - 100;

export function FunnelComparison() {
  const headingId = useId();
  const titleId = useId();
  const descId = useId();
  const [view, setView] = useState<View>("funnel");
  const conversions = stepConversion(funnelStages);
  const max = funnelStages[0].count;
  const summary = funnelSummary(funnelStages);
  const height = funnelStages.length * rowHeight;

  return (
    <section id="funnel-comparison" aria-labelledby={headingId} className="space-y-5">
      <div>
        <p className="editorial-eyebrow text-accent">Compare design alternatives · charts</p>
        <h2 id={headingId} className="mt-2 font-display text-2xl">
          Funnel, bar chart, or table?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          The same fictional pipeline in three forms. The funnel shows narrowing; the bar chart lines
          every stage up on one baseline so lengths compare fairly; the table gives exact counts and
          step conversion. Plain SVG baseline for the MUI X funnel candidate (a Pro feature). Numbers are made up.
        </p>
      </div>

      <div role="group" aria-label="Funnel demo view" className="flex flex-wrap gap-2">
        {views.map((option) => (
          <Button
            key={option.id}
            type="button"
            aria-pressed={view === option.id}
            variant={view === option.id ? "default" : "outline"}
            onClick={() => setView(option.id)}
          >
            {option.label}
          </Button>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        {view === "table" ? (
          <div
            role="region"
            aria-label="Pipeline stages, scroll horizontally when needed"
            tabIndex={0}
            className="max-w-full overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
              <caption className="p-3 text-left text-xs text-muted">
                Fictional pipeline. Step conversion is the share of the previous stage.
              </caption>
              <thead className="bg-surface-sage">
                <tr>
                  <th scope="col" className="p-3">Stage</th>
                  <th scope="col" className="p-3 text-right">Count</th>
                  <th scope="col" className="p-3 text-right">Step conversion</th>
                </tr>
              </thead>
              <tbody>
                {funnelStages.map((stage, index) => (
                  <tr key={stage.id} className="border-t border-border">
                    <th scope="row" className="p-3 font-medium">{stage.label}</th>
                    <td className="p-3 text-right tabular-nums">{stage.count}</td>
                    <td className="p-3 text-right tabular-nums">{conversions[index] === null ? "—" : `${conversions[index]}%`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-labelledby={`${titleId} ${descId}`}
            className="h-auto w-full max-w-[40rem]"
          >
            <title id={titleId}>{view === "funnel" ? "Fictional pipeline funnel" : "Fictional pipeline bar chart"}</title>
            <desc id={descId}>{summary}</desc>
            {funnelStages.map((stage, index) => {
              const barWidth = (stage.count / max) * chartWidth;
              const x = view === "funnel" ? labelWidth + (chartWidth - barWidth) / 2 : labelWidth;
              const y = index * rowHeight + 6;
              return (
                <g key={stage.id}>
                  <text x={labelWidth - 10} y={y + 16} textAnchor="end" dominantBaseline="middle" className="fill-current text-[14px]">
                    {stage.label}
                  </text>
                  <rect
                    x={x}
                    y={y}
                    width={Math.max(barWidth, 2)}
                    height={rowHeight - 12}
                    rx="4"
                    fill="var(--accent)"
                    fillOpacity={view === "funnel" ? 1 - index * 0.14 : 0.85}
                  />
                  <text
                    x={view === "funnel" ? labelWidth + chartWidth + 10 : labelWidth + barWidth + 8}
                    y={y + 16}
                    dominantBaseline="middle"
                    className="fill-current text-[14px] tabular-nums"
                  >
                    {stage.count}
                    {conversions[index] !== null ? ` · ${conversions[index]}%` : ""}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <p role="status" aria-live="polite" className="text-sm">{summary}</p>

      <p className="max-w-2xl text-xs leading-5 text-muted">
        When to use it: a funnel reads instantly as &ldquo;stages that narrow&rdquo; and suits a single
        headline view. Centered bars are hard to compare by length, so for comparing stages or two
        periods, the left-aligned bar chart or the table is clearer. Always show the counts.
      </p>
    </section>
  );
}
