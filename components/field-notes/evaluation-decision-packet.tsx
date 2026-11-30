import Link from "next/link";

const qualification = [
  ["Metrics", "Supported in the sample", "Ask the buyer to confirm the real baseline and evaluation target."],
  ["Economic buyer", "Unknown", "Confirm who controls budget and can approve the spend."],
  ["Decision criteria", "Partially met", "Coverage and accepted ownership fell short. Agree on what must pass in a retest."],
  ["Decision process", "Unconfirmed", "Identify who reviews the retest, who accepts risk, and when they will decide."],
  ["Paper process", "Unknown", "Confirm procurement intake, legal review, onboarding, and signing authority."],
  ["Implicate the pain", "Hypothesis", "Ask who absorbs triage work and whether delays affect the migration."],
  ["Champion", "Candidate", "Ask the AppSec lead to bring the budget owner into the review and validate the business case."],
  ["Competition", "Alternatives identified", "Compare the existing tools, an internal build, and deferral against the same criteria."],
];

export function EvaluationDecisionPacket() {
  return (
    <section id="decision-packet" className="scroll-mt-24 border-b border-border py-8" aria-labelledby="packet-title">
      <p className="text-sm font-medium text-accent">Separate worked example · Alderworks</p>
      <h2 id="packet-title" className="mt-1 font-display text-3xl">The buying decision packet</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">Alderworks is testing whether a secrets-detection workflow can reduce manual triage and clarify who fixes findings before a migration. The test uses synthetic repositories.</p>
      <div className="mt-5 rounded-xl border border-border bg-surface-sage p-5">
        <h3 className="font-semibold">Recommendation: Defer the purchase</h3>
        <p className="mt-2 text-sm leading-6">Ask for a bounded retest if access can be resolved safely. Proceed to purchase review once the buyer accepts the results and confirms funding and approvals. Stop and verify cleanup if access cannot be resolved safely.</p>
      </div>
      <h3 className="mt-6 font-display text-xl">What the test showed</h3>
      <dl className="mt-3 grid gap-3 sm:grid-cols-3">
        {[
          ["Triage time", "Passed on the sample", "Median fell from 12 to 7 minutes across 20 synthetic cases."],
          ["Repository coverage", "Fell short", "9 of 10 repositories scanned. One was blocked by access."],
          ["Remediation ownership", "Fell short", "8 of 10 findings had an accepted owner."],
        ].map(([label, result, evidence]) => (
          <div key={label} className="rounded-xl border border-border bg-card p-4 text-sm leading-6">
            <dt className="font-semibold">{label}</dt>
            <dd><p className="font-medium text-accent">{result}</p><p className="mt-1 text-muted">{evidence}</p></dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-6 font-display text-xl">MEDDPICC evidence review</h3>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        {qualification.map(([label, state, next]) => (
          <div key={label} className="rounded-xl border border-border bg-card p-4 text-sm leading-6">
            <dt className="font-semibold">{label}</dt>
            <dd><p className="font-medium text-accent">{state}</p><p className="mt-1 text-muted">{next}</p></dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-6 font-display text-xl">Mutual action plan to propose</h3>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6">
        <li>The customer evaluator and solutions architect confirm safe access and rerun coverage and ownership before the readout.</li>
        <li>The AppSec lead and seller bring the budget owner and risk approver into the readout and agree on criteria for the next decision.</li>
        <li>The decision group records whether to proceed, defer, or stop, along with the owner and date for handoff or cleanup.</li>
      </ol>
      <div className="mt-4 flex flex-wrap gap-x-5">
        <Link href="https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/docs/enterprise-evaluation/toolkit.md" className="inline-flex min-h-11 items-center text-sm text-accent underline">Open the full evaluation toolkit on GitHub</Link>
        <Link href="https://meddicc.com/meddpicc-sales-methodology-and-process" className="inline-flex min-h-11 items-center text-sm text-accent underline">MEDDPICC methodology reference</Link>
      </div>
    </section>
  );
}
