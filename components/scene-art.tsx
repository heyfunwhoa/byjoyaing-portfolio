import Image from "next/image";

/** Decorative scene drawing with a light and an After dusk version. */
export function SceneArt({ name, className = "", onDark = false }: { name: string; className?: string; onDark?: boolean }) {
  const base = `/brand/scene-art/${name}`;
  const cls = `pointer-events-none object-contain ${className}`;
  if (onDark) return <Image src={`${base}-dark.svg`} alt="" aria-hidden="true" width={800} height={600} unoptimized className={cls} />;
  return (
    <>
      <Image src={`${base}.svg`} alt="" aria-hidden="true" width={800} height={600} unoptimized className={`page-art-light ${cls}`} />
      <Image src={`${base}-dark.svg`} alt="" aria-hidden="true" width={800} height={600} unoptimized className={`page-art-dark ${cls}`} />
    </>
  );
}
