import { completePageMetadata } from "@/lib/page-metadata";
import { EnterpriseStakeholderMap } from "@/components/editorial/enterprise-stakeholder-map";
import { ProfessionalCaseStudy } from "@/components/editorial/professional-case-study";
import { WorkExplorer } from "@/components/work-explorer";
import type { Metadata } from "next";
import Link from "next/link";
import { riseIndex } from "@/lib/motion";
import { PageMain } from "@/components/page-main";
import { portfolioEntries } from "@/lib/portfolio-registry";
import { projects } from "@/lib/portfolio";
import { publicStories } from "@/lib/public-stories";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/work" },
    openGraph: { url: "/work" },
    title: "Work",
    description:
      "Enterprise cybersecurity sales, revenue leadership, coaching and evidence-led GTM work.",
  },
  "/work",
);
export default function WorkPage() {
  const work = portfolioEntries.filter((entry) => entry.kind === "work");
  return (
    <PageMain>
      <section className="border-b border-border py-12 sm:py-16">
        <p className="text-sm font-medium text-muted">
          Work / Professional experience
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.16] tracking-normal sm:text-5xl">
          People. Strategy. Systems.
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-muted">
          Professional contributions in selling, coaching, and GTM. Explore how I
          own enterprise opportunities, develop field playbooks and help teammates
          build their skills.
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
              scope={story.scope}
              collaboration={story.collaboration}
              role={story.contribution}
              example={story.id === "enterprise-selling" ? <EnterpriseStakeholderMap /> : undefined}
              execution={
                <>
                  <p>{story.execution}</p>
                  <p className="mt-3">
                    <strong>Judgment behind the approach:</strong>{" "}
                    {story.decision}
                  </p>
                </>
              }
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
      <section className="section-enter border-b border-border py-12" aria-label="Related professional work">
        <h2 className="font-display text-2xl">Related field systems</h2>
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
          Builds
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Projects I built on my own time, separate from my employer work, live
          in Side Quests.
        </p>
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
