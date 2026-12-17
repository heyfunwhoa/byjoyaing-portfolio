import { EvaluationDecisionPacket } from "@/components/field-notes/evaluation-decision-packet";
import { completePageMetadata } from "@/lib/page-metadata";
import { PageMain } from "@/components/page-main";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { ReadingProgress } from "@/components/field-notes/reading-progress";
import { OnThisPage } from "@/components/on-this-page";
import { SourceAndEvidencePanel } from "@/components/editorial/source-and-evidence-panel";
import { FieldNoteNextStep } from "@/components/field-notes/next-step";
import { DealJourney } from "@/components/field-notes/deal-journey";
import { ReadingPosition } from "@/components/editorial/reading-position";
import { fieldNoteBodies } from "@/lib/field-notes/bodies.ts";
import Link from "next/link";
import type { Metadata } from "next";

const note = fieldNoteBodies["enterprise-deal"];
const section = note.sections;
const links = note.links;

export const metadata: Metadata = completePageMetadata({
  alternates: { canonical: "/field-notes/enterprise-deal" },
  title: note.title,
  description: note.metaDescription,
}, "/field-notes/enterprise-deal");

export default function EnterpriseDealPage() {
  return (
    <PageMain>
      <ReadingProgress />
      <article className="min-w-0">
      <header className="border-b border-border py-8 sm:py-12">
        <FieldNoteBreadcrumb title={note.title} />
        <p className="mt-5 text-sm font-medium text-accent">Illustrative walkthrough</p>
        <h1 className="editorial-title mt-2">{note.title}</h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted">
          Follow a fictional security evaluation from early discovery to a buying decision. See what evidence you’d need before moving forward.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="#deal-walkthrough" className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-foreground">Start the walkthrough</a>
          <a href="#decision-packet" className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 text-sm font-semibold text-accent">Jump to the MEDDPICC decision packet</a>
        </div>
      </header>
      <OnThisPage compact items={[
        { id: "deal-walkthrough", label: "Walkthrough" },
        { id: "decision-packet", label: "Decision packet" },
        { id: "apply-the-approach", label: "Apply the approach" },
      ]} />
      {/* Sits under the compact section nav (about 50px tall), which shares the same sticky top. */}
      <ReadingPosition stickyTop="calc(var(--site-header-offset, 4rem) + 3.125rem)" />
      <section id="deal-walkthrough" aria-label="Illustrative deal walkthrough" className="min-w-0 scroll-mt-32 border-b border-border py-8">
        <DealJourney />
      </section>
      <EvaluationDecisionPacket />
      <section id="apply-the-approach" aria-labelledby="apply-title" className="scroll-mt-32 border-b border-border py-8">
        <h2 id="apply-title" className="font-display text-3xl">{section.learning.heading}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{section.learning.body}</p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <Link href={links.playbook.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">{links.playbook.label}</Link>
          <Link href={links.request.href} className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">{links.request.label}</Link>
        </div>
      </section>
      <SourceAndEvidencePanel
        status="illustrative"
        limitations="Both examples are fictional. The walkthrough ends with a pending decision. The packet uses synthetic test results and offers a recommendation without recording any actual purchase or approval."
      />
      <FieldNoteNextStep href="/experience#enterprise-sales">
        See how I run enterprise deals
      </FieldNoteNextStep>
      </article>
    </PageMain>
  );
}
