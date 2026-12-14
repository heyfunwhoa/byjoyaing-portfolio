import { CaseStudyContents } from "@/components/case-study-contents";
import { CommercialIntelligenceLab } from "@/components/commercial-intelligence-lab";
import { DisclosureSection } from "@/components/disclosure-section";
import { EvidencePipelineMap } from "@/components/evidence-pipeline-map";
import { PageMain } from "@/components/page-main";
import { ProjectKindLabel } from "@/components/project-kind-label";
import { ProjectTechnologyStack } from "@/components/portfolio/technology-stack";
import { RelatedWork } from "@/components/related-work";
import { WorkCaseBreadcrumb } from "@/components/work-case-breadcrumb";
import Link from "next/link";

export function AccountIntelligenceCase() {
  return (
    <PageMain>
      <header className="border-b border-border py-12 sm:py-16">
        <WorkCaseBreadcrumb slug="account-intelligence" />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ProjectKindLabel slug="account-intelligence" />
          <p className="text-sm font-medium text-muted">Account Signals</p>
        </div>
        <h1
          id="problem-title"
          className="mt-2 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-6xl"
        >
          A signal feed for the accounts a seller owns
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          A personal design for one seller: sync assigned accounts, classify
          public signals such as funding, leadership changes and hiring, and draft
          outreach that cites the specific event. It is a workflow design with a
          synthetic walkthrough, not employer software.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          The field work that shaped it, threat-intelligence playbooks at Rapid7
          and discovery resources at Truffle Security, is professional experience.
          It lives in{" "}
          <Link href="/experience#gtm-strategy" className="font-semibold text-accent underline underline-offset-4">
            Experience
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a
            className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 text-accent-foreground"
            href="#commercial-workflow"
          >
            Try the workflow
          </a>
        </div>
      </header>
      <CaseStudyContents
        sections={[
          { id: "commercial-workflow", label: "Interactive workflow" },
          { id: "leadership", label: "Leadership and measurement" },
          { id: "architecture", label: "How evidence review works" },
          { id: "connected-title", label: "Related work" },
        ]}
      />
      <CommercialIntelligenceLab />
      <section id="leadership" aria-labelledby="leadership-title" className="scroll-mt-24 border-b border-border py-10">
        <p className="text-sm font-medium text-muted">Leadership and measurement</p>
        <h2 id="leadership-title" className="mt-2 font-display text-3xl tracking-tight">From individual execution to team capability</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted">The same research discipline can support a seller’s account plan or a leader’s repeatable coaching and resource allocation process. I’ve coached sellers while carrying my own quota. Here’s how I’d use this approach with a team.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Research accounts", "Define ICP and evidence standards"],
            ["Identify stakeholders", "Coach persona mapping and discovery"],
            ["Prioritize opportunities", "Allocate team capacity and review tradeoffs"],
            ["Validate hypotheses", "Coach qualification and inspect pipeline quality"],
            ["Capture buyer feedback", "Refine positioning and field playbooks"],
          ].map(([seller, leader]) => (
            <div key={seller} className="rounded-xl border border-border bg-card p-4 text-sm leading-6">
              <p className="text-muted">Seller: {seller}</p><p className="mt-1 font-medium">Leader: {leader}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-8 font-display text-2xl">How I would measure value</h3>
        <p className="mt-2 text-sm text-muted">Proposed measures only. Establish a baseline and compare equivalent account cohorts before attributing improvements.</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["Research time", "How long it takes to research an account well enough to act."],
            ["Evidence quality", "How many claims in a sample hold up against their source."],
            ["Conversion", "How many researched accounts become qualified opportunities."],
            ["Adoption", "How many sellers on the team actually use the workflow."],
          ].map(([label, detail]) => (
            <div key={label} className="rounded-lg border border-border p-4"><dt className="font-semibold">{label}</dt><dd className="mt-1 text-sm leading-6 text-muted">{detail}</dd></div>
          ))}
        </dl>
      </section>
      <DisclosureSection
        id="architecture"
        title="How evidence review works"
        className="my-6"
      >
        <h2 id="architecture-title" className="font-display text-2xl">
          A source a reader can check
        </h2>
        <div
          id="design-decisions"
          className="mt-3 max-w-2xl space-y-3 text-base leading-7"
        >
          <p id="decisions-title">
            A research workflow should preserve the source address, capture date and content hash, and distinguish documented facts from interpretation.
          </p>
          <p id="outcomes-title">
            If the same address returns different text, the research workflow
            flags the change for review and keeps the earlier copy.
          </p>
        </div>
        <EvidencePipelineMap />
      </DisclosureSection>
      <ProjectTechnologyStack slug="account-intelligence" />
      <section
        className="border-t border-border py-8"
        aria-labelledby="connected-title"
      >
        <h2 id="connected-title" className="font-display text-2xl">
          Related work
        </h2>
        <RelatedWork slug="account-intelligence" />
      </section>
    </PageMain>
  );
}
