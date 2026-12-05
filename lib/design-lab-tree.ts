/** Fictional category tree and keyboard logic for the Design Lab tree view demo (WAI-ARIA tree pattern). */

export type TreeNode = { id: string; label: string; children?: TreeNode[] };

export const categoryTree: TreeNode[] = [
  {
    id: "identity",
    label: "Identity and access",
    children: [
      { id: "sso", label: "Single sign-on" },
      { id: "pam", label: "Privileged access" },
      {
        id: "secrets",
        label: "Secrets",
        children: [
          { id: "detection", label: "Secret detection" },
          { id: "vaults", label: "Secret vaults" },
          { id: "rotation", label: "Rotation" },
        ],
      },
    ],
  },
  {
    id: "appsec",
    label: "Application security",
    children: [
      { id: "sast", label: "Static analysis" },
      { id: "sca", label: "Dependency scanning" },
      { id: "supply-chain", label: "Supply chain" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud security",
    children: [
      { id: "cspm", label: "Posture management" },
      { id: "cwpp", label: "Workload protection" },
    ],
  },
];

export type FlatNode = { node: TreeNode; level: number; parentId: string | null; setSize: number; posInSet: number };

/** Nodes a reader can currently see, in reading order. */
export function visibleNodes(tree: readonly TreeNode[], expanded: ReadonlySet<string>) {
  const out: FlatNode[] = [];
  const walk = (nodes: readonly TreeNode[], level: number, parentId: string | null) => {
    nodes.forEach((node, index) => {
      out.push({ node, level, parentId, setSize: nodes.length, posInSet: index + 1 });
      if (node.children && expanded.has(node.id)) walk(node.children, level + 1, node.id);
    });
  };
  walk(tree, 1, null);
  return out;
}

export function pathTo(tree: readonly TreeNode[], id: string): string[] {
  for (const node of tree) {
    if (node.id === id) return [node.label];
    if (node.children) {
      const rest = pathTo(node.children, id);
      if (rest.length) return [node.label, ...rest];
    }
  }
  return [];
}

export function countLeaves(node: TreeNode): number {
  return node.children ? node.children.reduce((sum, child) => sum + countLeaves(child), 0) : 1;
}

export type TreeState = { focused: string; expanded: Set<string> };

/** Applies one key press. Returns the same state object when the key does nothing. */
export function treeKey(tree: readonly TreeNode[], state: TreeState, key: string): TreeState {
  const visible = visibleNodes(tree, state.expanded);
  const index = visible.findIndex((item) => item.node.id === state.focused);
  if (index < 0) return state;
  const current = visible[index];
  const isParent = Boolean(current.node.children?.length);
  const isOpen = state.expanded.has(current.node.id);
  const move = (to: number) =>
    to >= 0 && to < visible.length && to !== index ? { ...state, focused: visible[to].node.id } : state;

  switch (key) {
    case "ArrowDown":
      return move(index + 1);
    case "ArrowUp":
      return move(index - 1);
    case "Home":
      return move(0);
    case "End":
      return move(visible.length - 1);
    case "ArrowRight":
      if (!isParent) return state;
      if (!isOpen) return { ...state, expanded: new Set(state.expanded).add(current.node.id) };
      return move(index + 1);
    case "ArrowLeft":
      if (isParent && isOpen) {
        const next = new Set(state.expanded);
        next.delete(current.node.id);
        return { ...state, expanded: next };
      }
      return current.parentId ? { ...state, focused: current.parentId } : state;
    default:
      return state;
  }
}
