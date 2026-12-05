"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Sliding selection for a group of aria-pressed buttons (KRU-401).
 * Adopted from the Design Lab "Sliding selection" prototype. The indicator moves under the
 * selected button so the change of selection is easy to follow. It is decorative: selection
 * is still conveyed by aria-pressed and by the button's own text colour. Before hydration,
 * without JavaScript, or when the group is hidden, it renders nothing and callers keep their
 * static selected style. Reduced motion removes the travel through the global CSS rule.
 */
export type Box = { x: number; y: number; w: number; h: number };

export function useSlidingIndicator(selectedKey: string) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const measure = () => {
      const el = group.querySelector<HTMLElement>('[aria-pressed="true"]');
      const rect = el?.getBoundingClientRect();
      if (!el || !rect || rect.width === 0) {
        setBox(null);
        return;
      }
      // Fractional geometry: chip widths follow the font, so whole-pixel offsets drift.
      const origin = group.getBoundingClientRect();
      setBox({ x: rect.left - origin.left, y: rect.top - origin.top, w: rect.width, h: rect.height });
    };
    measure();
    // Chip widths change when the web font finishes loading, even if the group does not.
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    group.querySelectorAll("button").forEach((button) => observer.observe(button));
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) measure();
    });
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [selectedKey]);

  return [groupRef, box] as const;
}

export function SlidingIndicator({ box }: { box: Box | null }) {
  if (!box) return null;
  const style: CSSProperties = {
    transform: `translate(${box.x}px, ${box.y}px)`,
    width: box.w,
    height: box.h,
  };
  return <span aria-hidden="true" data-sliding-indicator className="sliding-indicator" style={style} />;
}
