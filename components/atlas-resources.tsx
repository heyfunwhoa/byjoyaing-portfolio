import { AtlasMark } from "@/components/atlas-marks";
import { contactHref } from "@/lib/contact-reasons";
import Link from "next/link";

/**
 * The atlas family, shared by Home, Projects and Field Notes.
 * Staged release: not linked to the live sites until Kristen announces them. Each card
 * offers a walkthrough request instead (Dec 17, 2026), with no screenshot yet.
 * Live URLs: stack.kristenaing.com and secrets.kristenaing.com.
 */
export const atlases = [
  {
    id: "stack" as const,
    name: "stack atlas",
    summary: "I map security and engineering products with sources, and track real security incidents in the same place.",
  },
  {
    id: "scanning" as const,
    name: "secret scanning atlas",
    summary: "I compare what each secret scanner detects and can verify, and trace every claim to its source.",
  },
  {
    id: "partner" as const,
    name: "partner atlas",
    summary: "I match partners’ account lists, so reps can see overlaps and review what to share before anything goes out.",
  },
];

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
          <Link
            href={contactHref(`walkthrough-${resource.id}`)}
            className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
          >
            Request a walkthrough<span className="sr-only"> of {resource.name}</span>{" "}→
          </Link>
        </article>
      ))}
    </div>
  );
}
