import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { ReadingProgress } from "@/components/field-notes/reading-progress";
import { SourceAndEvidencePanel } from "@/components/editorial/source-and-evidence-panel";
import { FieldNoteNextStep } from "@/components/field-notes/next-step";
import { PageMain } from "@/components/page-main";
import { lateStageSteps, repeatableStandards } from "@/lib/field-notes/late-stage";
import { completePageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/field-notes/close-to-handoff" },
    openGraph: { url: "/field-notes/close-to-handoff" },
    title: "From Verbal Yes to Live Customer",
    description:
      "How I run security review, procurement and legal, negotiation and customer handoff as one plan, and what a team can standardize so it repeats.",
  },
  "/field-notes/close-to-handoff",
);

export default function CloseToHandoffPage() {
  return (
    <PageMain>
      <ReadingProgress />
      <header className="border-b border-border py-14">
        <FieldNoteBreadcrumb title="From Verbal Yes to Live Customer" />
        <p className="editorial-eyebrow mt-8 text-muted">
          Field practice · Methodology · Short read
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          From verbal yes to a live customer.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          After the technical win, a deal can still stall in security review,
          procurement, negotiation or a rough handoff. I run all four as one plan
          that starts during the evaluation, so none of them begins on the day the
          buyer says yes.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          <strong>Use this when:</strong> the technology fits, a champion wants to
          buy, and the path to a signed, live customer is still unclear.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          <strong>Where I&apos;ve done this:</strong> security reviews, procurement and
          legal, negotiation and handoff at Truffle Security and Forcepoint. The
          close plan template and handoff brief are ones I built and use.{" "}
          <Link href="/work#enterprise-sales" className="font-semibold text-accent underline underline-offset-4">
            See the record in Work
          </Link>
          .
        </p>
        <a
          href="#repeatable"
          className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
        >
          Skip to what a team can standardize
        </a>
      </header>

      <section aria-labelledby="steps-title" className="py-10">
        <h2 id="steps-title" className="font-display text-2xl">
          Five steps, one plan.
        </h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-2">
          {lateStageSteps.map((step, index) => (
            <li
              key={step.id}
              id={step.id}
              className={`scroll-mt-24 rounded-2xl border border-border bg-card p-6 ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <p className="text-xs font-medium text-muted">Step {index + 1}</p>
              <h3 className="mt-1 font-display text-xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-6">
                <strong>Start:</strong> {step.startWhen}
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                {step.iDo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <dl className="mt-4 grid gap-2 border-t border-border pt-4 text-sm leading-6">
                <div>
                  <dt className="font-semibold">What it leaves behind</dt>
                  <dd className="text-muted">{step.artifact}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Sign it is stuck</dt>
                  <dd className="text-muted">{step.stuckSignal}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="repeatable"
        aria-labelledby="repeatable-title"
        className="scroll-mt-24 border-t border-border py-10"
      >
        <h2 id="repeatable-title" className="font-display text-2xl">
          What a team can standardize
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          A late-stage process repeats when it no longer depends on one seller
          remembering it. These are the standards I would set as a team lead, using
          the artifacts above.
        </p>
        <ul className="mt-5 grid max-w-3xl gap-3 text-sm leading-6 sm:grid-cols-2">
          {repeatableStandards.map((item) => (
            <li key={item} className="rounded-xl border border-border bg-card p-4">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-muted">
          For the documents themselves (NDA, MSA, DPA, order forms and security
          evidence), see the contracts and security review lessons in{" "}
          <Link href="/builder-academy" className="font-semibold text-accent underline underline-offset-4">
            Builder Academy
          </Link>
          . They are learning material, not legal advice.
        </p>
      </section>

      <SourceAndEvidencePanel
        status="illustrative"
        limitations="Methodology: how I approach these stages, not a record of specific deals, terms or outcomes. Customer details stay private. Where I have done this work is listed in Work."
      />
      <FieldNoteNextStep href="/work#enterprise-sales">
        See the enterprise selling work behind this approach
      </FieldNoteNextStep>
    </PageMain>
  );
}
