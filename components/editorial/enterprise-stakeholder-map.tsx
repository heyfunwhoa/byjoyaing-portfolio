import Link from "next/link";

const stakeholders = [
  { role: "Security team", responsibility: "Owns the risk", question: "Does this reduce the exposure we’re accountable for?" },
  { role: "Engineering team", responsibility: "Evaluates the tool", question: "Will this fit the way developers work?" },
  { role: "Executive sponsor", responsibility: "Approves the spend", question: "Is solving this worth the investment?" },
] as const;

export function EnterpriseStakeholderMap() {
  return (
    <figure className="mt-6 rounded-xl border border-border bg-background p-4 sm:p-6">
      <figcaption>
        <p className="text-sm font-medium text-accent">Illustrative example</p>
        <h4 className="mt-1 font-display text-xl">Who needs to say yes?</h4>
        <p className="mt-2 text-sm leading-6 text-muted">
          Match the evaluation evidence to each stakeholder’s question before asking for a buying decision.
        </p>
      </figcaption>
      <dl className="mt-4 grid gap-3 md:grid-cols-3">
        {stakeholders.map(({ role, responsibility, question }) => (
          <div key={role} className="min-w-0 rounded-lg border border-border border-s-2 border-s-accent bg-card p-4">
            <dt className="text-sm font-semibold">{role}</dt>
            <dd className="mt-1 text-sm leading-6">
              <span className="block font-medium text-accent">{responsibility}</span>
              <span className="mt-1 block text-muted">{question}</span>
            </dd>
          </div>
        ))}
      </dl>
      <Link href="/field-notes/multithreading" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
        Try the stakeholder mapping exercise
      </Link>
    </figure>
  );
}
