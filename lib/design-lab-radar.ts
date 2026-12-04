/** Fictional coverage scores for the Design Lab radar demo. Not real scanner data. */
export const radarMetrics = [
  "Cloud keys",
  "Payment",
  "CI/CD tokens",
  "Databases",
  "Messaging",
  "AI providers",
] as const;

export type RadarSeries = {
  id: string;
  label: string;
  scores: readonly number[];
};

export const radarMax = 10;

export const radarSeries: readonly RadarSeries[] = [
  { id: "scanner-a", label: "Scanner A", scores: [9, 6, 8, 5, 7, 4] },
  { id: "scanner-b", label: "Scanner B", scores: [7, 8, 5, 7, 4, 8] },
];

/** Point on axis `index` of `count`, starting at 12 o'clock and going clockwise. */
export function radarPoint(
  index: number,
  count: number,
  value: number,
  max: number,
  radius: number,
  center: number,
) {
  const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
  const r = (Math.min(Math.max(value, 0), max) / max) * radius;
  return {
    x: Math.round((center + r * Math.cos(angle)) * 100) / 100,
    y: Math.round((center + r * Math.sin(angle)) * 100) / 100,
  };
}

export function radarPolygon(
  values: readonly number[],
  max: number,
  radius: number,
  center: number,
) {
  return values
    .map((value, index) => {
      const { x, y } = radarPoint(index, values.length, value, max, radius, center);
      return `${x},${y}`;
    })
    .join(" ");
}

/** One plain-language sentence per series, so the chart never carries meaning alone. */
export function radarSummary(series: RadarSeries, metrics: readonly string[]) {
  const ranked = series.scores
    .map((score, index) => ({ score, metric: metrics[index] }))
    .sort((a, b) => b.score - a.score);
  const top = ranked[0];
  const low = ranked[ranked.length - 1];
  return `${series.label} scores highest on ${top.metric} (${top.score} of ${radarMax}) and lowest on ${low.metric} (${low.score} of ${radarMax}).`;
}
