import { completePageMetadata } from "@/lib/page-metadata";
import { ProfessionalCaseStudy } from "@/components/editorial/professional-case-study";
import { WorkExplorer } from "@/components/work-explorer";
import type { Metadata } from "next";
import Link from "next/link";
import { PageMain } from "@/components/page-main";
import { ProjectStatusPill } from "@/components/project-status-pill";
import { directoryProjects } from "@/lib/project-directory";
import { portfolioEntries } from "@/lib/portfolio-registry";
import { publicStories } from "@/lib/public-stories";

const demonstrationSlugs = ["account-intelligence", "detector-coverage-atlas"] as const;

// Audience paths from docs/brand/brand-guidelines.md §2. Audience roles, not
// titles held. Every link points at evidence already on the site.
const hiringPaths = [
  {
    role: "A founding AE or Head of Sales",
    question: "Can she win the first customers, build the motion and develop the team, while still selling?",
    links: [
      { label: "How I'd build a motion at your stage", href: "/field-notes/build-the-motion" },
      { label: "Coaching and enablement story", href: "#people-leadership" },
      { label: "Career timeline", href: "/experience" },
    ],
  },
  {
    role: "A strategic enterprise AE",
    question: "Can she run complex security deals across technical, business and executive buyers?",
    links: [
      { label: "Enterprise selling story", href: "#enterprise-sales" },
      { label: "Strategic enterprise deal anatomy", href: "/field-notes/enterprise-deal" },
      { label: "Multithreading and stakeholder mapping", href: "/field-notes/multithreading" },
    ],
  },
  {
    role: "A GTM leadership role",
    question: "Can she build repeatable targeting, partner and positioning motions with other teams?",
    links: [
      { label: "GTM motions story", href: "#gtm-strategy" },
      { label: "Competitive intelligence field approach", href: "/work/competitive-intelligence-engine" },
      { label: "Early GTM and channel work", href: "/experience#career-details" },
    ],
  },
] as const;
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
  const demonstrations = demonstrationSlugs.flatMap((slug) => {
    const project = directoryProjects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });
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
        aria-labelledby="hiring-paths-heading"
        className="border-b border-border py-12 sm:py-16"
      >
        <h2 id="hiring-paths-heading" className="font-display text-3xl">
          Start with the role you&apos;re hiring for
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          The same professional evidence, read three ways. Each path starts with
          the story that answers your first question.
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {hiringPaths.map((path) => (
            <li
              key={path.role}
              className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-6"
            >
              <p className="editorial-eyebrow text-accent">Hiring for</p>
              <h3 className="mt-2 text-xl font-semibold">{path.role}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{path.question}</p>
              <ul className="mt-4 space-y-1">
                {path.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
                      >
                        {link.label} →
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
                      >
                        {link.label} →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-labelledby="featured-work-heading"
        className="border-b border-border py-12 sm:py-16"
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
      <section className="border-b border-border py-12" aria-label="Related professional work">
        <h2 className="font-display text-2xl">Related field systems</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {work.map((item) => (
            <article
              key={item.slug}
              className="rounded-xl border border-border bg-card p-6"
            >
              <p className="editorial-eyebrow text-accent">
                Professional practice
              </p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {item.summary}
              </p>
              <Link
                href={item.href}
                className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
              >
                Explore case study →
              </Link>
            </article>
          ))}
          <article className="rounded-xl border border-border p-6">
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
      <section className="py-12 sm:py-16" aria-labelledby="side-quest-demonstrations-heading">
        <p className="editorial-eyebrow text-accent">Side Quests / After the professional stories</p>
        <h2 id="side-quest-demonstrations-heading" className="mt-2 font-display text-3xl">
          Two workflows you can explore
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Independent projects I built on my own time, separate from my employer
          work.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {demonstrations.map((project) => (
            <article key={project.slug} className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-center gap-2">
                <ProjectStatusPill status={project.status} />
                <p className="text-xs font-semibold tracking-wide text-accent">Side Quest</p>
              </div>
              <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
              <Link
                href={project.caseStudyUrl}
                className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Open this Side Quest →
              </Link>
            </article>
          ))}
        </div>
        <Link
          href="/side-quests"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          All Side Quests →
        </Link>
      </section>
    </PageMain>
  );
}
