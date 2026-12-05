"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  radarMax,
  radarMetrics,
  radarPoint,
  radarPolygon,
  radarSeries,
  radarSummary,
} from "@/lib/design-lab-radar";

const views = [
  { id: "both", label: "Radar and table" },
  { id: "radar", label: "Radar only" },
  { id: "table", label: "Table only" },
] as const;
type View = (typeof views)[number]["id"];

// Each series gets a different stroke pattern as well as a color, so color is never the only cue.
const seriesStyle: Record<string, { stroke: string; dash?: string; marker: "circle" | "square" }> = {
  "scanner-a": { stroke: "var(--accent)", marker: "circle" },
  "scanner-b": { stroke: "var(--foreground)", dash: "6 4", marker: "square" },
};

const size = 320;
const center = size / 2;
const radius = 112;
const rings = [2, 4, 6, 8, 10];
// Room on each side for the longest axis labels.
const padX = 72;

export function RadarComparison() {
  const headingId = useId();
  const chartTitleId = useId();
  const chartDescId = useId();
  const [view, setView] = useState<View>("both");
  const [shown, setShown] = useState<string[]>(radarSeries.map((series) => series.id));
  const visible = radarSeries.filter((series) => shown.includes(series.id));

  function toggle(id: string) {
    setShown((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <section id="radar-comparison" aria-labelledby={headingId} className="space-y-5">
      <div>
        <p className="editorial-eyebrow text-accent">Compare design alternatives · charts</p>
        <h2 id={headingId} className="mt-2 font-display text-2xl">
          Radar chart or table?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Two fictional scanners, scored 0 to 10 across six secret categories. The radar shows the
          shape of each profile at a glance; the table gives the exact numbers. Plain SVG baseline for
          the MUI X radar candidate, with no chart library installed. Scores are made up.
        </p>
      </div>

      <div role="group" aria-label="Radar demo view" className="flex flex-wrap gap-2">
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

      <div role="group" aria-label="Scanners shown" className="flex flex-wrap gap-2">
        {radarSeries.map((series) => (
          <Button
            key={series.id}
            type="button"
            variant="outline"
            aria-pressed={shown.includes(series.id)}
            onClick={() => toggle(series.id)}
          >
            <svg aria-hidden="true" width="24" height="10" className="shrink-0">
              <line
                x1="0"
                y1="5"
                x2="24"
                y2="5"
                stroke={seriesStyle[series.id].stroke}
                strokeWidth="2.5"
                strokeDasharray={seriesStyle[series.id].dash}
              />
            </svg>
            {shown.includes(series.id) ? `Hide ${series.label}` : `Show ${series.label}`}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 rounded-xl border border-border bg-card p-4 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        {view !== "table" && (
          <figure className="min-w-0">
            <svg
              viewBox={`${-padX} -8 ${size + padX * 2} ${size + 16}`}
              role="img"
              aria-labelledby={`${chartTitleId} ${chartDescId}`}
              className="mx-auto h-auto w-full max-w-[24rem]"
            >
              <title id={chartTitleId}>Fictional scanner coverage radar</title>
              <desc id={chartDescId}>
                {visible.length
                  ? visible.map((series) => radarSummary(series, radarMetrics)).join(" ")
                  : "No scanners selected."}
              </desc>
              {rings.map((ring) => (
                <polygon
                  key={ring}
                  points={radarPolygon(radarMetrics.map(() => ring), radarMax, radius, center)}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
              ))}
              {radarMetrics.map((metric, index) => {
                const end = radarPoint(index, radarMetrics.length, radarMax, radarMax, radius, center);
                const label = radarPoint(index, radarMetrics.length, radarMax, radarMax, radius + 22, center);
                const anchor = Math.abs(label.x - center) < 4 ? "middle" : label.x > center ? "start" : "end";
                return (
                  <g key={metric}>
                    <line x1={center} y1={center} x2={end.x} y2={end.y} stroke="var(--border)" />
                    <text
                      x={label.x}
                      y={label.y}
                      textAnchor={anchor}
                      dominantBaseline="middle"
                      className="fill-current text-[14px]"
                    >
                      {metric}
                    </text>
                  </g>
                );
              })}
              {visible.map((series) => {
                const style = seriesStyle[series.id];
                return (
                  <g key={series.id}>
                    <polygon
                      points={radarPolygon(series.scores, radarMax, radius, center)}
                      fill={style.stroke}
                      fillOpacity="0.12"
                      stroke={style.stroke}
                      strokeWidth="2.5"
                      strokeDasharray={style.dash}
                    />
                    {series.scores.map((score, index) => {
                      const point = radarPoint(index, series.scores.length, score, radarMax, radius, center);
                      return style.marker === "circle" ? (
                        <circle key={index} cx={point.x} cy={point.y} r="3.5" fill={style.stroke} />
                      ) : (
                        <rect key={index} x={point.x - 3.5} y={point.y - 3.5} width="7" height="7" fill={style.stroke} />
                      );
                    })}
                  </g>
                );
              })}
            </svg>
            <figcaption className="mt-2 text-xs text-muted">
              Rings mark 2, 4, 6, 8 and 10. Solid line with circles: Scanner A. Dashed line with squares: Scanner B.
            </figcaption>
          </figure>
        )}

        {view !== "radar" && (
          <div
            role="region"
            aria-label="Exact scores, scroll horizontally when needed"
            tabIndex={0}
            className="min-w-0 max-w-full overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <table className="w-full min-w-[18rem] border-collapse text-left text-sm">
              <caption className="p-3 text-left text-xs text-muted">
                Fictional scores out of {radarMax}. Higher means more detectors in that category.
              </caption>
              <thead className="bg-surface-sage">
                <tr>
                  <th scope="col" className="p-3">Category</th>
                  {visible.map((series) => (
                    <th key={series.id} scope="col" className="p-3 text-right">{series.label}</th>
                  ))}
                  {visible.length === 2 && <th scope="col" className="p-3 text-right">Difference</th>}
                </tr>
              </thead>
              <tbody>
                {radarMetrics.map((metric, index) => (
                  <tr key={metric} className="border-t border-border">
                    <th scope="row" className="p-3 font-medium">{metric}</th>
                    {visible.map((series) => (
                      <td key={series.id} className="p-3 text-right tabular-nums">{series.scores[index]}</td>
                    ))}
                    {visible.length === 2 && (
                      <td className="p-3 text-right tabular-nums">
                        {visible[0].scores[index] - visible[1].scores[index] > 0 ? "+" : ""}
                        {visible[0].scores[index] - visible[1].scores[index]}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div role="status" aria-live="polite" className="space-y-1 text-sm">
        {visible.length ? (
          visible.map((series) => <p key={series.id}>{radarSummary(series, radarMetrics)}</p>)
        ) : (
          <p>No scanners selected. Choose one above to compare.</p>
        )}
      </div>

      <p className="max-w-2xl text-xs leading-5 text-muted">
        When to use it: a handful of profiles over the same five to eight scored dimensions. The filled
        area exaggerates differences and the axis order changes the shape, so keep the table and the
        source next to it. For precise ranking, the table alone is clearer.
      </p>
    </section>
  );
}
