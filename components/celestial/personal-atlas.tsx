"use client";

import { useRef, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  atlasStatusLabel,
  projectToAtlas,
  type AtlasDestination,
  type AtlasStatus,
} from "@/lib/atlas";

/**
 * Personal Atlas prototype (KRU-392).
 * Ivory canvas with a fine graticule. Country boundaries wait on a reviewed geometry source.
 * The destination list is the keyboard and screen-reader path; the map mirrors it.
 */

function Marker({
  status,
  x,
  y,
  active,
}: {
  status: AtlasStatus;
  x: number;
  y: number;
  active?: boolean;
}) {
  const r = active ? 5 : 4;
  if (status === "visited") {
    return (
      <circle
        cx={x}
        cy={y}
        r={r}
        className="fill-accent stroke-background"
        strokeWidth={1}
      />
    );
  }
  if (status === "revisit") {
    return (
      <g>
        <circle
          cx={x}
          cy={y}
          r={r + 2.2}
          fill="none"
          className="stroke-accent"
          strokeWidth={0.9}
        />
        <circle cx={x} cy={y} r={r - 0.6} className="fill-accent" />
      </g>
    );
  }
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r + 0.6}
        className="fill-background stroke-foreground"
        strokeWidth={1.4}
      />
      <circle
        cx={x}
        cy={y}
        r={r - 0.6}
        fill="none"
        className="stroke-celestial-accent"
        strokeWidth={1.4}
      />
    </g>
  );
}

function LegendSymbol({ status }: { status: AtlasStatus }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className="size-4 shrink-0">
      <Marker status={status} x={9} y={9} />
    </svg>
  );
}

export function PersonalAtlas({
  destinations,
  caption,
}: {
  destinations: AtlasDestination[];
  caption: string;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Radix returns focus to a SheetTrigger; the list buttons open the sheet directly, so return focus here.
  const returnFocusTo = useRef<HTMLButtonElement | null>(null);
  const selected =
    destinations.find((destination) => destination.id === selectedId) ?? null;
  const statuses: AtlasStatus[] = ["visited", "revisit", "wish-list"];

  const parallels = [-60, -30, 0, 30, 60];
  const meridians = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150];

  return (
    <figure className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="min-w-0">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <svg
            role="img"
            aria-label={`${caption}. ${destinations.length} places shown. Use the list to explore them.`}
            viewBox="-6 -6 372 192"
            className="block h-auto w-full"
          >
            <rect x={0} y={0} width={360} height={180} className="fill-card" />
            {parallels.map((lat) => (
              <line
                key={`p${lat}`}
                x1={0}
                x2={360}
                y1={90 - lat}
                y2={90 - lat}
                className="stroke-border"
                strokeWidth={lat === 0 ? 0.7 : 0.35}
                strokeDasharray={lat === 0 ? undefined : "1 2.5"}
              />
            ))}
            {meridians.map((lon) => (
              <line
                key={`m${lon}`}
                y1={0}
                y2={180}
                x1={lon + 180}
                x2={lon + 180}
                className="stroke-border"
                strokeWidth={lon === 0 ? 0.7 : 0.35}
                strokeDasharray={lon === 0 ? undefined : "1 2.5"}
              />
            ))}
            <rect
              x={0}
              y={0}
              width={360}
              height={180}
              fill="none"
              className="stroke-border"
              strokeWidth={0.6}
            />
            {destinations.map((destination) => {
              const { x, y } = projectToAtlas(
                destination.latitude,
                destination.longitude,
              );
              return (
                <g
                  key={destination.id}
                  aria-hidden="true"
                  className="cursor-pointer"
                  onClick={() => setSelectedId(destination.id)}
                >
                  <circle cx={x} cy={y} r={9} fill="transparent" />
                  <Marker
                    status={destination.status}
                    x={x}
                    y={y}
                    active={destination.id === selectedId}
                  />
                </g>
              );
            })}
          </svg>
          {!destinations.length ? (
            <p className="border-t border-border px-5 py-4 text-sm text-muted">
              No places published yet. Destinations appear here once
              they&apos;re reviewed and approved.
            </p>
          ) : null}
        </div>
        <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
      </div>

      <div className="grid content-start gap-5">
        <div>
          <p className="text-sm font-semibold">Legend</p>
          <ul className="mt-2 grid gap-2 text-sm">
            {statuses.map((status) => (
              <li key={status} className="flex items-center gap-2.5">
                <LegendSymbol status={status} />
                {atlasStatusLabel[status]}
              </li>
            ))}
          </ul>
        </div>

        {destinations.length ? (
          <div>
            <p className="text-sm font-semibold">Places</p>
            <ul className="mt-2 grid gap-1">
              {destinations.map((destination) => (
                <li key={destination.id}>
                  <button
                    type="button"
                    onClick={(event) => {
                      returnFocusTo.current = event.currentTarget;
                      setSelectedId(destination.id);
                    }}
                    aria-haspopup="dialog"
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2 text-left text-sm hover:bg-surface-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <LegendSymbol status={destination.status} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">
                        {destination.name}
                      </span>
                      <span className="block text-xs text-muted">
                        {atlasStatusLabel[destination.status]}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <Sheet
        open={selected !== null}
        onOpenChange={(open) => (open ? null : setSelectedId(null))}
      >
        <SheetContent
          side="right"
          className="bg-background"
          onCloseAutoFocus={(event) => {
            if (returnFocusTo.current) {
              event.preventDefault();
              returnFocusTo.current.focus();
            }
          }}
        >
          {selected ? (
            <SheetHeader>
              <p className="flex items-center gap-2 text-sm text-accent">
                <LegendSymbol status={selected.status} />
                {atlasStatusLabel[selected.status]}
              </p>
              <SheetTitle className="text-2xl">{selected.name}</SheetTitle>
              <SheetDescription className="text-base leading-7">
                {selected.note ?? "No note yet."}
              </SheetDescription>
              {selected.sample ? (
                <p className="mt-2 text-xs text-muted">
                  Design Lab sample. Not a real destination.
                </p>
              ) : null}
            </SheetHeader>
          ) : null}
        </SheetContent>
      </Sheet>
    </figure>
  );
}
