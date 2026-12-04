import {
  gtmRevenueWorkflows,
  projectActions,
  walkthroughAction,
} from "@/lib/project-presentation";
import { Calculator, Funnel, Map as MapIcon } from "lucide-react";
import Link from "next/link";
import { SampleDataNote } from "@/components/sample-data-note";

const workflowIcons = {
  "revenue-planning-simulator": Calculator,
  "gtm-operating-plan": MapIcon,
  "revenue-intelligence": Funnel,
} as const;

/**
 * One system story for the three public revenue write-ups.
 * The separate planner is not linked because this site has no public demo for it.
 */
export function GtmRevenueSystem({ current }: { current?: string }) {
  return (
    <section aria-labelledby="gtm-revenue-os-title" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="editorial-eyebrow text-accent">One system</p>
      <h2 id="gtm-revenue-os-title" className="mt-2 font-display text-3xl tracking-tight">
        GTM Revenue OS
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Planning, coverage, and pipeline review for one fictional company.
      </p>
      <SampleDataNote className="mt-2">The figures are planning fixtures, not results.</SampleDataNote>
      <ul className="revenue-os-flow mt-5 grid gap-3 md:grid-cols-3">
        {gtmRevenueWorkflows.map((workflow) => {
          const action = projectActions[workflow.slug];
          const here = workflow.slug === current;
          const Icon = workflowIcons[workflow.slug];
          return (
            <li
              key={workflow.slug}
              className={`relative rounded-xl border bg-background p-4 ${here ? "border-accent" : "border-border"}`}
            >
              <p className="flex items-center gap-2 text-xs font-medium text-muted">
                <Icon aria-hidden="true" focusable="false" className="size-4 shrink-0" strokeWidth={1.75} />
                {workflow.name}
              </p>
              <p className="mt-2 text-sm leading-6">{workflow.detail}</p>
              {here ? (
                <p className="mt-3 text-sm font-medium">You are on this workflow.</p>
              ) : (
                <Link
                  href={action.href}
                  className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
                >
                  {action.label}
                  <span className="sr-only">: {workflow.name}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
        The planner is a separate app. These pages explain the decisions.
      </p>
      <Link
        href={walkthroughAction.href}
        className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
      >
        {walkthroughAction.label}
      </Link>
    </section>
  );
}
