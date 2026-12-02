import { AtlasSelection } from "@/components/atlas-selection";
import Image from "next/image";
import { EUROPE_VIEWBOX, europeCountries } from "@/lib/atlas-europe";
import { ATLAS_VIEWBOX, worldCountries } from "@/lib/atlas-world";
import { visitedPlaces, type AtlasPlace } from "@/lib/atlas";

type Shape = { name: string; d: string; c: readonly [number, number]; m?: string };

const placeFor = new Map(visitedPlaces.map((place) => [place.mapName, place]));

/**
 * Personal Atlas (KRU-403). Server component: the full outlines are cached static images and only visited
 * countries are drawn inline, so the page stays small. Both maps are aria-hidden; the region list in AtlasSelection carries the same information. Selection
 * highlight rules are generated per approved place, so no geometry ships as JavaScript.
 */
function MapSvg({ shapes, viewBox, label, markerSize }: { shapes: readonly Shape[]; viewBox: string; label: string; markerSize: number }) {
  const visited = shapes.filter((shape) => placeFor.has(shape.name));
  const [, , width, height] = viewBox.split(" ").map(Number);
  return (
    <div className="relative w-full" style={{ aspectRatio: `${width} / ${height}` }} data-atlas-map={label}>
      {/* Full outlines are cached static files (scripts/atlas-base-maps.mjs), one per theme. */}
      <Image src={`/atlas/${label}-light.svg`} alt="" aria-hidden="true" width={width} height={height} unoptimized className="page-art-light absolute inset-0 h-full w-full" />
      <Image src={`/atlas/${label}-dark.svg`} alt="" aria-hidden="true" width={width} height={height} unoptimized className="page-art-dark absolute inset-0 h-full w-full" />
      <svg viewBox={viewBox} aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
        <g>
          {visited.map((shape) => {
            const place = placeFor.get(shape.name) as AtlasPlace;
            // Mainland-only countries (France, Norway) shade just the main shape.
            return (
              <path key={shape.name} d={shape.m ?? shape.d} data-country={shape.name} data-place={place.label} data-visited="" className="atlas-country atlas-visited" />
            );
          })}
        </g>
        <g>
          {visited.map((shape) => {
            const place = placeFor.get(shape.name) as AtlasPlace;
            return (
              <g key={shape.name} data-marker={place.label}>
                <circle cx={shape.c[0]} cy={shape.c[1]} r={markerSize * 2.6} className="atlas-ring" />
                <circle cx={shape.c[0]} cy={shape.c[1]} r={markerSize} data-place={place.label} className="atlas-marker" />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

const selectionCss = visitedPlaces
  .map((place) => {
    const sel = `[data-personal-atlas][data-selected="${place.label}"]`;
    return `${sel} [data-place="${place.label}"].atlas-country{fill:var(--accent)}${sel} [data-marker="${place.label}"] .atlas-ring{display:inline}`;
  })
  .join("");

export function PersonalAtlas() {
  const maps = (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <figure className="rounded-xl border border-border bg-card p-3 sm:p-5">
        <MapSvg shapes={worldCountries} viewBox={ATLAS_VIEWBOX} label="world" markerSize={3.5} />
        <figcaption className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block size-2.5 rounded-full bg-accent" />
            Visited ({visitedPlaces.length} countries)
          </span>
          <span>Country level only.</span>
        </figcaption>
      </figure>
      <figure className="rounded-xl border border-border bg-card p-3 sm:p-5">
        <MapSvg shapes={europeCountries} viewBox={EUROPE_VIEWBOX} label="europe" markerSize={4} />
        <figcaption className="mt-3 text-xs text-muted">
          Europe, closer. Maps: Natural Earth, public domain.
        </figcaption>
      </figure>
    </div>
  );
  return (
    <>
      <style>{selectionCss}</style>
      <AtlasSelection maps={maps} />
    </>
  );
}
