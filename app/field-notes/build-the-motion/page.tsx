import { salesMotionPhases, stageEntryPoints } from "@/lib/field-notes/sales-motion";
import { completePageMetadata } from "@/lib/page-metadata";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { ReadingProgress } from "@/components/field-notes/reading-progress";
import { SourceAndEvidencePanel } from "@/components/editorial/source-and-evidence-panel";
import { FieldNoteNextStep } from "@/components/field-notes/next-step";
import { PageMain } from "@/components/page-main";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/field-notes/build-the-motion" },
    openGraph: { url: "/field-notes/build-the-motion" },
    title: "How I'd Build a Motion at Your Stage",
    description:
      "A sell-first plan for building a sales motion and the team behind it, adapted to founder-led sales, early repeatability or scaling established demand.",
  },
  "/field-notes/build-the-motion",
);

export default function BuildTheMotionPage() {
  return (
    <PageMain>
      <ReadingProgress />
      <header className="border-b border-border py-14">
        <FieldNoteBreadcrumb title="How I'd Build a Motion at Your Stage" />
        <p className="editorial-eyebrow mt-8 text-muted">
          Field practice · Illustrative model · Short read
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Sell first. Build the team from what closes.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          Each phase ends with a gate and a clear next build: who joins, why,
          and what they inherit. I keep carrying a number throughout, so the
          playbook stays honest because I&apos;m still using it.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          For a founder, that means the first seller is also building the
          motion. For a sales leader, it means the playbook comes from real
          deals rather than a slide.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          <strong>Use this when:</strong> a team needs a repeatable sales
          motion and a plan for the people who will run it, whether the founder
          is still selling, the first segment is starting to repeat, or demand
          is outgrowing the team.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a href="#your-stage" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Start from your stage</a>
          <a href="#first-90-days" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">See the worked 90-day plan</a>
        </div>
      </header>
      <section
        id="your-stage"
        className="scroll-mt-24 border-b border-border py-10"
        aria-labelledby="your-stage-title"
      >
        <h2 id="your-stage-title" className="font-display text-2xl">
          Where you are decides where I start.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          The same three phases apply, but I join at the one your company is
          already in. In every case I carry a number, so the playbook comes
          from deals I am working.
        </p>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {stageEntryPoints.map((entry) => {
            const phase = salesMotionPhases.find((item) => item.id === entry.phase);
            return (
              <li key={entry.id} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-xl">{entry.title}</h3>
                <dl className="mt-4 space-y-3 text-sm leading-6">
                  <div><dt className="font-semibold">You have</dt><dd className="text-muted">{entry.youHave}</dd></div>
                  <div><dt className="font-semibold">Where I start</dt><dd className="text-muted">{entry.whereIStart}</dd></div>
                  <div><dt className="font-semibold">What I carry</dt><dd className="text-muted">{entry.iCarry}</dd></div>
                  <div><dt className="font-semibold">What I build first</dt><dd className="text-muted">{entry.firstBuild}</dd></div>
                </dl>
                {phase ? (
                  <p className="mt-4 border-t border-border pt-4 text-sm leading-6">
                    <strong>Joins at:</strong> {phase.title}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>
      <section
        id="phases"
        className="scroll-mt-24 py-10"
        aria-labelledby="phases-title"
      >
        <h2 id="phases-title" className="font-display text-2xl">
          Three phases, three gates.
        </h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {salesMotionPhases.map((phase) => (
            <li
              key={phase.id}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="text-xs font-medium text-muted">{phase.window}</p>
              <h3 className="mt-2 font-display text-xl">{phase.title}</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                {phase.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 border-t border-border pt-4 text-sm leading-6">
                <strong>Gate:</strong> {phase.gate}
              </p>
              <p className="mt-3 text-sm leading-6">
                <strong>Team:</strong> {phase.team}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section id="first-90-days" className="scroll-mt-24 border-t border-border py-10" aria-labelledby="ninety-days-title">
        <p className="text-sm font-medium text-accent">Fictional startup scenario</p>
        <h2 id="ninety-days-title" className="mt-1 font-display text-2xl">The first 90 days with a founding AE</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">A founder has a few customers for a developer-security product, helps run evaluations, and is hiring their first enterprise AE. I’d start with the buyer and problem the founder can already describe from experience.</p>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          <li className="rounded-xl border border-border bg-card p-5 text-sm leading-6"><h3 className="font-semibold">Days 1–30 · Test one segment</h3><p className="mt-2">Review founder-led wins and losses, choose one buyer and use case, and run discovery. Track which conversations produce buyer-confirmed pain and a next step.</p></li>
          <li className="rounded-xl border border-border bg-card p-5 text-sm leading-6"><h3 className="font-semibold">Days 31–60 · Test the evaluation</h3><p className="mt-2">Run bounded evaluations only where buyers agree on criteria. Review MEDDPICC evidence weekly: what buyers confirmed, what is still inferred, and who owns each next conversation.</p></li>
          <li className="rounded-xl border border-border bg-card p-5 text-sm leading-6"><h3 className="font-semibold">Days 61–90 · Decide what to repeat</h3><p className="mt-2">Compare deals and losses with the founder. Document the outreach, discovery, and evaluation that others can repeat. Defer hiring if the segment or conversion is still unproven.</p></li>
        </ol>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted"><strong>Weekly review:</strong> compare qualified next steps, lost or deferred deals, and evaluation wait time. Add an AE if qualified work exceeds selling capacity, an SE if agreed tests queue up, or outbound support when a proven segment needs more conversations.</p>
      </section>
      <section
        id="first-hire"
        className="scroll-mt-24 border-t border-border py-10"
        aria-labelledby="first-hire-title"
      >
        <h2 id="first-hire-title" className="font-display text-2xl">
          When I&apos;d make the first hire
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          One trigger matters most: I&apos;m turning away qualified pipeline.
          In practice that means three to five outbound closes with the same
          buyer and use case, and more qualified opportunities than one seller
          can work. The bottleneck decides the role.
        </p>
        <ul className="mt-5 grid max-w-3xl gap-3 text-sm leading-6 sm:grid-cols-3">
          <li className="rounded-xl border border-border bg-card p-4">
            <strong>Pipeline outgrows me:</strong> hire an AE onto the written
            playbook.
          </li>
          <li className="rounded-xl border border-border bg-card p-4">
            <strong>Evaluations queue up:</strong> add SE capacity before
            another seller.
          </li>
          <li className="rounded-xl border border-border bg-card p-4">
            <strong>Meetings are the constraint:</strong> add outbound support
            against the accounts that already convert.
          </li>
        </ul>
      </section>
      <section id="conversation" className="scroll-mt-24 border-t border-border py-10">
        <h2 className="font-display text-2xl">Talk through your stage</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          The timeline flexes with the team, the market and how much pipeline
          already exists. I&apos;m happy to walk through how the gates would
          apply to a specific company.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground"
        >
          Get in touch →
        </Link>
      </section>
      <SourceAndEvidencePanel
        status="illustrative"
        limitations="A proposed operating approach, not a record of past roles; timelines flex with stage, market and existing pipeline. Verified selling, coaching and GTM contributions are in Work."
      />
      <FieldNoteNextStep href="/work#gtm-strategy">
        See how I built playbooks and channel programs
      </FieldNoteNextStep>
    </PageMain>
  );
}
