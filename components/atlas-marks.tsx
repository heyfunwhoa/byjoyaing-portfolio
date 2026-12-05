/**
 * The atlas family's marks, copied from each atlas repo's components/brand-mark.tsx
 * (heyfunwhoa/security-market-map, heyfunwhoa/secret-scanning-atlas,
 * heyfunwhoa/channel-territory-mapping). Each keeps its own accent; the bronze dot is
 * the shared signature. Colors are set in app/globals.css under .atlas-mark so dark
 * mode follows each atlas's own dark values. Decorative: the name sits beside it.
 */
export type AtlasId = "stack" | "scanning" | "partner";

const TILE = "M15 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9.5";

export function AtlasMark({ atlas, size = 24 }: { atlas: AtlasId; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className="atlas-mark shrink-0"
      fill="none"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {atlas === "stack" ? (
        <>
          <path d={TILE} stroke="var(--atlas-harbor)" />
          <path d="M9 9.4h7" stroke="var(--atlas-harbor)" />
          <path d="M8.2 12.6h8.6" stroke="var(--atlas-copper)" />
          <path d="M9.4 15.8h5.8" stroke="var(--atlas-verified)" />
        </>
      ) : atlas === "scanning" ? (
        <g stroke="var(--atlas-indigo)">
          <path d={TILE} />
          <circle cx="12" cy="10.8" r="2" />
          <path d="M12 12.8v3.6" />
        </g>
      ) : (
        <>
          <path d={TILE} stroke="var(--atlas-plum)" />
          <path d="M12 10.234A3.3 3.3 0 0 1 12 15.766A3.3 3.3 0 0 1 12 10.234Z" stroke="none" fill="var(--atlas-plum-soft)" />
          <circle cx="10.2" cy="13" r="3.3" stroke="var(--atlas-plum)" />
          <circle cx="13.8" cy="13" r="3.3" stroke="var(--atlas-plum)" />
        </>
      )}
      <circle cx="19.4" cy="4.6" r="1.75" fill="var(--atlas-bronze)" />
    </svg>
  );
}
