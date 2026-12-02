import type { ReactNode } from "react";

// Innerscene's CC0 SUV side elevation, normalized to the explorer viewBox.
// Source and original DXF checksum are recorded in docs/design/component-adoption.md.
export function WorkshopCar({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 180" className={className}>
      <g
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M30 123V79.3L63.6 43.4H216.1L288.5 90.7V123Z"
          fill="var(--surface-mist)"
        />
        <path d="M69.1 83.1L74.6 50.6H210.6L226 83.1Z" fill="var(--card)" />
        <path d="M139.9 50.6v32.5M138.6 90.7v25.9M198 90.7v25.9" />
        <circle cx="76.5" cy="116.6" r="21.5" fill="var(--card)" />
        <circle cx="76.5" cy="116.6" r="11.2" />
        <circle cx="236.8" cy="116.6" r="21.5" fill="var(--card)" />
        <circle cx="236.8" cy="116.6" r="11.2" />
      </g>
      {children}
    </svg>
  );
}
