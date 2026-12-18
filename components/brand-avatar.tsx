import Image from "next/image";
import { CropFrame } from "@/components/crop-frame";

export type BrandAvatarVariant = "leader" | "explorer" | "builder";

/** Default shared portrait for approved connection and personal placements. */
export const brandAvatarSrc = "/brand/avatar/illustrated-portrait.png";

/** User-approved hero portrait shared by Home and About. */
export const heroBrandAvatarPortrait = {
  src: "/brand/avatar/home-portrait.webp",
  width: 928,
  height: 1152,
} as const;

type BrandAvatarProps = {
  className?: string;
  variant?: BrandAvatarVariant;
  decorative?: boolean;
  sizes?: string;
  portrait?: { src: string; width: number; height: number };
};

/**
 * The shared portrait is the default. Home and About pass the separately approved hero portrait.
 */
export function BrandAvatar({
  className = "",
  variant = "leader",
  decorative = false,
  sizes,
  portrait = { src: brandAvatarSrc, width: 824, height: 1024 },
}: BrandAvatarProps) {
  return (
    <CropFrame>
      <Image
        src={portrait.src}
        alt={decorative ? "" : "Illustrated portrait of Kristen Aing"}
        width={portrait.width}
        height={portrait.height}
        sizes={sizes}
        data-avatar-variant={variant}
        className={`aspect-square w-full bg-card object-cover ${className}`}
      />
    </CropFrame>
  );
}
