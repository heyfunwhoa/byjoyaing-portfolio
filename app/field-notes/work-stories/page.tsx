import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { EvidencePanel } from "@/components/editorial/evidence-panel";
import { FieldExamples } from "@/components/editorial/field-examples";
import { ProfessionalCaseStudy } from "@/components/editorial/professional-case-study";
import { PageMain } from "@/components/page-main";
import { robotsNoindex } from "@/lib/indexing";
import { completePageMetadata } from "@/lib/page-metadata";
import { publicStories } from "@/lib/public-stories";
import { anonymizedDeal } from "@/lib/work/anonymized-deal";
import { evidencePanels } from "@/lib/work/evidence";
import type { Metadata } from "next";
import Link from "next/link";

/**
 * Holding area for the long Experience stories (moved from /experience on Dec 14, 2026).
 * Experience shows a short version of each and links here. Not indexed while it's being reworked.
 */
export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/field-notes/work-stories" },
    openGraph: { url: "/field-notes/work-stories" },
    title: "The full work stories",
    description:
      "The longer versions of the three Experience stories: enterprise sales, coaching and GTM strategy.",
    robots: robotsNoindex,
  },
  "/field-notes/work-stories",
);

const anchors = {
  "enterprise-selling": "enterprise-sales",
  "team-enablement": "people-leadership",
  "competitive-evidence": "gtm-strategy",
} as const;

export default function WorkStoriesPage() {
  return (
    <PageMain>
      <header className="border-b border-border py-14">
        <FieldNoteBreadcrumb title="The full work stories" />
        <h1 className="mt-8 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          The full work stories.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          The longer versions of the three stories on{" "}
          <Link
            href="/experience#selected-work"
            className="font-semibold text-accent underline underline-offset-4"
          >
            Experience
          </Link>
          .
        </p>
      </header>
      {publicStories.map((story) => (
        <section
          key={story.id}
          id={anchors[story.id]}
          aria-label={story.area}
          className="scroll-mt-24 border-b border-border py-10"
        >
          <p className="editorial-eyebrow text-accent">{story.area}</p>
          <ProfessionalCaseStudy
            title={story.title}
            context={story.context}
            challenge={story.challenge}
            scope={story.scope}
            collaboration={story.collaboration}
            role={story.contribution}
            leadExample={
              story.id === "enterprise-selling" ? (
                <section
                  id="anonymized-deal"
                  aria-labelledby="anonymized-deal-title"
                  className="mt-6 scroll-mt-24 rounded-xl border border-border bg-background p-4 sm:p-6"
                >
                  <p className="text-sm font-medium text-accent">
                    Professional experience · Anonymized
                  </p>
                  <h4
                    id="anonymized-deal-title"
                    className="mt-1 font-display text-xl"
                  >
                    One deal, start to finish
                  </h4>
                  <dl className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-2">
                    <div className="min-w-0 rounded-lg border border-s-2 border-border border-s-accent bg-card p-3 sm:col-span-2">
                      <dt className="font-semibold">Outcome</dt>
                      <dd className="mt-1 text-muted">
                        {anonymizedDeal.outcome}.
                      </dd>
                    </div>
                    {[
                      ["Company", anonymizedDeal.company],
                      ["Industry", anonymizedDeal.industry],
                      ["Buying group", anonymizedDeal.buyingGroup],
                      ["Sales cycle", anonymizedDeal.cycle],
                    ].map(([term, detail]) => (
                      <div
                        key={term}
                        className="min-w-0 rounded-lg border border-border bg-card p-3"
                      >
                        <dt className="font-semibold">{term}</dt>
                        <dd className="mt-1 text-muted">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-xs leading-5 text-muted">
                    {anonymizedDeal.privacy}
                  </p>
                </section>
              ) : story.id === "competitive-evidence" ? (
                <section
                  id="field-examples"
                  aria-labelledby="field-examples-title"
                  className="mt-6 scroll-mt-24 rounded-xl border border-border bg-background p-4 sm:p-6"
                >
                  <p className="text-sm font-medium text-accent">
                    Professional experience
                  </p>
                  <h4
                    id="field-examples-title"
                    className="mt-1 font-display text-xl"
                  >
                    Two field examples, with sources
                  </h4>
                  <p className="mt-2 mb-4 max-w-2xl text-sm leading-6 text-muted">
                    The career entries describe my work. The company links
                    explain the products.
                  </p>
                  <FieldExamples />
                </section>
              ) : undefined
            }
            example={<EvidencePanel panel={evidencePanels[story.id]} />}
            execution={story.execution}
            decisions={story.decision}
            evidence={story.evidence}
            reflection={story.takeaway}
            relatedItems={story.related}
            requestHref={`/contact?example=${story.id}`}
          />
        </section>
      ))}
    </PageMain>
  );
}
