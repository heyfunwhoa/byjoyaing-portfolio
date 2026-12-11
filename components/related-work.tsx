import { Suspense } from "react";
import { riseIndex } from "@/lib/motion";
import { ProjectReturnLink, ProjectSequence } from "@/components/project-case-navigation";
import { MaterialsInvitation } from "@/components/materials-invitation";
import { projectActions } from "@/lib/project-presentation";
import { listedDirectoryProjects } from "@/lib/project-directory";
import { capabilityViews } from "@/lib/capabilities";
import Link from "next/link";

const relatedBySlug: Record<string, string[]> = {
  "account-intelligence": ["partner-gtm-engine", "competitive-intelligence-engine", "customer-feedback-intelligence"],
  "customer-feedback-intelligence": ["product-release-intelligence", "competitive-intelligence-engine", "account-intelligence"],
  "detector-coverage-atlas": ["truffle-camp", "competitive-intelligence-engine", "account-intelligence"],
  "competitive-intelligence-engine": ["detector-coverage-atlas", "product-release-intelligence", "account-intelligence"],
  "truffle-camp": ["detector-coverage-atlas", "competitive-intelligence-engine"],
  "a-keys-day": ["truffle-camp", "competitive-intelligence-engine"],
  "partner-gtm-engine": ["account-intelligence", "customer-feedback-intelligence"],
  "product-release-intelligence": ["customer-feedback-intelligence", "truffle-camp"],
  "security-signal-intelligence": ["account-intelligence", "competitive-intelligence-engine"],
  "revenue-planning-simulator": ["gtm-operating-plan", "revenue-intelligence", "account-intelligence"],
  "revenue-intelligence": ["revenue-planning-simulator", "gtm-operating-plan", "account-intelligence"],
  "gtm-operating-plan": ["revenue-planning-simulator", "revenue-intelligence", "account-intelligence"],
  "gtm-campaign-lab": ["account-intelligence", "product-release-intelligence"],
  "product-prioritization-simulator": ["customer-feedback-intelligence", "product-release-intelligence"],
};

const invitations: Record<string, string> = {
  "account-intelligence": "Ask how I decide which account signal to act on",
  "customer-feedback-intelligence": "Ask how I group feedback across accounts",
  "detector-coverage-atlas": "Ask how I check detector coverage",
  "competitive-intelligence-engine": "Ask how the team used the briefs",
  "truffle-camp": "Ask how I’d coach the practice handoff",
  "a-keys-day": "Ask about the key’s journey",
  "partner-gtm-engine": "Ask how I’d check a partner account match",
  "product-release-intelligence": "Ask how I’d prepare sellers for a release",
  "security-signal-intelligence": "Ask how I’d check a security signal",
  "revenue-planning-simulator": "Ask me to walk through the assumptions",
  "revenue-intelligence": "Ask how I’d review pipeline health",
  "gtm-operating-plan": "Ask how I’d plan territory coverage",
  "gtm-campaign-lab": "Ask how I’d measure a campaign",
  "product-prioritization-simulator": "Ask how I’d choose what to build next",
};

/** The professional work behind a build, from the reviewed capability mapping. */
function fieldWorkFor(slug: string) {
  const view = capabilityViews.find((item) => (item.slugs as readonly string[]).includes(slug));
  return view ? { href: view.professionalHref, label: view.professionalLabel } : undefined;
}

export function RelatedWork({ slug }: { slug: string }) {
  const items = (relatedBySlug[slug] ?? [])
    .flatMap((relatedSlug) => {
      const match = listedDirectoryProjects.find((project) => project.slug === relatedSlug);
      return match ? [match] : [];
    })
    .slice(0, 3);

  return (
    <section className="border-t border-border py-16">
      <Suspense fallback={null}><ProjectSequence slug={slug} /></Suspense>
      <MaterialsInvitation tone="build" invitation={invitations[slug]} fieldWork={fieldWorkFor(slug)} />
      {items.length === 0 ? null : (
        <>
          <h2 className="mt-8 text-lg font-semibold">Explore related work</h2>
          <ul className="mt-4 grid min-w-0 gap-4 md:grid-cols-3">
            {items.map((project, index) => (
              <li key={project.slug} style={riseIndex(index)} className="rise-in min-w-0">
                <Link href={project.caseStudyUrl} className="card-lift flex h-full min-w-0 flex-col gap-2 rounded-xl border border-border bg-card p-4 hover:border-accent">
                  <p className="font-semibold">{project.title}</p>
                  <p className="text-sm leading-6 text-muted">{project.summary}</p>
                  <span className="mt-auto inline-flex min-h-11 items-end text-sm font-semibold text-accent underline">{projectActions[project.slug].label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Suspense fallback={<Link href="/projects#directory" className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">Back to all projects</Link>}>
              <ProjectReturnLink />
            </Suspense>
          </p>
        </>
      )}
    </section>
  );
}
