import { completePageMetadata } from "@/lib/page-metadata";
import { ProjectTechnologyStack } from "@/components/portfolio/technology-stack";
import { DisclosureSection } from "@/components/disclosure-section";
import { AccountIntelligenceCase } from "@/components/account-intelligence-case";
import { AtlasCase } from "@/components/atlas-case";
import { CompetitiveIntelligenceCase } from "@/components/competitive-intelligence-case";
import { CustomerFeedbackCase } from "@/components/customer-feedback-case";
import { FieldAssetCase } from "@/components/field-asset-case";
import { RelatedWork } from "@/components/related-work";
import { ProjectReturnLink } from "@/components/project-case-navigation";
import { PageMain } from "@/components/page-main";
import { SampleRecordView } from "@/components/sample-record";
import { WorkCaseBreadcrumb } from "@/components/work-case-breadcrumb";
import { CaseStudyContents } from "@/components/case-study-contents";
import { GtmRevenueSystem } from "@/components/gtm-revenue-system";
import { ProjectStoryLead } from "@/components/project-story-lead";
import { ProjectKindLabel } from "@/components/project-kind-label";
import { gtmRevenueWorkflows, walkthroughAction } from "@/lib/project-presentation";
import { projects } from "@/lib/portfolio";
import { isListedProject } from "@/lib/portfolio-registry";
import { robotsNoindex } from "@/lib/indexing";
import { findUseCase, salesProject, sampleFor } from "@/lib/sales";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = salesProject(slug);
  if (!project) {
    return { title: "Project" };
  }
  return completePageMetadata(
    {
    title: project.title,
    description: project.sales.salesQuestion,
    ...(isListedProject(slug) ? {} : { robots: robotsNoindex }),
  },
    `/work/${slug}`,
  );
}

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section-enter scroll-mt-24 flex flex-col gap-3 border-t border-border py-8">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="max-w-2xl space-y-3 text-base leading-7 text-muted">
        {children}
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = salesProject(slug);
  if (!project) {
    notFound();
  }

  if (slug === "account-intelligence") {
    return <AccountIntelligenceCase />;
  }

  if (slug === "customer-feedback-intelligence") {
    return <CustomerFeedbackCase />;
  }

  if (slug === "competitive-intelligence-engine") {
    return <CompetitiveIntelligenceCase />;
  }

  if (slug === "detector-coverage-atlas") {
    return <AtlasCase />;
  }

  if (
    slug === "product-release-intelligence" ||
    slug === "truffle-camp" ||
    slug === "partner-gtm-engine"
  ) {
    return <FieldAssetCase slug={slug} />;
  }

  const { sales } = project;
  const useCase = sales.useCase ? findUseCase(sales.useCase) : undefined;
  const sample = sampleFor(slug);

  return (
    <PageMain>
      <div className="grid gap-12 border-b border-border py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <aside className="order-2 flex flex-col gap-6 lg:sticky lg:top-24 lg:order-1 lg:self-start">
          {useCase ? (
            <p className="text-sm leading-6 text-muted">
              <Link
                href={`/projects?category=${useCase.id === "account" ? "accounts" : "revenue"}#directory`}
                className="link-rule inline-flex min-h-11 items-center font-medium text-foreground"
              >
                {useCase.title}
              </Link>
            </p>
          ) : (
            <p className="text-sm leading-6 text-muted">
              Not filed under a sales use case.
            </p>
          )}
          <p className="text-sm text-muted">Lifecycle: {project.phase}</p>
          <Suspense fallback={<Link href="/projects#directory" className="link-rule inline-flex min-h-11 w-fit items-center text-sm font-medium text-accent">Browse the project directory</Link>}>
            <ProjectReturnLink sidebar />
          </Suspense>
        </aside>

        <article className="order-1 flex min-w-0 flex-col gap-8 lg:order-2">
          <header className="flex flex-col gap-5">
            <WorkCaseBreadcrumb slug={slug} />
            <ProjectKindLabel slug={slug} />
            <h1 className="max-w-3xl font-display text-4xl leading-[1.12] tracking-tight text-foreground sm:text-6xl">
              {project.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-foreground">
              {sales.salesQuestion}
            </p>
          </header>

          <CaseStudyContents
            sections={[
              { id: "contribution", label: "My role" },
              { id: "example", label: "See the example" },
              { id: "outcome", label: sales.result.kind === "measured" ? "What changed" : "Evidence" },
              { id: "problem", label: "The problem" },
              { id: "links", label: "Sources and links" },
              { id: "how-it-works", label: "How it works" },
            ]}
          />

          <ProjectStoryLead
            problem={project.problem.summary}
            why={project.problem.why}
            without={project.problem.without}
            contribution={sales.myRole}
            example={
              sample ? (
                <SampleRecordView sample={sample} />
              ) : (
                <p className="text-base leading-7 text-muted">
                  {project.mvp.version} This version tests: {project.mvp.question}
                </p>
              )
            }
          />

          <dl className="grid max-w-2xl gap-5 text-base leading-7 sm:grid-cols-2">
            <div>
              <dt className="font-medium text-foreground">Who uses it</dt>
              <dd className="text-muted">{sales.userMoment}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">
                Decision it enables
              </dt>
              <dd className="text-muted">{sales.decision}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">What it produces</dt>
              <dd className="text-muted">{sales.produces}</dd>
            </div>
          </dl>
          {gtmRevenueWorkflows.some((workflow) => workflow.slug === slug) ? (
            <GtmRevenueSystem current={slug} />
          ) : (
            <Link
              href={walkthroughAction.href}
              className="inline-flex min-h-11 w-fit items-center text-sm font-semibold text-accent underline underline-offset-4"
            >
              {walkthroughAction.label}
            </Link>
          )}
          <details className="rounded-xl border border-border bg-card p-4">
            <summary className="min-h-11 cursor-pointer content-center rounded-sm py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              Workflow and next steps
            </summary>
            <dl className="mt-4 grid gap-4 text-sm leading-6">
              <div>
                <dt className="font-medium text-foreground">
                  Inputs → review → output
                </dt>
                <dd className="text-muted">{sales.pipeline}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Planned next</dt>
              <dd className="text-muted">{sales.plannedNext}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">
                Technologies in this repo or a linked project
              </dt>
              <dd className="text-muted">{sales.implementedTech}</dd>
            </div>
          </dl>
          </details>

          <ProjectTechnologyStack slug={project.slug} />

          <div className="grid gap-4">
            {sales.fieldAsset ? (
              <section className="border border-accent/50 bg-card p-5">
                <h2 className="text-sm font-medium text-accent">
                  What a team actually used
                </h2>
                <p className="mt-2 text-base leading-7 text-foreground">
                  {sales.fieldAsset}
                </p>
              </section>
            ) : null}
          </div>

          <Block
            id="outcome"
            title={
              sales.result.kind === "measured"
                ? "What is on record"
                : "Metric to test"
            }
          >
            <p>{sales.result.text}</p>
          </Block>

          <Block id="links" title="Links">
            {sales.links.length === 0 ? (
              <p>Explore the workflow and supporting detail below.</p>
            ) : (
              <ul className="space-y-2">
                {sales.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="link-rule text-foreground"
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http") ? "noreferrer" : undefined
                      }
                    >
                      {link.label}
                      {link.href.startsWith("http") ? (
                        <span className="sr-only"> (opens in a new tab)</span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Block>

          <DisclosureSection
            id="how-it-works"
            title="How it works"
            className="my-6"
          >
            <div className="flex flex-col gap-6 text-base leading-7 text-muted">
              <section id="where-it-stands" className="scroll-mt-24 flex flex-col gap-2">
                <h3 className="font-medium text-foreground">Project overview</h3>
                <p>{sales.maturityDetail}</p>
                <p>{sales.workingToday}</p>
                {sales.proposedSoftware ? <p>{sales.proposedSoftware}</p> : null}
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">
                  What I was working from
                </h3>
                <p>{project.evidence}</p>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">Workflow</h3>
                <p>{project.workflow.join(" → ")}</p>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">
                  In plain language
                </h3>
                <p>{project.systemPlain.join(" → ")}</p>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">Implementation notes</h3>
                <p>
                  Proposed architecture. The technology section identifies what
                  each project uses today.
                </p>
                <p>{project.systemTechnical.join(" · ")}</p>
                <p>{project.dataModel.join(" · ")}</p>
                <p>{project.prototype}</p>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">Goals</h3>
                <ul className="list-disc space-y-1 pl-5">
                  {project.goals.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h3 className="font-medium text-foreground">Out of scope</h3>
                <ul className="list-disc space-y-1 pl-5">
                  {project.nonGoals.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">
                  Metrics I would watch
                </h3>
                <p>
                  These are not results unless the section above says they are
                  on record.
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  {project.metrics.operational.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  {project.metrics.behavioral.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  {project.metrics.business.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{project.hypothesis}</p>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">Tradeoffs</h3>
                <ul className="list-disc space-y-1 pl-5">
                  {project.tradeoffs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="font-medium text-foreground">
                  What I would build next
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  {project.next.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </DisclosureSection>

          <RelatedWork slug={slug} />
        </article>
      </div>
    </PageMain>
  );
}
