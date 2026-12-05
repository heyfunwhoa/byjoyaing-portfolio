"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { flowNodes, flows, nodeTotal, sankeyLayout } from "@/lib/design-lab-flows";

const width = 360;
const height = 260;
const nodeWidth = 12;
const padX = 100;
const layout = sankeyLayout(flowNodes, flows, { width, height, nodeWidth, gap: 18 });
const label = (id: string) => flowNodes.find((node) => node.id === id)!.label;

export function SankeyComparison() {
  const headingId = useId();
  const titleId = useId();
  const descId = useId();
  const [view, setView] = useState<"sankey" | "table">("sankey");
  const [focus, setFocus] = useState<string | null>(null);
  const related = (from: string, to: string) => !focus || focus === from || focus === to;
  const shown = flows.filter((flow) => related(flow.from, flow.to));
  const total = flows.reduce((sum, flow) => sum + flow.value, 0);

  const description = focus
    ? `${label(focus)}: ${nodeTotal(focus)} of ${total} opportunities. ` +
      shown
        .map((flow) => `${label(flow.from)} to ${label(flow.to)}: ${flow.value}.`)
        .join(" ")
    : `${total} fictional opportunities from three sources into three territories. Largest flow: ` +
      (() => {
        const top = [...flows].sort((a, b) => b.value - a.value)[0];
        return `${label(top.from)} to ${label(top.to)} (${top.value}).`;
      })();

  return (
    <section id="sankey-comparison" aria-labelledby={headingId} className="space-y-5">
      <div>
        <p className="editorial-eyebrow text-accent">Compare design alternatives · charts</p>
        <h2 id={headingId} className="mt-2 font-display text-2xl">
          Sankey flow or table?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Fictional sourced opportunities moving from partners and direct sales into territories. Band
          width is the count. Pick a source or territory to trace its flows. Plain SVG baseline for
          the MUI X Sankey candidate (a Pro feature). Numbers are made up.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <div role="group" aria-label="Sankey demo view" className="flex flex-wrap gap-2">
          {(["sankey", "table"] as const).map((option) => (
            <Button
              key={option}
              type="button"
              aria-pressed={view === option}
              variant={view === option ? "default" : "outline"}
              onClick={() => setView(option)}
            >
              {option === "sankey" ? "Sankey" : "Table"}
            </Button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Trace one source or territory" className="flex flex-wrap gap-2">
        {flowNodes.map((node) => (
          <Button
            key={node.id}
            type="button"
            variant="outline"
            aria-pressed={focus === node.id}
            onClick={() => setFocus((current) => (current === node.id ? null : node.id))}
          >
            {node.label}
          </Button>
        ))}
        <Button type="button" variant="outline" disabled={!focus} onClick={() => setFocus(null)}>
          Show all flows
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        {view === "sankey" ? (
          <svg
            viewBox={`${-padX} -10 ${width + padX * 2} ${height + 20}`}
            role="img"
            aria-labelledby={`${titleId} ${descId}`}
            className="mx-auto h-auto w-full max-w-[40rem]"
          >
            <title id={titleId}>Fictional partner-to-territory flow</title>
            <desc id={descId}>{description}</desc>
            {layout.links.map((link) => (
              <path
                key={`${link.flow.from}-${link.flow.to}`}
                d={link.path}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={link.width}
                strokeOpacity={related(link.flow.from, link.flow.to) ? 0.45 : 0.08}
              />
            ))}
            {flowNodes.map((node) => {
              const rect = layout.nodes[node.id];
              const isSource = node.side === "source";
              return (
                <g key={node.id} opacity={!focus || focus === node.id || shown.some((flow) => flow.from === node.id || flow.to === node.id) ? 1 : 0.35}>
                  <rect x={rect.x} y={rect.y} width={nodeWidth} height={rect.height} fill="var(--foreground)" rx="2" />
                  <text
                    x={isSource ? rect.x - 8 : rect.x + nodeWidth + 8}
                    y={rect.y + rect.height / 2}
                    textAnchor={isSource ? "end" : "start"}
                    dominantBaseline="middle"
                    className="fill-current text-[14px]"
                  >
                    {node.label} ({nodeTotal(node.id)})
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <div
            role="region"
            aria-label="Flows, scroll horizontally when needed"
            tabIndex={0}
            className="max-w-full overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <table className="w-full min-w-[18rem] border-collapse text-left text-sm">
              <caption className="p-3 text-left text-xs text-muted">
                Fictional opportunities by source and territory{focus ? `, filtered to ${label(focus)}` : ""}.
              </caption>
              <thead className="bg-surface-sage">
                <tr>
                  <th scope="col" className="p-3">From</th>
                  <th scope="col" className="p-3">To</th>
                  <th scope="col" className="p-3 text-right">Opportunities</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((flow) => (
                  <tr key={`${flow.from}-${flow.to}`} className="border-t border-border">
                    <td className="p-3">{label(flow.from)}</td>
                    <td className="p-3">{label(flow.to)}</td>
                    <td className="p-3 text-right tabular-nums">{flow.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p role="status" aria-live="polite" className="text-sm">{description}</p>

      <p className="max-w-2xl text-xs leading-5 text-muted">
        When to use it: showing where volume goes between two or three stages, such as partner to
        territory. With many nodes the bands tangle; past about eight links, a table or matrix reads
        better. Exact values must stay one click away.
      </p>
    </section>
  );
}
