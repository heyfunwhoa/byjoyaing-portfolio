/** Fictional data and layout math for the Design Lab funnel and Sankey demos. Not real pipeline or partner data. */

export type FunnelStage = { id: string; label: string; count: number };

export const funnelStages: readonly FunnelStage[] = [
  { id: "target", label: "Target accounts", count: 120 },
  { id: "engaged", label: "Engaged", count: 64 },
  { id: "discovery", label: "Discovery call", count: 30 },
  { id: "evaluation", label: "Evaluation", count: 14 },
  { id: "won", label: "Closed won", count: 5 },
];

/** Percentage of the previous stage that made it to this one, rounded to a whole number. First stage is null. */
export function stepConversion(stages: readonly FunnelStage[]) {
  return stages.map((stage, index) =>
    index === 0 || stages[index - 1].count === 0
      ? null
      : Math.round((stage.count / stages[index - 1].count) * 100),
  );
}

export function biggestDrop(stages: readonly FunnelStage[]) {
  let worst = { from: stages[0], to: stages[1], lost: -1 };
  for (let index = 1; index < stages.length; index += 1) {
    const lost = stages[index - 1].count - stages[index].count;
    if (lost > worst.lost) worst = { from: stages[index - 1], to: stages[index], lost };
  }
  return worst;
}

export function funnelSummary(stages: readonly FunnelStage[]) {
  const first = stages[0];
  const last = stages[stages.length - 1];
  const overall = first.count ? Math.round((last.count / first.count) * 1000) / 10 : 0;
  const drop = biggestDrop(stages);
  return `${last.count} of ${first.count} ${first.label.toLowerCase()} reached ${last.label.toLowerCase()} (${overall}%). The biggest drop is ${drop.from.label} to ${drop.to.label}: ${drop.lost} lost.`;
}

export type FlowNode = { id: string; label: string; side: "source" | "target" };
export type Flow = { from: string; to: string; value: number };

export const flowNodes: readonly FlowNode[] = [
  { id: "partner-a", label: "Partner A", side: "source" },
  { id: "partner-b", label: "Partner B", side: "source" },
  { id: "direct", label: "Direct", side: "source" },
  { id: "central", label: "Central", side: "target" },
  { id: "east", label: "East", side: "target" },
  { id: "west", label: "West", side: "target" },
];

/** Fictional sourced opportunities per partner and territory. */
export const flows: readonly Flow[] = [
  { from: "partner-a", to: "central", value: 12 },
  { from: "partner-a", to: "east", value: 6 },
  { from: "partner-b", to: "east", value: 9 },
  { from: "partner-b", to: "west", value: 4 },
  { from: "direct", to: "central", value: 5 },
  { from: "direct", to: "west", value: 10 },
];

export function nodeTotal(id: string, list: readonly Flow[] = flows) {
  return list.reduce((sum, flow) => (flow.from === id || flow.to === id ? sum + flow.value : sum), 0);
}

type Rect = { x: number; y: number; height: number };
export type SankeyLayout = {
  nodes: Record<string, Rect>;
  links: { flow: Flow; path: string; width: number }[];
};

/**
 * Two-column layout: sources on the left, targets on the right. Node height is proportional to its
 * total; links stack inside each node in list order so bands never cross inside a node.
 */
export function sankeyLayout(
  nodes: readonly FlowNode[],
  list: readonly Flow[],
  options: { width: number; height: number; nodeWidth: number; gap: number },
): SankeyLayout {
  const { width, height, nodeWidth, gap } = options;
  const columns = (["source", "target"] as const).map((side) => nodes.filter((node) => node.side === side));
  const total = list.reduce((sum, flow) => sum + flow.value, 0);
  const tallest = Math.max(...columns.map((column) => column.length));
  const scale = total ? (height - gap * (tallest - 1)) / total : 0;

  const rects: Record<string, Rect> = {};
  columns.forEach((column, columnIndex) => {
    const used = column.reduce((sum, node) => sum + nodeTotal(node.id, list) * scale, 0) + gap * (column.length - 1);
    let y = (height - used) / 2;
    const x = columnIndex === 0 ? 0 : width - nodeWidth;
    for (const node of column) {
      const nodeHeight = nodeTotal(node.id, list) * scale;
      rects[node.id] = { x, y: round(y), height: round(nodeHeight) };
      y += nodeHeight + gap;
    }
  });

  const outOffset: Record<string, number> = {};
  const inOffset: Record<string, number> = {};
  const links = list.map((flow) => {
    const band = flow.value * scale;
    const source = rects[flow.from];
    const target = rects[flow.to];
    const y0 = source.y + (outOffset[flow.from] ?? 0) + band / 2;
    const y1 = target.y + (inOffset[flow.to] ?? 0) + band / 2;
    outOffset[flow.from] = (outOffset[flow.from] ?? 0) + band;
    inOffset[flow.to] = (inOffset[flow.to] ?? 0) + band;
    const x0 = source.x + nodeWidth;
    const x1 = target.x;
    const mid = (x0 + x1) / 2;
    return {
      flow,
      width: round(band),
      path: `M${round(x0)},${round(y0)} C${round(mid)},${round(y0)} ${round(mid)},${round(y1)} ${round(x1)},${round(y1)}`,
    };
  });
  return { nodes: rects, links };
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
