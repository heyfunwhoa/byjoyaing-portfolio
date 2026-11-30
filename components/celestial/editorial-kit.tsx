import type { ReactNode } from "react";

/**
 * Warm-celestial editorial kit (KRU-392). Server components, brand tokens only.
 * Decorative rings and nodes are aria-hidden and never carry meaning.
 */

/** Section opener. The orbit cue is reserved for occasional editorial labels, per the brand guide. */
export function OrbitSectionHeader({
  id,
  label,
  title,
  intro,
}: {
  id: string;
  label?: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <header className="max-w-2xl">
      {label ? (
        <p className="orbital-section-label editorial-eyebrow text-accent">
          {label}
        </p>
      ) : null}
      <h2
        id={id}
        className="mt-2 font-display text-3xl tracking-tight text-balance"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 text-base leading-7 text-pretty text-muted">
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** An authored reflection or principle, with attribution. Not for testimonials. */
export function PullNote({
  children,
  source,
}: {
  children: ReactNode;
  source?: string;
}) {
  return (
    <figure className="relative max-w-2xl py-2 pl-10">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="absolute top-3 left-0 size-6 text-accent"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="44 20"
        />
        <circle cx="20.5" cy="7" r="1.6" fill="currentColor" />
      </svg>
      <blockquote className="font-display text-2xl leading-snug tracking-tight text-balance">
        {children}
      </blockquote>
      {source ? (
        <figcaption className="mt-3 text-sm text-muted">{source}</figcaption>
      ) : null}
    </figure>
  );
}

/** Midnight panel for one featured moment per page. Light bronze accents for contrast on dark. */
export function MidnightPanel({
  labelledBy,
  children,
}: {
  labelledBy: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className="editorial-dark relative isolate overflow-hidden rounded-2xl border border-surface-dark-accent/30 px-6 py-8 sm:px-10 sm:py-10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-16 -bottom-20 -z-10 size-72 text-surface-dark-accent sm:size-96"
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.35"
        />
        <circle
          cx="100"
          cy="100"
          r="66"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="1.5 3"
          opacity="0.35"
        />
        <circle cx="34" cy="62" r="2" fill="currentColor" opacity="0.8" />
        <circle cx="160" cy="44" r="1.4" fill="currentColor" opacity="0.6" />
      </svg>
      {children}
    </section>
  );
}

/**
 * Evidence callout: what I did, what can be shown, and the limits.
 * Built for the Integrity principle: individual contribution and uncertainty stated plainly.
 */
export function EvidenceCallout({
  title,
  contribution,
  evidence,
  limits,
}: {
  title: string;
  contribution: ReactNode;
  evidence: ReactNode;
  limits: ReactNode;
}) {
  const rows: [string, ReactNode][] = [
    ["My part", contribution],
    ["What you can check", evidence],
    ["Limits", limits],
  ];
  return (
    <aside
      aria-label={title}
      className="max-w-2xl rounded-xl border border-border bg-card"
    >
      <p className="border-b border-border px-5 py-3 text-sm font-semibold">
        {title}
      </p>
      <dl className="divide-y divide-border">
        {rows.map(([term, detail]) => (
          <div
            key={term}
            className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
          >
            <dt className="text-sm font-medium text-accent">{term}</dt>
            <dd className="text-sm leading-6 text-pretty">{detail}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export type Milestone = { when: string; title: string; note?: string };

/**
 * Milestones as an orbit path: horizontal from 1024px, vertical below.
 * The ordered list carries the sequence; line and nodes are decorative.
 */
export function MilestoneTimeline({
  label,
  milestones,
}: {
  label: string;
  milestones: Milestone[];
}) {
  if (!milestones.length) {
    return <p className="text-sm text-muted">No milestones published yet.</p>;
  }
  return (
    <ol
      aria-label={label}
      className="relative grid gap-6 lg:auto-cols-fr lg:grid-flow-col lg:gap-4"
    >
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-[0.3125rem] w-px bg-border lg:top-[0.3125rem] lg:right-2 lg:bottom-auto lg:left-2 lg:h-px lg:w-auto"
      />
      {milestones.map((milestone, index) => (
        <li
          key={`${milestone.when}-${milestone.title}`}
          className="relative pl-7 lg:pt-7 lg:pl-0"
        >
          <span
            aria-hidden="true"
            className={`absolute top-0 left-0 size-2.5 rounded-full border border-accent ${
              index === milestones.length - 1 ? "bg-accent" : "bg-background"
            }`}
          />
          <p className="text-sm font-medium text-accent tabular-nums">
            {milestone.when}
          </p>
          <p className="mt-1 leading-snug font-semibold text-balance">
            {milestone.title}
          </p>
          {milestone.note ? (
            <p className="mt-1 text-sm leading-6 text-pretty text-muted">
              {milestone.note}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export type CabinetItem = {
  title: string;
  kind: "Reading" | "Making" | "Exploring" | "Learning";
  note: string;
};

const drawerSurface: Record<CabinetItem["kind"], string> = {
  Reading: "bg-surface-clay",
  Making: "bg-surface-mist",
  Exploring: "bg-surface-dusk",
  Learning: "bg-surface-sage",
};

/** Curiosity cabinet: small drawers of interests. Kind is always written, never color-only. */
export function CuriosityCabinet({
  label,
  items,
}: {
  label: string;
  items: CabinetItem[];
}) {
  if (!items.length) {
    return <p className="text-sm text-muted">Nothing in the cabinet yet.</p>;
  }
  return (
    <ul aria-label={label} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.title}
          className={`rounded-xl p-4 ${drawerSurface[item.kind]}`}
        >
          <p className="text-xs font-semibold text-foreground/80">
            {item.kind}
          </p>
          <p className="mt-2 leading-snug font-semibold">{item.title}</p>
          <p className="mt-1 text-sm leading-6 text-pretty text-muted">
            {item.note}
          </p>
        </li>
      ))}
    </ul>
  );
}
