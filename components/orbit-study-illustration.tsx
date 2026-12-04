import Image from "next/image";

const orbitStudySources = {
  experience: "/brand/page-art/milestone-path.svg",
  academy: "/brand/page-art/open-book.svg",
  projects: "/brand/page-art/connected-nodes.svg",
  "field-notes": "/brand/page-art/stacked-shapes.svg",
  "side-quests": "/brand/page-art/branching-path.svg",
  contact: "/brand/page-art/conversation.svg",
  capabilities: "/brand/page-art/skill-map.svg",
  playbooks: "/brand/page-art/playbook-stack.svg",
  workshop: "/brand/page-art/workshop-rings.svg",
  "private-work": "/brand/page-art/open-ring.svg",
  "revenue-systems": "/brand/page-art/cadence-loop.svg",
  "market-intelligence": "/brand/page-art/focus-wedge.svg",
  "technical-systems": "/brand/page-art/layered-network.svg",
  frameworks: "/brand/page-art/quadrant.svg",
  "lessons-learned": "/brand/page-art/loop-back.svg",
  "operating-systems": "/brand/page-art/nested-orbits.svg",
  empty: "/brand/page-art/empty-orbit.svg",
  "not-found": "/brand/page-art/lost-node.svg",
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
        className={`page-art page-art-light h-auto w-full ${className}`}
      />
      <Image
        src={src.replace(".svg", "-dark.svg")}
        alt=""
        aria-hidden="true"
        width={1024}
        height={1024}
        unoptimized
        className={`page-art page-art-dark h-auto w-full ${className}`}
      />
    </>
  );
}
