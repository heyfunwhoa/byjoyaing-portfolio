import { completePageMetadata } from "@/lib/page-metadata";
import { EvidencePanel } from "@/components/editorial/evidence-panel";
import { FieldExamples } from "@/components/editorial/field-examples";
import { anonymizedDeal } from "@/lib/work/anonymized-deal";
import { LeadershipLevels } from "@/components/editorial/leadership-levels";
import { evidencePanels } from "@/lib/work/evidence";
import { ProfessionalCaseStudy } from "@/components/editorial/professional-case-study";
import { WorkExplorer } from "@/components/work-explorer";
import type { Metadata } from "next";
import Link from "next/link";
import { contactHref } from "@/lib/contact-reasons";
import { riseIndex } from "@/lib/motion";
import { PageMain } from "@/components/page-main";
import { portfolioEntries } from "@/lib/portfolio-registry";
import { projects } from "@/lib/portfolio";
import { publicStories } from "@/lib/public-stories";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/work" },
    openGraph: { url: "/work" },
    title: "Work: Enterprise Sales, Coaching & GTM",
    description:
      "Kristen Aing's verified professional work: hands-on enterprise cybersecurity selling, coaching and enablement alongside a personal quota, and GTM playbooks and channel programs.",
  },
  "/work",
);
export default function WorkPage() {
  const work = portfolioEntries.filter((entry) => entry.kind === "work");
  return (
    <PageMain>
      <section className="border-b border-border py-12 sm:py-16">
        <p className="text-sm font-medium text-muted">
          Work · People, Strategy, Systems
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.16] tracking-normal sm:text-5xl">
          Enterprise selling, coaching and GTM work.
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted">
          Verified professional contributions: how I own enterprise opportunities,
          coach and onboard sellers, and build field playbooks. For employers,
          titles and dates, see{" "}
          <Link href="/experience" className="font-semibold text-accent underline underline-offset-4">Experience</Link>.
        </p>
      </section>
      <section
        aria-labelledby="featured-work-heading"
        className="section-enter border-b border-border py-12 sm:py-16"
      >
        <h2 id="featured-work-heading" className="mt-2 font-display text-3xl">
          Selected work
        </h2>
        <WorkExplorer
          stories={publicStories.map((story) => (
            <ProfessionalCaseStudy
              key={story.id}
              title={story.title}
              context={story.context}
              challenge={story.challenge}
              scope={story.scope}
              collaboration={story.collaboration}
              role={story.contribution}
              example={
                evidencePanels[story.id] ? (
                  <>
                    <EvidencePanel panel={evidencePanels[story.id]} />
                    {story.id === "enterprise-selling" ? (
                      <section id="anonymized-deal" aria-labelledby="anonymized-deal-title" className="mt-6 scroll-mt-24 rounded-xl border border-border bg-background p-4 sm:p-6">
                        <p className="text-sm font-medium text-accent">Professional experience · Anonymized</p>
                        <h4 id="anonymized-deal-title" className="mt-1 font-display text-xl">One deal, start to finish</h4>
                        <dl className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-2">
                          {[
                            ["Company", anonymizedDeal.company],
                            ["Industry", anonymizedDeal.industry],
                            ["Buying group", anonymizedDeal.buyingGroup],
                            ["Sales cycle", anonymizedDeal.cycle],
                          ].map(([term, detail]) => (
                            <div key={term} className="min-w-0 rounded-lg border border-border bg-card p-3">
                              <dt className="font-semibold">{term}</dt>
                              <dd className="mt-1 text-muted">{detail}</dd>
                            </div>
                          ))}
                          <div className="min-w-0 rounded-lg border border-border border-s-2 border-s-accent bg-card p-3 sm:col-span-2">
                            <dt className="font-semibold">Outcome</dt>
                            <dd className="mt-1 text-muted">{anonymizedDeal.outcome}.</dd>
                          </div>
                        </dl>
                        <p className="mt-3 text-xs leading-5 text-muted">{anonymizedDeal.privacy}</p>
                      </section>
                    ) : null}
                    {story.id === "competitive-evidence" ? (
                      <section id="field-examples" aria-labelledby="field-examples-title" className="mt-6 scroll-mt-24 rounded-xl border border-border bg-background p-4 sm:p-6">
                        <p className="text-sm font-medium text-accent">Professional experience</p>
                        <h4 id="field-examples-title" className="mt-1 font-display text-xl">Two field examples, with sources</h4>
                        <p className="mt-2 mb-4 max-w-2xl text-sm leading-6 text-muted">
                          I&apos;ve worked at Rapid7 and Truffle Security. The company links give product context; the career entries describe my contribution.
                        </p>
                        <FieldExamples />
                      </section>
                    ) : null}
                  </>
                ) : undefined
              }
              execution={story.execution}
              decisions={story.decision}
              evidence={story.evidence}
              reflection={story.takeaway}
              relatedItems={story.related}
              requestHref={`/contact?example=${story.id}`}
            />
          ))}
        />
        <div className="mt-6 flex flex-wrap gap-x-6">
          <Link href="/about#how-i-work" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">How I approach the work →</Link>
          <Link href="/field-notes/build-the-motion" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">How I&apos;d build a motion at your stage →</Link>
        </div>
      </section>
      <LeadershipLevels />
      <section className="section-enter border-b border-border py-12" aria-label="Related professional work">
        <h2 className="font-display text-2xl">More professional evidence</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {work.map((item, index) => (
            <article
              key={item.slug}
              style={riseIndex(index)}
              className="card-lift rise-in rounded-xl border border-border bg-card p-6"
            >
              <p className="editorial-eyebrow text-accent">
                Professional practice
              </p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {item.summary}
              </p>
              {projects.find((project) => project.slug === item.slug)?.mvp?.version ? (
                <p className="mt-2 text-sm leading-6">
                  <span className="font-medium">What I built:</span>{" "}
                  {projects.find((project) => project.slug === item.slug)?.mvp?.version}
                </p>
              ) : null}
              <Link
                href={item.href}
                className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
              >
                Explore case study →
              </Link>
            </article>
          ))}
          <article style={riseIndex(work.length)} className="card-lift rise-in rounded-xl border border-border p-6">
            <p className="editorial-eyebrow text-muted">Career context</p>
            <h3 className="mt-2 text-xl font-semibold">
              Career and leadership experience
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Work extends beyond any one project: complex enterprise deals,
              coaching, onboarding, technical discovery, and cross-functional
              GTM improvements.
            </p>
            <Link
              href="/experience"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
            >
              View professional timeline →
            </Link>
          </article>
        </div>
      </section>
      <section className="section-enter py-12 sm:py-16" aria-labelledby="independent-builds-heading">
        <h2 id="independent-builds-heading" className="font-display text-2xl">
          Next steps
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Want to talk about a role or the team you are building? Get in touch.
          Projects I built on my own time, separate from employer work, live in
          Side Quests.
        </p>
        <Link
          href={contactHref("role")}
          className="mt-4 mr-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Get in touch →
        </Link>
        <Link
          href="/side-quests"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          See Side Quests →
        </Link>
      </section>
    </PageMain>
  );
}
