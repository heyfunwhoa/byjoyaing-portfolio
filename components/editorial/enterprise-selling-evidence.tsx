import Link from "next/link";
import { enterpriseSellingStages } from "@/lib/work/enterprise-selling-evidence";

/**
 * Professional evidence for each stage of an enterprise sale.
 * Styling follows the bordered card list previously used by the stakeholder map.
 */
export function EnterpriseSellingEvidence() {
  return (
    <section
      aria-labelledby="enterprise-stages-title"
      className="mt-6 rounded-xl border border-border bg-background p-4 sm:p-6"
    >
      <p className="text-sm font-medium text-accent">Professional experience</p>
      <h4 id="enterprise-stages-title" className="mt-1 font-display text-xl">
        Enterprise selling, stage by stage
      </h4>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Where each part of the sale shows up in my career record. Customer names and
        deal amounts stay private. Method links open Field Notes, which use illustrative
        examples.
      </p>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {enterpriseSellingStages.map((stage) => (
          <li
            key={stage.id}
            className="min-w-0 rounded-lg border border-border border-s-2 border-s-accent bg-card p-4"
          >
            <h5 className="text-sm font-semibold">{stage.stage}</h5>
            <ul className="mt-2 space-y-2 text-sm leading-6">
              {stage.record.map((line) => (
                <li key={line.company + line.text}>
                  <span className="font-medium text-accent">{line.company}:</span>{" "}
                  <span className="text-muted">{line.text}</span>
                </li>
              ))}
            </ul>
            {stage.method ? (
              <Link
                href={stage.method.href}
                className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
              >
                <span className="sr-only">{stage.stage} method: </span>
                {stage.method.category === "Field Notes" ? "Method in Field Notes" : "Related Work"}:{" "}
                {stage.method.label} →
              </Link>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
