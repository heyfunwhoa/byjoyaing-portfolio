/**
 * Personal Atlas data model (prototype, KRU-392).
 *
 * Public destinations are curated by hand and published only after owner approval.
 * `approvedDestinations` ships empty on purpose: an honest empty state beats
 * invented travel history. Private travel records stay in Joy Index.
 */
export type AtlasStatus = "visited" | "wish-list" | "revisit";

export type AtlasDestination = {
  id: string;
  /** Place name exactly as the owner approved it. */
  name: string;
  status: AtlasStatus;
  latitude: number;
  longitude: number;
  /** Optional one- or two-sentence note the owner wrote. */
  note?: string;
  /** Marks a Design Lab sample. Never set on approved data. */
  sample?: boolean;
};

export const atlasStatusLabel: Record<AtlasStatus, string> = {
  visited: "Visited",
  "wish-list": "On the wish list",
  revisit: "Want to revisit",
};

/** Owner-approved public destinations. Empty until the owner adds reviewed entries. */
export const approvedDestinations: AtlasDestination[] = [];

/**
 * Design Lab only: unnamed sample markers that show each marker state.
 * They sit at arbitrary coordinates and stand for no real place.
 */
export const atlasSampleMarkers: AtlasDestination[] = [
  {
    id: "sample-1",
    name: "Sample marker 1",
    status: "visited",
    latitude: 38,
    longitude: -96,
    sample: true,
    note: "Sample: a visited place shows a solid bronze marker.",
  },
  {
    id: "sample-2",
    name: "Sample marker 2",
    status: "revisit",
    latitude: 48,
    longitude: 8,
    sample: true,
    note: "Sample: a place to revisit shows a double ring.",
  },
  {
    id: "sample-3",
    name: "Sample marker 3",
    status: "wish-list",
    latitude: -14,
    longitude: -52,
    sample: true,
    note: "Sample: a wish-list place shows an outlined marker.",
  },
  {
    id: "sample-4",
    name: "Sample marker 4",
    status: "visited",
    latitude: 35,
    longitude: 136,
    sample: true,
    note: "Sample: another visited marker.",
  },
  {
    id: "sample-5",
    name: "Sample marker 5",
    status: "wish-list",
    latitude: -30,
    longitude: 145,
    sample: true,
    note: "Sample: another wish-list marker.",
  },
];

/** Equirectangular projection into a 360 × 180 SVG viewBox. Clamps out-of-range input. */
export function projectToAtlas(latitude: number, longitude: number) {
  const lat = Math.max(-90, Math.min(90, latitude));
  const lon = Math.max(-180, Math.min(180, longitude));
  return { x: lon + 180, y: 90 - lat };
}
