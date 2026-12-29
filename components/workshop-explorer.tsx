"use client";

import { useState } from "react";
import { WorkshopCar } from "./workshop-car";

const systems = [
  {
    name: "Suspension",
    detail:
      "Springs, dampers and control arms connect the wheels to the body and help the tires stay in contact with the road over bumps.",
    x: 59,
    y: 45,
    leader: "M59 45V62L76.5 87",
    outline: "M64.5 99L76.5 87L88.5 99M76.5 87v27M67 114h19",
  },
  {
    name: "Engine",
    detail:
      "The engine makes the power that moves the car. Oil reduces friction between moving parts, and the cooling system carries heat away.",
    x: 264,
    y: 45,
    leader: "M264 45v23l-12 22",
    outline: "M236 90h24l11 7v10h-39V97h4zM243 90v-5h11v5M241 98h16m-16 4h10",
  },
  {
    name: "Transmission",
    detail:
      "The transmission carries power from the engine toward the driven wheels and changes the relationship between engine speed and wheel speed.",
    x: 153,
    y: 149,
    leader: "M153 149v-21l20-16",
    outline: "M229 106h-25l-14-8h-20l-12 8 12 8h20l14-8M158 106h-41",
  },
  {
    name: "Braking",
    detail:
      "At a disc brake, pads squeeze a rotor that spins with the wheel. The friction slows the wheel and helps stop the car.",
    x: 278,
    y: 149,
    leader: "M278 149h-14l-17-22",
    outline:
      "M247.8 116.6a11 11 0 1 0-22 0 11 11 0 0 0 22 0ZM243 107.5l6 1 2 8-5 3",
  },
] as const;

export function WorkshopExplorer() {
  const [active, setActive] = useState(0);
  const selected = systems[active];

  return (
    <div className="min-w-0 rounded-xl border border-border bg-card p-3 sm:p-4">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-background">
        <WorkshopCar className="absolute inset-0 h-full w-full text-muted">
          <g fill="none" stroke="var(--border)" strokeWidth="1">
            <path d="M37 153H283M37 158H283" />
          </g>
          <g
            data-active-system={selected.name}
            fill="none"
            stroke="var(--accent)"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* The card-colored halo keeps the outline readable over the dark tires. */}
            <path d={selected.outline} stroke="var(--card)" strokeWidth="7" />
            <path d={selected.leader} stroke="var(--card)" strokeWidth="4" />
            <path d={selected.leader} strokeWidth="1.5" strokeDasharray="3 4" />
            <path d={selected.outline} strokeWidth="3" />
          </g>
        </WorkshopCar>
        {systems.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-label={`${index + 1}: Inspect ${item.name}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-input bg-card text-xs font-semibold hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
            style={{
              left: `${(item.x / 320) * 100}%`,
              top: `${(item.y / 180) * 100}%`,
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <div
        role="group"
        aria-label="Automotive learning topics"
        className="mt-3 grid grid-cols-2 gap-2"
      >
        {systems.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="flex min-h-11 items-center gap-2 rounded-md border border-input px-2 py-2 text-left text-sm font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-surface-dusk sm:px-3"
          >
            <span aria-hidden="true" className="font-mono text-xs text-muted">
              {index + 1}
            </span>
            {item.name}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 rounded-lg border border-border bg-background p-3"
      >
        <h3 className="text-base font-semibold">{selected.name}</h3>
        <p className="mt-1 text-sm leading-6 text-muted">{selected.detail}</p>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">
        Simplified side view. Component locations vary by vehicle.
      </p>
    </div>
  );
}
