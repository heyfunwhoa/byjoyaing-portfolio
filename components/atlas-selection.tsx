"use client";

import { atlasRegions, visitedPlaces } from "@/lib/atlas";
import { useState, type MouseEvent, type ReactNode } from "react";

/**
 * Selection state for the Personal Atlas (KRU-403). The maps arrive as server-rendered
 * children, so their geometry never ships in the JavaScript bundle; highlighting is done
 * in CSS from the data-selected attribute. The region list is the keyboard control.
 */
export function AtlasSelection({ maps }: { maps: ReactNode }) {
  const [selected, setSelected] = useState<string | null>(null);
  const place = visitedPlaces.find((item) => item.label === selected) ?? null;

  // Pointer convenience: clicking a shaded country or marker selects it. The list is the
  // accessible equivalent, so the maps stay aria-hidden.
  function selectFromMap(event: MouseEvent<HTMLDivElement>) {
    const target = (event.target as Element).closest("[data-place]");
    const label = target?.getAttribute("data-place");
    if (label) setSelected(label);
  }

  return (
    <div data-personal-atlas data-selected={place?.label ?? ""}>
      <div onClick={selectFromMap}>{maps}</div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {atlasRegions.map((region) => (
          <section key={region} aria-labelledby={`atlas-${region}`}>
            <h2 id={`atlas-${region}`} className="text-sm font-semibold">
              {region}
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {visitedPlaces
                .filter((item) => item.region === region)
                .map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-pressed={item.label === selected}
                      onClick={() => setSelected(item.label === selected ? null : item.label)}
                      className="min-h-11 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-12 text-sm leading-6">
        {place ? (
          <>
            <p className="font-medium">
              {place.label}: visited, {place.region}.
            </p>
            {place.story ? <p className="mt-1 max-w-2xl">{place.story}</p> : null}
            {place.mapNote ? <p className="mt-1 text-muted">{place.mapNote}</p> : null}
          </>
        ) : (
          <p className="text-muted">Select a place to find it on the map.</p>
        )}
      </div>
    </div>
  );
}
