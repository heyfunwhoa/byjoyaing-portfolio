import Image from "next/image";
import {
  orbitArtFor,
  type OrbitSurface,
  type OrbitTreatment,
} from "@/lib/orbit-artwork";

type OrbitArtworkProps = {
  className?: string;
  sizes?: string;
  /** Fill a positioned parent. The parent reserves the box so the image does not shift layout. */
  fill?: boolean;
} & (
  | { treatment: "transparent"; surface: OrbitSurface }
  | { treatment: "charcoal"; surface: "charcoal" }
);

/**
 * Decorative orbit drawing. Empty alt text: the picture does not add a fact.
 * Rings do not animate.
 */
export function OrbitArtwork({
  className = "",
  sizes = "18rem",
  fill = false,
  treatment,
  surface,
}: OrbitArtworkProps) {
  const art = orbitArtFor(treatment as OrbitTreatment, surface);
  const darkArt = treatment === "transparent" ? orbitArtFor("charcoal", "charcoal") : null;
  const imageClass = fill
    ? `object-contain ${className}`
    : `h-auto w-full ${className}`;

  const renderArt = (asset: typeof art, visibility: string) => fill ? (
    <Image src={asset.src} alt="" fill sizes={sizes} className={`${imageClass} ${visibility}`} />
  ) : (
    <Image src={asset.src} alt="" width={asset.width} height={asset.height} sizes={sizes} className={`${imageClass} ${visibility}`} />
  );

  return (
    <span
      aria-hidden="true"
      className={
        fill
          ? "pointer-events-none absolute inset-0 block"
          : "pointer-events-none block"
      }
    >
      {renderArt(surface === "charcoal" && darkArt ? darkArt : art, darkArt && surface === "ivory" ? "orbit-art-light" : "")}
      {darkArt && surface === "ivory" ? renderArt(darkArt, "orbit-art-dark") : null}
    </span>
  );
}
