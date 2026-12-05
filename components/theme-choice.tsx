"use client";

// Shared appearance control for kristenaing.com and the atlas sites (stack atlas, secret scanning atlas, partner atlas).
// Three choices like secret scanning atlas: System follows the device, Light and Dark stay put. Built on next-themes.

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

const OPTIONS = [
  {
    value: "system",
    label: "System",
    icon: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  },
  {
    value: "light",
    label: "Light",
    icon: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" /></>,
  },
  {
    value: "dark",
    label: "Dark",
    icon: <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />,
  },
] as const;

export function ThemeChoice() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { theme, setTheme } = useTheme();
  const current = mounted ? (theme ?? "system") : null;

  return (
    <div role="group" aria-label="Color theme" className="theme-choice">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={current === option.value}
          disabled={!mounted}
          onClick={() => setTheme(option.value)}
          title={`${option.label} theme`}
          className="theme-choice-option"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {option.icon}
          </svg>
          <span className="sr-only">{option.label}</span>
        </button>
      ))}
    </div>
  );
}
