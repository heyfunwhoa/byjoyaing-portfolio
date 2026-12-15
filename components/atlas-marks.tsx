import Image from "next/image";

const files = {
  stack: "stack-atlas-mark",
  scanning: "secret-scanning-atlas-mark",
  partner: "partner-atlas-mark",
  signal: "account-signals-mark",
} as const;

export type AtlasId = keyof typeof files;

/** The adjacent project name labels the mark in both color themes. */
export function AtlasMark({ atlas, size = 24 }: { atlas: AtlasId; size?: number }) {
  const file = `/brand/logos/${files[atlas]}`;
  return (
    <>
      <Image src={`${file}.svg`} alt="" width={size} height={size} unoptimized className="page-art-light shrink-0" />
      <Image src={`${file}-dark.svg`} alt="" width={size} height={size} unoptimized className="page-art-dark shrink-0" />
    </>
  );
}
