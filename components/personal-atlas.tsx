"use client";

import { ATLAS_VIEWBOX, worldCountries } from "@/lib/atlas-world";
import { atlasRegions, visitedPlaces } from "@/lib/atlas";
import { useState } from "react";

const byMapName = new Map(worldCountries.map((country) => [country.name, country]));
const visitedNames = new Set(visitedPlaces.map((place) => place.mapName));

/**
 * Personal Atlas map (KRU-403). The list of places is the primary, keyboard-operable
 * control; the map shows the same information and is hidden from assistive technology.
 * Only the selection colour transitions; reduced motion removes that.
 */
export function PersonalAtlas() {
  const [selected, setSelected] = useState<string | null>(null);
  const place = visitedPlaces.find((item) => item.label === selected) ?? null;

  return (
    <div data-personal-atlas>
      <figure className="rounded-xl border border-border bg-card p-3 sm:p-5">
        <svg
          viewBox={ATLAS_VIEWBOX}
          aria-hidden="true"
          focusable="false"
          className="h-auto w-full"
        >
          <g>
            {worldCountries.map((country) => {
              const visited = visitedNames.has(country.name);
              const active = place?.mapName === country.name;
              const shade = active ? "atlas-active" : visited ? "atlas-visited" : "";
              const select = visited ? () => setSelected(visitedPlaces.find((p) => p.mapName === country.name)!.label) : undefined;
              // Mainland-only countries (France) keep a neutral full outline, so overseas
              // territories are not shown as visited; only the main shape is shaded.
              if (visited && country.m) {
                return (
                  <g key={country.name}>
                    <path d={country.d} className="atlas-country" />
                    <path d={country.m} data-country={country.name} data-visited="" className={`atlas-country ${shade}`} onClick={select} />
                  </g>
                );
              }
              return (
                <path
                  key={country.name}
                  d={country.d}
                  data-country={country.name}
                  data-visited={visited ? "" : undefined}
                  className={`atlas-country ${shade}`}
                  onClick={select}
                />
              );
            })}
          </g>
          <g>
            {visitedPlaces.map((item) => {
              const country = byMapName.get(item.mapName);
              if (!country) return null;
              const active = item.label === selected;
              return (
                <g key={item.label}>
                  {active ? <circle cx={country.c[0]} cy={country.c[1]} r={9} className="atlas-ring" /> : null}
                  <circle
                    cx={country.c[0]}
                    cy={country.c[1]}
                    r={active ? 5 : 3.5}
                    className="atlas-marker"
                    onClick={() => setSelected(item.label)}
                  />
                </g>
              );
            })}
          </g>
        </svg>
        <figcaption className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block size-2.5 rounded-full bg-accent" />
            Visited ({visitedPlaces.length} countries)
          </span>
          <span>Country level only. Map: Natural Earth, public domain.</span>
        </figcaption>
      </figure>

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
                      className="atlas-chip min-h-11 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-6 text-sm text-muted">
        {place
          ? `${place.label}: visited, ${place.region}.${place.note ? ` ${place.note}` : ""}`
          : "Select a place to find it on the map."}
      </p>
    </div>
  );
}
