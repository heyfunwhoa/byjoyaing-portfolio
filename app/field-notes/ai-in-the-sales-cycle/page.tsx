import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { ReadingProgress } from "@/components/field-notes/reading-progress";
import { SourceAndEvidencePanel } from "@/components/editorial/source-and-evidence-panel";
import { FieldNoteNextStep } from "@/components/field-notes/next-step";
import { PageMain } from "@/components/page-main";
import { aiTeamStandards, aiWorkflows } from "@/lib/field-notes/ai-workflows";
import { completePageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/field-notes/ai-in-the-sales-cycle" },
    openGraph: { url: "/field-notes/ai-in-the-sales-cycle" },
    title: "AI in the Sales Cycle",
    description:
      "How I use AI for account research, signal prioritization, call notes, competitive research and enablement, what I check by hand, and what a team can standardize.",
  },
  "/field-notes/ai-in-the-sales-cycle",
);

export default function AiInTheSalesCyclePage() {
  return (
    <PageMain>
      <ReadingProgress />
      <header className="border-b border-border py-14">
        <FieldNoteBreadcrumb title="AI in the Sales Cycle" />
        <p className="editorial-eyebrow mt-8 text-muted">
          Field practice · Methodology · Short read
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          AI drafts. A person checks and sends.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          I use AI in five parts of my week: researching accounts, prioritizing
          account signals, turning call notes into follow-ups, competitive research
          and drafting enablement. It
          saves time on the first draft. The judgment, the sources and anything a
          buyer reads stay with me.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          <strong>Use this when:</strong> you want sellers to move faster with AI
          without guessing, leaking customer data or sending something no one
          checked.
        </p>
        <a
          href="#team-standards"
          className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
        >
          Skip to what a team can standardize
        </a>
      </header>

      <section aria-labelledby="workflows-title" className="py-10">
        <h2 id="workflows-title" className="font-display text-2xl">
          Five workflows, one rule.
        </h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-2">
          {aiWorkflows.map((workflow, index) => (
            <li
              key={workflow.id}
              id={workflow.id}
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6"
            >
              <p className="text-xs font-medium text-muted">Workflow {index + 1}</p>
              <h3 className="mt-1 font-display text-xl">{workflow.title}</h3>
              <dl className="mt-4 grid gap-3 text-sm leading-6">
                <div>
                  <dt className="font-semibold">What AI does</dt>
                  <dd className="text-muted">{workflow.aiDoes}</dd>
                </div>
                <div>
                  <dt className="font-semibold">What I check</dt>
                  <dd className="text-muted">{workflow.iCheck}</dd>
                </div>
                <div>
                  <dt className="font-semibold">What never goes in</dt>
                  <dd className="text-muted">{workflow.neverIn}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="team-standards"
        aria-labelledby="team-standards-title"
        className="scroll-mt-24 border-t border-border py-10"
      >
        <h2 id="team-standards-title" className="font-display text-2xl">
          What a team can standardize
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          AI use spreads one seller at a time unless someone sets the rules. These
          are the standards I would set as a team lead.
        </p>
        <ul className="mt-5 grid max-w-3xl gap-3 text-sm leading-6 sm:grid-cols-2">
          {aiTeamStandards.map((item) => (
            <li key={item} className="rounded-xl border border-border bg-card p-4">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-muted">
          For prompts you can copy and practice with fictional data, see the
          workflows and prompting lessons in{" "}
          <Link href="/builder-academy" className="font-semibold text-accent underline underline-offset-4">
            Builder Academy
          </Link>
          .
        </p>
      </section>

      <SourceAndEvidencePanel
        status="illustrative"
        limitations="Methodology: how I use AI in my own sales work, not a record of specific deals, customers or results. No customer data appears here. Verified selling experience is in Work."
      />
      <FieldNoteNextStep href="/work#gtm-strategy">
        See where this shows up in my work
      </FieldNoteNextStep>
    </PageMain>
  );
}
