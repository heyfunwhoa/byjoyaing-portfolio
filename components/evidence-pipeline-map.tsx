"use client";

import { pipelineOutcomes, pipelineSteps, type PipelineOutcome } from "@/lib/account-signal/map";
import { useState } from "react";

const REPO = "https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/";
const outcomeIds = Object.keys(pipelineOutcomes) as PipelineOutcome[];
const labelFor = (id: string) =>
  pipelineSteps.find((step) => step.id === id)?.label ??
  pipelineOutcomes[id as PipelineOutcome]?.split(":")[0] ??
  id;

/**
 * Selectable map of the implemented evidence pipeline (KRU-402). Adopted from the Design Lab
 * "Systems connections" prototype. Selecting a step outlines the steps and outcomes it leads
 * to; the panel explains it and links to the code. No constant animation: only the selection
 * styling transitions, and reduced motion removes that.
 */
export function EvidencePipelineMap() {
  const [selectedId, setSelectedId] = useState(pipelineSteps[0].id);
  const selected = pipelineSteps.find((step) => step.id === selectedId) ?? pipelineSteps[0];
  const targets = new Set(selected.next.map((link) => link.to));

  const stateClass = (id: string) =>
    id === selectedId
      ? "border-accent bg-accent text-accent-foreground"
      : targets.has(id)
        ? "border-accent border-dashed bg-card"
        : "border-border bg-card";

  return (
    <section aria-labelledby="pipeline-map-title" className="mt-8" data-pipeline-map>
      <h3 id="pipeline-map-title" className="font-display text-xl">
        How the pipeline connects
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Built and tested in this site&apos;s code. Select a step to see what it does and where it
        leads. A dashed outline marks where it can go next.
      </p>
      <ol aria-label="Pipeline steps" className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
        {pipelineSteps.map((step, index) => (
          <li key={step.id} className="min-w-0">
            <button
              type="button"
              aria-pressed={step.id === selectedId}
              data-step={step.id}
              data-next={targets.has(step.id) ? "" : undefined}
              onClick={() => setSelectedId(step.id)}
              className={`pipeline-node flex min-h-11 w-full items-start gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium ${stateClass(step.id)}`}
            >
              <span aria-hidden="true" className="font-mono text-xs opacity-80">
                {index + 1}
              </span>
              <span>{step.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <ul aria-label="Possible outcomes" className="mt-3 flex flex-wrap gap-2">
        {outcomeIds.map((id) => (
          <li
            key={id}
            data-outcome={id}
            data-next={targets.has(id) ? "" : undefined}
            className={`pipeline-node rounded-full border px-3 py-1 text-xs font-medium ${stateClass(id)}`}
          >
            {labelFor(id)}
          </li>
        ))}
      </ul>
      <div
        role="region"
        aria-live="polite"
        aria-label="Selected step"
        className="mt-4 rounded-xl border border-border bg-background p-4 sm:p-5"
      >
        <p className="text-xs font-medium text-muted">
          Step {pipelineSteps.indexOf(selected) + 1} of {pipelineSteps.length}
        </p>
        <h4 className="mt-1 font-semibold">{selected.label}</h4>
        <p className="mt-2 max-w-2xl text-sm leading-6">{selected.does}</p>
        <p className="mt-3 text-sm font-semibold">Leads to</p>
        <ul className="mt-1 space-y-1 text-sm leading-6 text-muted">
          {selected.next.map((link) => (
            <li key={link.to}>
              <span className="font-medium text-foreground">{labelFor(link.to)}</span>: {link.when}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm">
          In the code:{" "}
          <a
            href={REPO + selected.file}
            className="inline-flex min-h-11 items-center font-mono text-xs text-accent underline underline-offset-4"
          >
            {selected.file} · {selected.fn}
          </a>
        </p>
      </div>
      <p className="mt-3 max-w-2xl text-xs leading-5 text-muted">
        Outcomes: {outcomeIds.map((id) => pipelineOutcomes[id]).join(" ")}
      </p>
    </section>
  );
}
