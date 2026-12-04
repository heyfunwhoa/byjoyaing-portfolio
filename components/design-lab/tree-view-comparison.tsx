"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  categoryTree,
  countLeaves,
  pathTo,
  treeKey,
  visibleNodes,
  type TreeNode,
} from "@/lib/design-lab-tree";

const allParents = (nodes: readonly TreeNode[]): string[] =>
  nodes.flatMap((node) => (node.children ? [node.id, ...allParents(node.children)] : []));

export function TreeViewComparison() {
  const headingId = useId();
  const [view, setView] = useState<"tree" | "list">("tree");
  const [focused, setFocused] = useState("identity");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(["identity"]));
  const [selected, setSelected] = useState<string | null>(null);
  const [moved, setMoved] = useState(false);
  const refs = useRef(new Map<string, HTMLLIElement>());

  useEffect(() => {
    if (moved) refs.current.get(focused)?.focus();
  }, [focused, moved]);

  const visible = visibleNodes(categoryTree, expanded);

  function toggle(id: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelected(focused);
      return;
    }
    const next = treeKey(categoryTree, { focused, expanded }, event.key);
    if (next.focused === focused && next.expanded === expanded) return;
    event.preventDefault();
    setMoved(true);
    setFocused(next.focused);
    setExpanded(next.expanded);
  }

  const selectedNode = selected ? visibleNodes(categoryTree, new Set(allParents(categoryTree))).find((item) => item.node.id === selected)?.node : null;

  return (
    <section id="tree-view-comparison" aria-labelledby={headingId} className="space-y-5">
      <div>
        <p className="editorial-eyebrow text-accent">Compare design alternatives · navigation</p>
        <h2 id={headingId} className="mt-2 font-display text-2xl">
          Tree view or flat list?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          A small, made-up security category taxonomy. The tree keeps hierarchy and lets you open one
          branch at a time; the flat list shows everything with its full path. Keyboard: arrows move,
          Right opens, Left closes or goes to the parent, Home and End jump, Enter selects. Native
          baseline for the MUI X Rich Tree View candidate; no library added.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <div role="group" aria-label="Tree demo view" className="flex flex-wrap gap-2">
          {(["tree", "list"] as const).map((option) => (
            <Button
              key={option}
              type="button"
              aria-pressed={view === option}
              variant={view === option ? "default" : "outline"}
              onClick={() => setView(option)}
            >
              {option === "tree" ? "Tree view" : "Flat list"}
            </Button>
          ))}
        </div>
        {view === "tree" && (
          <>
            <Button type="button" variant="outline" onClick={() => setExpanded(new Set(allParents(categoryTree)))}>
              Expand all
            </Button>
            <Button type="button" variant="outline" onClick={() => { setExpanded(new Set()); setFocused(visible[0].node.id); }}>
              Collapse all
            </Button>
          </>
        )}
      </div>

      <div className="grid gap-4 rounded-xl border border-border bg-card p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
        {view === "tree" ? (
          <ul role="tree" aria-label="Security categories" onKeyDown={onKeyDown} className="space-y-0.5 text-sm">
            {visible.map(({ node, level, setSize, posInSet }) => {
              const isParent = Boolean(node.children);
              const isOpen = expanded.has(node.id);
              return (
                <li
                  key={node.id}
                  ref={(element) => {
                    if (element) refs.current.set(node.id, element);
                    else refs.current.delete(node.id);
                  }}
                  role="treeitem"
                  aria-level={level}
                  aria-setsize={setSize}
                  aria-posinset={posInSet}
                  aria-expanded={isParent ? isOpen : undefined}
                  aria-selected={selected === node.id}
                  tabIndex={focused === node.id ? 0 : -1}
                  onFocus={() => setFocused(node.id)}
                  onClick={() => {
                    setFocused(node.id);
                    setSelected(node.id);
                    if (isParent) toggle(node.id);
                  }}
                  style={{ paddingLeft: `${(level - 1) * 1.25 + 0.5}rem` }}
                  className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md pr-2 outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    selected === node.id ? "bg-surface-sage font-semibold" : "hover:bg-surface-sage/60"
                  }`}
                >
                  <span aria-hidden="true" className="inline-block w-4 text-center text-muted">
                    {isParent ? (isOpen ? "▾" : "▸") : "·"}
                  </span>
                  {node.label}
                  {isParent && <span className="text-xs text-muted">({countLeaves(node)})</span>}
                </li>
              );
            })}
          </ul>
        ) : (
          <ul aria-label="Security categories, flat" className="space-y-1 text-sm">
            {visibleNodes(categoryTree, new Set(allParents(categoryTree)))
              .filter((item) => !item.node.children)
              .map(({ node }) => (
                <li key={node.id}>
                  <button
                    type="button"
                    aria-pressed={selected === node.id}
                    onClick={() => setSelected(node.id)}
                    className={`min-h-11 w-full rounded-md px-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      selected === node.id ? "bg-surface-sage font-semibold" : "hover:bg-surface-sage/60"
                    }`}
                  >
                    {node.label}
                    <span className="block text-xs text-muted">{pathTo(categoryTree, node.id).slice(0, -1).join(" › ")}</span>
                  </button>
                </li>
              ))}
          </ul>
        )}

        <div role="status" aria-live="polite" className="rounded-lg border border-border bg-background p-3 text-sm">
          {selectedNode ? (
            <>
              <p className="text-xs text-muted">Selected</p>
              <p className="mt-1 font-semibold">{selectedNode.label}</p>
              <p className="mt-1 text-xs text-muted">{pathTo(categoryTree, selectedNode.id).join(" › ")}</p>
              {selectedNode.children && (
                <p className="mt-2">{countLeaves(selectedNode)} categories inside.</p>
              )}
            </>
          ) : (
            <p className="text-muted">Nothing selected. Pick a category.</p>
          )}
        </div>
      </div>

      <p className="max-w-2xl text-xs leading-5 text-muted">
        When to use it: a tree helps when the hierarchy itself matters and people browse by drilling
        down. If readers mostly search for a known item, a flat list with search and the path shown
        is faster. Trees past three levels get hard to scan on phones.
      </p>
    </section>
  );
}
