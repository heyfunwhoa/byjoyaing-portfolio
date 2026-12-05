/**
 * The joy. sun: the original open-orbit ring with five rays that curve as if turning,
 * and the bronze dot where the ring opens. Only the rays ever move (see .joy-rays in
 * app/globals.css); the ring and dot stay still. The geometry is decorative; the
 * surrounding brand link supplies the accessible name and the visible Kristen Aing wordmark.
 * Inherit color from the surface so the same mark works on light/dark panels.
 */
export const JOY_RAYS_PATH =
  "M12.00 5.60Q12.57 3.82 14.90 3.06 M6.46 8.80Q5.20 7.41 5.71 5.01 M6.46 15.20Q4.63 15.59 2.81 13.95 M12.00 18.40Q11.43 20.18 9.10 20.94 M17.54 15.20Q18.80 16.59 18.29 18.99";
export const JOY_RING_PATH = "M15.4 9.3A4.3 4.3 0 1 0 16.2 13.4";

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`joy-mark ${className}`.trim()}
      fill="none"
      height="16"
      viewBox="0 0 24 24"
      width="16"
    >
      <path d={JOY_RING_PATH} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <g className="joy-rays-arrive">
        <g className="joy-rays">
          <path d={JOY_RAYS_PATH} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </g>
      <circle cx="15.6" cy="9.1" r="1.75" fill="currentColor" />
    </svg>
  );
}
