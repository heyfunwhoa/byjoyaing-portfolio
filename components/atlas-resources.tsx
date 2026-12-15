import { AtlasMark } from "@/components/atlas-marks";
import { ComingSoonTag } from "@/components/coming-soon-tag";

/**
 * The atlas family, shared by Home, Projects and Field Notes.
 * Staged release: shown as coming soon, not linked, until Kristen announces them.
 * Live URLs: stack.kristenaing.com and secrets.kristenaing.com.
 */
export const atlases = [
  {
    id: "stack" as const,
    name: "stack atlas",
    summary: "A sourced map of security and engineering products, plus a feed of real incidents.",
  },
  {
    id: "scanning" as const,
    name: "secret scanning atlas",
    summary: "What each secret scanner detects and verifies, with every claim sourced.",
  },
  {
    id: "partner" as const,
    name: "partner atlas",
    summary: "Matches partner account lists so reps see overlaps and review what’s shared.",
  },
];

/** Not an atlas: a tool that uses stack atlas research. Shown under the atlases on Field Notes. */
export const accountSignals = {
  id: "signal" as const,
  name: "account signals",
  summary: "Ranks changes across a seller’s accounts, then uses stack atlas to shape what to say.",
};

export function AtlasResources() {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {atlases.map((resource) => (
        <article key={resource.id} className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <AtlasMark atlas={resource.id} size={32} />
            <h3 className="font-display text-xl">{resource.name}</h3>
          </div>
          <p className="mt-3 text-base leading-7 text-muted">{resource.summary}</p>
          <ComingSoonTag />
        </article>
      ))}
    </div>
  );
}
