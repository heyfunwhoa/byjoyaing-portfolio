import Link from "next/link";
import type { EvidencePanelData } from "@/lib/work/evidence";

/**
 * Professional evidence for one Work story, item by item.
 * Bordered card list adapted from the former enterprise stakeholder map.
 */
export function EvidencePanel({ panel }: { panel: EvidencePanelData }) {
  const titleId = `${panel.id}-title`;
  return (
    <section
      aria-labelledby={titleId}
      className="mt-6 rounded-xl border border-border bg-background p-4 sm:p-6"
    >
      <p className="text-sm font-medium text-accent">{panel.eyebrow}</p>
      <h4 id={titleId} className="mt-1 font-display text-xl">
        {panel.title}
      </h4>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{panel.intro}</p>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {panel.items.map((item) => (
          <li
            key={item.id}
            className="min-w-0 rounded-lg border border-border border-s-2 border-s-accent bg-card p-4"
          >
            <h5 className="text-sm font-semibold">{item.title}</h5>
            {item.need ? (
              <p className="mt-2 text-sm leading-6 text-muted">
                <span className="font-medium text-foreground">Need:</span> {item.need}
              </p>
            ) : null}
            <ul aria-label={`${item.title}: career record`} className="mt-2 space-y-2 text-sm leading-6">
              {item.record.map((line) => (
                <li key={line.company + line.text}>
                  <span className="font-medium text-accent">{line.company}:</span>{" "}
                  <span className="text-muted">{line.text}</span>
                </li>
              ))}
            </ul>
            {item.withWhom ? (
              <p className="mt-2 text-sm leading-6 text-muted">
                <span className="font-medium text-foreground">Worked with:</span> {item.withWhom}
              </p>
            ) : null}
            {item.relevance ? (
              <p className="mt-2 text-sm leading-6 text-muted">
                <span className="font-medium text-foreground">Why it matters for leading a team:</span>{" "}
                {item.relevance}
              </p>
            ) : null}
            {item.method ? (
              <Link
                href={item.method.href}
                className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
              >
                <span className="sr-only">{item.title} method: </span>
                {item.method.category === "Field Notes" ? "Method in Field Notes" : "Related Work"}:{" "}
                {item.method.label} →
              </Link>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
