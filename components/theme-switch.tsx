"use client";

import { useRef, useState, useSyncExternalStore, type PointerEvent, type CSSProperties } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
export function ThemeSwitch() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { resolvedTheme, setTheme } = useTheme();
  const dark = mounted && resolvedTheme === "dark";
  const trackRef = useRef<HTMLSpanElement>(null);
  const gesture = useRef<{ id: number; start: number; initial: number; travel: number; moved: boolean } | null>(null);
  const ignoreClick = useRef(false);
  const [dragPosition, setDragPosition] = useState<number | null>(null);

  function begin(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || !mounted) return;
    const track = trackRef.current;
    const thumb = track?.querySelector<HTMLElement>(".theme-thumb");
    if (!track || !thumb) return;
    const travel = Math.max(1, track.clientWidth - thumb.offsetWidth - 6);
    ignoreClick.current = false;
    gesture.current = { id: event.pointerId, start: event.clientX, initial: dark ? travel : 0, travel, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    const delta = event.clientX - g.start;
    if (Math.abs(delta) > 3) g.moved = true;
    if (g.moved) setDragPosition(Math.max(0, Math.min(g.travel, g.initial + delta)));
  }

  function finish(event: PointerEvent<HTMLButtonElement>) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    gesture.current = null;
    const delta = event.clientX - g.start;
    if (g.moved || Math.abs(delta) > 3) {
      ignoreClick.current = true;
      const position = Math.max(0, Math.min(g.travel, g.initial + delta));
      setTheme(position >= g.travel / 2 ? "dark" : "light");
    }
    setDragPosition(null);
  }

  function cancel(event: PointerEvent<HTMLButtonElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    ignoreClick.current = true;
    setDragPosition(null);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-label="Dark appearance"
      aria-checked={dark}
      disabled={!mounted}
      onPointerDown={begin}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
      onClick={(event) => {
        if (ignoreClick.current && event.detail !== 0) { ignoreClick.current = false; return; }
        ignoreClick.current = false;
        setTheme(dark ? "light" : "dark");
      }}
      data-dragging={dragPosition !== null ? "true" : undefined}
      style={dragPosition === null ? undefined : ({ "--theme-drag-x": `${dragPosition}px` } as CSSProperties)}
      className="theme-switch inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-1 text-sm text-foreground"
    >
      <span ref={trackRef} aria-hidden="true" className="theme-track">
        <svg viewBox="0 0 24 24" className="theme-sun" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>
        <svg viewBox="0 0 24 24" className="theme-moon" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>
        <span className="theme-thumb"/>
      </span>
      <span className="sr-only">Change between daylight and after dusk</span>
    </button>
  );
}
