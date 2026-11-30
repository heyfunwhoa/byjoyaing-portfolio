import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { FieldNoteNextStep } from "@/components/field-notes/next-step";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

const rubric = [
  { skill: "Implicate the pain", before: "Names manual triage.", after: "Asks who absorbs the work and what would happen if triage stayed the same." },
  { skill: "Metrics", before: "Suggests measuring time saved in a demo.", after: "Asks the evaluator to agree on a baseline and how to compare cases." },
  { skill: "Decision process", before: "Offers a demo as the next step.", after: "Asks who reviews the findings and proposes a checkpoint for the buyer to accept or revise." },
];

export const metadata = completePageMetadata({
  title: "Sales Coaching and Onboarding",
  description: "A fictional discovery call, a coaching scorecard, and a second attempt grounded in MEDDPICC.",
}, "/field-notes/sales-coaching");

export default function SalesCoachingPage() {
  return (
    <PageMain>
      <header className="border-b border-border py-10">
        <FieldNoteBreadcrumb title="Sales Coaching and Onboarding" />
        <p className="mt-5 text-sm font-medium text-accent">Fictional coaching exercise</p>
        <h1 className="editorial-title mt-2">Coach the next discovery call</h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted">A new seller at a cybersecurity startup hears that manual triage is slow and jumps straight to a demo. In this exercise, I coach them to connect the pain to a business consequence and agree on what the buyer needs to learn next.</p>
      </header>
      <section className="grid gap-4 py-8 md:grid-cols-2" aria-label="Discovery practice">
        <article className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-xl">First attempt</h2>
          <blockquote className="mt-3 text-sm leading-6 text-muted">“Triage takes too long? I can show you how the product automates it. Does Thursday work for a demo?”</blockquote>
        </article>
        <article className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-xl">Second attempt</h2>
          <blockquote className="mt-3 text-sm leading-6 text-muted">“Who does the triage today, and what gets delayed when the queue backs up? Could we agree on how to measure a typical case and who should review the result before we decide whether to run a test?”</blockquote>
        </article>
      </section>
      <section aria-labelledby="rubric-heading">
        <h2 id="rubric-heading" className="font-display text-2xl">Coaching scorecard</h2>
        <p className="mt-2 text-sm text-muted">Use one rating per behavior: not observed, prompted, or demonstrated independently.</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {rubric.map(({ skill, before, after }) => (
            <li key={skill} className="rounded-xl border border-border p-4 text-sm leading-6">
              <h3 className="font-semibold">{skill}</h3>
              <p className="mt-2"><strong>First attempt</strong> {before}</p>
              <p className="mt-2"><strong>Second attempt</strong> {after}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="my-8 rounded-xl border border-border bg-surface-sage p-5" aria-labelledby="coaching-note">
        <h2 id="coaching-note" className="font-display text-xl">Sample coaching note</h2>
        <p className="mt-3 text-sm leading-6">“You heard the workflow problem. Next time, ask who feels its impact before offering a demo. Let’s practice once now, then review your next two authorized discovery samples for an impact question and a buyer-agreed next step. If either is missing, we’ll replay that part together.”</p>
        <p className="mt-3 text-sm leading-6 text-muted">Review the next samples together before marking this onboarding skill ready. The practice script shows the target behavior. It records no buyer answers or seller performance.</p>
      </section>
      <FieldNoteNextStep href="/field-notes/enterprise-deal#decision-packet">Apply MEDDPICC to the evaluation packet</FieldNoteNextStep>
    </PageMain>
  );
}
