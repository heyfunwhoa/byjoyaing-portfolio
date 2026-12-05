/**
 * Personal Atlas places (KRU-403). Owner-approved list, country level only, supplied
 * 2026-12-02 (Cuba, Norway, Sweden and Denmark added the same day). No cities, dates, home location or current whereabouts. Want-to-visit and
 * revisit groups are not published until the owner supplies them; empty groups are omitted
 * rather than filled in.
 */
export type AtlasPlace = {
  /** Name as the owner wrote it. */
  label: string;
  /** Natural Earth country name used to shade the map. */
  mapName: string;
  region: "Asia" | "North America" | "Europe";
  /** The owner's own note about the place. Published only when the owner supplies it. */
  story?: string;
  /** How the place is drawn, when that differs from its label. */
  mapNote?: string;
};

export const visitedPlaces: readonly AtlasPlace[] = [
  { label: "Philippines", mapName: "Philippines", region: "Asia" },
  { label: "Japan", mapName: "Japan", region: "Asia" },
  { label: "Canada", mapName: "Canada", region: "North America" },
  { label: "Cuba", mapName: "Cuba", region: "North America" },
  { label: "Mexico", mapName: "Mexico", region: "North America" },
  { label: "Belgium", mapName: "Belgium", region: "Europe" },
  { label: "Denmark", mapName: "Denmark", region: "Europe" },
  { label: "England", mapName: "United Kingdom", region: "Europe", mapNote: "Shown on the map as the United Kingdom outline." },
  { label: "France", mapName: "France", region: "Europe" },
  { label: "Germany", mapName: "Germany", region: "Europe" },
  { label: "Norway", mapName: "Norway", region: "Europe" },
  { label: "Sweden", mapName: "Sweden", region: "Europe" },
  { label: "The Netherlands", mapName: "Netherlands", region: "Europe" },
  { label: "Switzerland", mapName: "Switzerland", region: "Europe" },
];

export const atlasRegions = ["Asia", "North America", "Europe"] as const;
