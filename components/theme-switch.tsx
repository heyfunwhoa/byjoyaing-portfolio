"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
export function ThemeSwitch() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { resolvedTheme, setTheme } = useTheme();
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-label="Dark appearance"
      aria-checked={dark}
      disabled={!mounted}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="theme-switch inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-1 text-sm text-foreground"
    >
      <span aria-hidden="true" className="theme-track">
        <svg viewBox="0 0 24 24" className="theme-sun" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>
        <svg viewBox="0 0 24 24" className="theme-moon" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>
        <span className="theme-thumb"/>
      </span>
      <span className="sr-only">Change between daylight and after dusk</span>
    </button>
  );
}
