import { AccountIntelligenceWorkflow } from "@/components/account-intelligence-workflow";
import { CaseStudyContents } from "@/components/case-study-contents";
import { CommercialIntelligenceLab } from "@/components/commercial-intelligence-lab";
import { DisclosureSection } from "@/components/disclosure-section";
import { PageMain } from "@/components/page-main";
import { ProjectKindLabel } from "@/components/project-kind-label";
import { ProjectTechnologyStack } from "@/components/portfolio/technology-stack";
import { RelatedWork } from "@/components/related-work";
import { WorkCaseBreadcrumb } from "@/components/work-case-breadcrumb";

export function AccountIntelligenceCase() {
  return (
    <PageMain>
      <header className="border-b border-border py-12 sm:py-16">
        <WorkCaseBreadcrumb slug="account-intelligence" />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ProjectKindLabel slug="account-intelligence" />
          <p className="text-sm font-medium text-muted">Account Intelligence</p>
        </div>
        <h1
          id="problem-title"
          className="mt-2 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-6xl"
        >
          From market signals to commercial action.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          I turn market research, technical context and buyer insights into account strategies, discovery frameworks and repeatable field playbooks. My field experience informs the operating model below.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a
            className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 text-accent-foreground"
            href="#commercial-workflow"
          >
            Explore the workflow
          </a>
          <a className="inline-flex min-h-11 items-center text-accent underline" href="#workflow">Read the field examples</a>
        </div>
      </header>
      <CaseStudyContents
        sections={[
          { id: "commercial-workflow", label: "Interactive workflow" },
          { id: "workflow", label: "Field examples" },
          { id: "leadership", label: "Leadership and measurement" },
          { id: "architecture", label: "How evidence review works" },
          { id: "connected-title", label: "Related work" },
        ]}
      />
      <CommercialIntelligenceLab />
      <section
        id="workflow"
        aria-labelledby="workflow-title"
        className="scroll-mt-24 border-b border-border py-8"
      >
        <h2
          id="workflow-title"
          className="font-display text-3xl tracking-tight"
        >
          The work behind the examples
        </h2>
        <p className="mt-3 mb-5 max-w-2xl text-base leading-7 text-muted">
          Rapid7 and Truffle Security were my employers. The company links give product context, while my career entries describe my contribution.
        </p>
        <AccountIntelligenceWorkflow />
      </section>
      <section id="leadership" aria-labelledby="leadership-title" className="scroll-mt-24 border-b border-border py-10">
        <p className="text-sm font-medium text-muted">Proposed operating model</p>
        <h2 id="leadership-title" className="mt-2 font-display text-3xl tracking-tight">From individual execution to team capability</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted">The same research discipline can support a seller’s account plan or a leader’s repeatable coaching and resource allocation process. This is a proposed leadership application, not a claim of having operated a sales organization.</p>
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
            ["Research efficiency", "Median research minutes per reviewed account."],
            ["Evidence quality", "Supported claims divided by sampled claims; track freshness and corrections."],
            ["Pipeline contribution", "Qualified pipeline from reviewed accounts, using agreed attribution rules."],
            ["Conversion", "Qualified opportunities divided by reviewed accounts in a fixed cohort."],
            ["Discovery quality", "Share of sampled calls with validated buyer problems and documented next steps."],
            ["Unit economics", "Research labor and tool costs divided by qualified opportunities; report unavailable when denominator is zero."],
            ["Adoption", "Active users of the workflow divided by eligible team members."],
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
      </DisclosureSection>
      <ProjectTechnologyStack slug="account-intelligence" />
      <section
        className="border-t border-border py-8"
        aria-labelledby="connected-title"
      >
        <h2 id="connected-title" className="font-display text-2xl">
          Related work
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted">These are complementary projects and learning resources, not live integrations. Private research and operating data stay in their owning systems.</p>
        <div className="my-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Security Market Map", "Market categories and competitive context", "https://github.com/heyfunwhoa/security-market-map"],
            ["Account Signal Engine", "Research and evidence review (private project; represented here)", "#commercial-workflow"],
            ["GTM Revenue OS", "Capacity, commercial planning and resource allocation", "/work/gtm-operating-plan"],
            ["Field Notes", "Discovery, qualification and enterprise execution", "/field-notes"],
            ["Builder Academy", "Technical learning and responsible AI practice", "/builder-academy"],
            ["Technical Docs Platform", "Documentation, governance and quality standards (private project)", null],
          ].map(([name, description, href]) => (
            <div key={name} className="rounded-xl border border-border bg-card p-4">
              {href ? <a className="font-medium text-accent underline underline-offset-4" href={href}>{name}</a> : <p className="font-medium">{name}</p>}
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </div>
          ))}
        </div>
        <RelatedWork slug="account-intelligence" />
      </section>
    </PageMain>
  );
}
