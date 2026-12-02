import { CaseStudyContents } from "@/components/case-study-contents";
import { DisclosureSection } from "@/components/disclosure-section";
import { EvidencePipelineMap } from "@/components/evidence-pipeline-map";
import { PageMain } from "@/components/page-main";
import { PortfolioExample } from "@/components/portfolio-example";
import { ProjectKindLabel } from "@/components/project-kind-label";
import { ProjectTechnologyStack } from "@/components/portfolio/technology-stack";
import { RelatedWork } from "@/components/related-work";
import { WorkCaseBreadcrumb } from "@/components/work-case-breadcrumb";
import { portfolioExamples } from "@/lib/portfolio-examples";
import Link from "next/link";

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
          A signal feed for the accounts a seller owns
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          An independent design for one seller: sync assigned accounts, classify
          public signals such as funding, leadership changes and hiring, and draft
          outreach that cites the specific event. It is a workflow design with a
          synthetic walkthrough, not employer software.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          The field work that shaped it, threat-intelligence playbooks at Rapid7
          and discovery resources at Truffle Security, is professional experience.
          It lives in{" "}
          <Link href="/work#gtm-strategy" className="font-semibold text-accent underline underline-offset-4">
            Work
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a
            className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 text-accent-foreground"
            href="#guided-example"
          >
            See the example
          </a>
        </div>
      </header>
      <CaseStudyContents
        sections={[
          { id: "guided-example", label: "See the example" },
          { id: "architecture", label: "How evidence review works" },
          { id: "connected-title", label: "Related work" },
        ]}
      />
      <PortfolioExample example={portfolioExamples["account-intelligence"]} />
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
