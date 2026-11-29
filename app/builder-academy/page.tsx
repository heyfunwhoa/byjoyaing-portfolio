import { completePageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { Academy } from "@/components/ai-academy/academy";

export const metadata: Metadata = completePageMetadata(
  {
    title: "Builder Academy",
    description:
      "Start with the software development lifecycle or choose an AI, systems, security, or research path. Explore available lessons and practice labs.",
  },
  "/builder-academy",
);

export default function Page() {
  // Guides and labs are listed under their topics in the lesson library.
  return <Academy />;
}
