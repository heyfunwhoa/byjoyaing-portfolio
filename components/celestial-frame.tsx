import type { ReactNode } from "react";

/**
 * Static orbit around the approved portrait.
 * Decorative only. The face does not animate, and the rings do not spin.
 */
export function CelestialFrame({
  children,
  surface = "dark",
  compactOnPhone = false,
}: {
  children: ReactNode;
  surface?: "dark" | "page";
  compactOnPhone?: boolean;
}) {
  return (
    <div className={`relative pb-1 ${compactOnPhone ? "px-1.5 pt-2 sm:px-4 sm:pt-4" : "px-3 pt-4 sm:px-4"}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className={`pointer-events-none absolute inset-0 h-full w-full ${surface === "page" ? "text-accent" : "text-[#F3EFE6]"}`}
      >
        <circle cx="100" cy="96" r="90" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.55" />
        <circle cx="100" cy="96" r="76" fill="none" stroke="currentColor" strokeWidth="0.45" strokeDasharray="1.4 3.2" opacity="0.4" />
        <circle cx="174" cy="52" r="2" fill="currentColor" opacity="0.85" />
        <circle cx="28" cy="138" r="1.5" fill="currentColor" opacity="0.7" />
        <circle cx="146" cy="178" r="1.25" fill="currentColor" opacity="0.65" />
        <path d="M174 52 L146 178" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.35" />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}
