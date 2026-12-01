import Image from "next/image";

const orbitStudySources = {
  experience: "/brand/page-art/milestone-path.svg",
  academy: "/brand/page-art/open-book.svg",
  projects: "/brand/page-art/connected-nodes.svg",
  "field-notes": "/brand/page-art/stacked-shapes.svg",
  "side-quests": "/brand/page-art/branching-path.svg",
} as const;

export type OrbitStudyVariant = keyof typeof orbitStudySources;

type OrbitStudyIllustrationProps = {
  variant: OrbitStudyVariant;
  className?: string;
};

/** Decorative geometric artwork for portfolio collection and learning headers. */
export function OrbitStudyIllustration({
  variant,
  className = "",
}: OrbitStudyIllustrationProps) {
  const src = orbitStudySources[variant];
  return (
    <>
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={1024}
      height={1024}
      unoptimized
      className={`page-art-light h-auto w-full ${className}`}
    />
    <Image src={src.replace(".svg", "-dark.svg")} alt="" aria-hidden="true" width={1024} height={1024} unoptimized className={`page-art-dark h-auto w-full ${className}`} />
    </>
  );
}
