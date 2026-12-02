import type { ReactNode } from "react";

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
        strokeLinejoin="round"
      >
        <path
          d="M30 99 65 81 111 75 139 40H218L259 77 286 94V125H30Z"
          fill="var(--surface-mist)"
        />
        <path d="M122 75 146 48H211L244 75Z" />
        <circle cx="82" cy="126" r="24" fill="var(--card)" />
        <circle cx="82" cy="126" r="12" />
        <circle cx="240" cy="126" r="24" fill="var(--card)" />
        <circle cx="240" cy="126" r="12" />
      </g>
      {children}
    </svg>
  );
}
