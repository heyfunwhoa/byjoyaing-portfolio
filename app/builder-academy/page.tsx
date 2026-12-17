import { InferenceEconomics, EvidenceDecision } from "@/components/interactive-planning";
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

export default async function Page({ searchParams }: {
  searchParams: Promise<{ lesson?: string | string[] }>;
}) {
  const { lesson } = await searchParams;
  const initialLesson = typeof lesson === "string" ? lesson : null;
  // Guides and labs are listed under their topics in the lesson library.
  return (
    <Academy
      key={initialLesson ?? "catalog"}
      initialLesson={initialLesson}
      resources={
        <details className="mb-6 rounded-xl border border-border bg-card p-4"><summary className="min-h-11 cursor-pointer py-2 font-medium">Practice AI economics and evidence decisions</summary><div className="mt-3 grid gap-4 md:grid-cols-2"><InferenceEconomics /><EvidenceDecision /></div></details>
      }
    />
  );
}
