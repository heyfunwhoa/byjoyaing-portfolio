"use client";

import Link from "next/link";
import styles from "./capability-orbit.module.css";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { dealTableArt } from "@/lib/deal-table-art";
import { nextPillarIndex, orbitCenter, orbitPillars, type EvidenceSource, type OrbitLink } from "@/lib/capability-orbit";

/** Where each role sits on the table, as percentages of the square stage. */
const seats = [
  { left: 50, top: 21, line: { x: 50, y: 31 }, art: "w-[40%]" },
  { left: 22, top: 70, line: { x: 30, y: 63 }, art: "w-[31%]" },
  { left: 78, top: 70, line: { x: 70, y: 63 }, art: "w-[31%]" },
];

const sourceLabel: Record<EvidenceSource, string> = {
  employer: "Employer work",
  independent: "Independent project",
};

type OrbitSelection = "center" | number;

function DiveLinks({ links }: { links: readonly OrbitLink[] }) {
  return (
    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="card-lift flex min-h-12 flex-col justify-center rounded-lg border border-border bg-background px-4 py-3 hover:border-accent"
          >
            <span className="text-xs text-muted">{link.collection}</span>
            <span className="mt-1 text-sm font-semibold text-accent">{link.label} →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SeatArt({ id }: { id: keyof typeof dealTableArt }) {
  const art = dealTableArt[id];
  return (
    <svg aria-hidden="true" viewBox={art.vb} className="block h-auto w-full">
      <path fillRule="evenodd" className={styles.ink} d={art.ink} />
      <path fillRule="evenodd" className={styles.paper} d={art.paper} />
      {art.clay ? <path fillRule="evenodd" className={styles.clay} d={art.clay} /> : null}
      <path fillRule="evenodd" className={styles.bronze} d={art.bronze} />
    </svg>
  );
}

export function CapabilityOrbit() {
  const [selected, setSelected] = useState<OrbitSelection>("center");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const pillarIndex = typeof selected === "number" ? selected : null;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = pillarIndex ?? 0;
    const next = nextPillarIndex(current, event.key, orbitPillars.length);
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start">
      <div className="relative overflow-hidden rounded-2xl bg-surface-dark p-6 text-surface-dark-ink [--ring:var(--surface-dark-accent)]">
        <div className="relative mx-auto aspect-square w-full max-w-[24rem]">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
            <circle cx="50" cy="50" r="49" fill="none" stroke="var(--surface-dark-ink)" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="45.5" className={styles.table} />
            <circle cx="84.6" cy="15.4" r="1.9" fill="var(--surface-dark-accent)" />
            {seats.map((seat, index) => (
              <line
                key={index}
                x1="50"
                y1="50"
                x2={seat.line.x}
                y2={seat.line.y}
                strokeWidth={pillarIndex === index ? 1.4 : 0.7}
                pathLength={1}
                className={pillarIndex === index ? styles.connection : undefined}
                stroke="var(--surface-dark-ink)"
              />
            ))}
          </svg>

          <button
            type="button"
            aria-pressed={selected === "center"}
            aria-controls={`${baseId}-panel-center`}
            onClick={() => setSelected("center")}
            className={`${styles.node} absolute top-1/2 left-1/2 z-10 flex aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface-dark p-1 text-center text-xs leading-tight font-semibold sm:text-sm ${
              selected === "center" ? "bg-surface-dark-ink text-surface-dark" : "bg-surface-dark text-surface-dark-ink"
            }`}
          >
            {orbitCenter.label}
          </button>

          <div role="tablist" aria-label="Capabilities around enterprise selling" onKeyDown={onKeyDown}>
            {orbitPillars.map((pillar, index) => {
              const active = pillarIndex === index;
              return (
                <button
                  key={pillar.id}
                  ref={(element) => {
                    tabs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${pillar.id}`}
                  aria-controls={`${baseId}-panel-${pillar.id}`}
                  aria-selected={active}
                  tabIndex={active || (pillarIndex === null && index === 0) ? 0 : -1}
                  onClick={() => setSelected(index)}
                  style={{ left: `${seats[index].left}%`, top: `${seats[index].top}%` }}
                  className={`${styles.seat} ${pillarIndex !== null && !active ? styles.quiet : ""} ${seats[index].art} absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-lg`}
                >
                  <SeatArt id={pillar.id} />
                  <span
                    className={`${styles.label} relative -mt-1 inline-flex min-h-8 items-center rounded-full border px-3 text-xs font-semibold whitespace-nowrap sm:text-sm ${
                      active
                        ? "border-surface-dark bg-surface-dark-ink text-surface-dark"
                        : "border-surface-dark-ink/60 bg-surface-dark text-surface-dark-ink"
                    }`}
                  >
                    {pillar.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="relative mt-6 text-sm leading-6 text-surface-dark-ink">
          Select the center or a role to see the evidence around it.
        </p>
      </div>

      <section
        aria-label="Enterprise selling overview"
        id={`${baseId}-panel-center`}
        hidden={selected !== "center"}
        className={`${styles.panel} editorial-panel bg-card p-6 sm:p-8`}
      >
        <p className="editorial-eyebrow text-accent">The work at the center</p>
        <h3 className="mt-2 font-display text-2xl tracking-tight">{orbitCenter.label}</h3>
        <p className="mt-3 max-w-xl text-base leading-7 text-muted">{orbitCenter.summary}</p>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{orbitCenter.detail}</p>
        <DiveLinks links={orbitCenter.links} />
      </section>

      {orbitPillars.map((pillar, index) => (
        <section
          key={pillar.id}
          role="tabpanel"
          id={`${baseId}-panel-${pillar.id}`}
          aria-labelledby={`${baseId}-tab-${pillar.id}`}
          hidden={pillarIndex !== index}
          className={`${styles.panel} editorial-panel bg-card p-6 sm:p-8`}
        >
          <p className="editorial-eyebrow text-accent">Around enterprise selling</p>
          <h3 className="mt-2 font-display text-2xl tracking-tight">{pillar.label}</h3>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted">{pillar.summary}</p>

          <h4 className="mt-6 text-sm font-semibold">Evidence</h4>
          <ul className="mt-3 flex flex-col gap-3">
            {pillar.evidence.map((item) => (
              <li key={item.text} className="border-t border-border pt-3">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    item.source === "independent" ? "bg-surface-sage" : "border border-border"
                  }`}
                >
                  {sourceLabel[item.source]}
                </span>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
          {pillar.boundary ? <p className="mt-4 text-sm leading-6 text-muted">{pillar.boundary}</p> : null}

          <DiveLinks links={pillar.links} />
        </section>
      ))}
    </div>
  );
}
