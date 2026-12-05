import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { riseIndex } from "@/lib/motion";
import { completePageMetadata } from "@/lib/page-metadata";
import { PageMain } from "@/components/page-main";
import { capabilityViews } from "@/lib/capabilities";
import type { Metadata } from "next";
import Link from "next/link";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { CapabilityIcon } from "@/components/capability-icon";

export const metadata: Metadata = completePageMetadata(
  {
    title: "Capabilities: Side Quests by Skill",
    description:
      "Independent projects grouped by skill: revenue strategy, GTM engineering, revenue operations, AI product systems and sales enablement. Each area links to related professional Work.",
  },
  "/capabilities",
);

export default function CapabilitiesPage() {
  return (
    <PageMain>
      <section className="grid items-center gap-8 border-b border-border py-12 md:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="min-w-0">
          <CollectionBreadcrumb
            items={[
              { href: "/", label: "Home" },
              { href: "/side-quests", label: "Side Quests" },
              { label: "Capabilities" },
            ]}
          />
          <p className="text-sm font-medium text-muted">Capabilities</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            Commercial judgment. Practical systems.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Side quests grouped by skill. Each area starts with a link to the
            related professional Work, then lists clearly labeled personal
            builds made outside employer work.
          </p>
        </div>
        <div aria-hidden="true" className="hidden md:block">
          <OrbitStudyIllustration variant="capabilities" />
        </div>
      </section>
      <ul className="grid gap-4 py-12 md:grid-cols-2">
        {capabilityViews.map((view, index) => (
          <li key={view.slug} style={riseIndex(index)} className="rise-in">
            <Link
              href={`/capabilities/${view.slug}`}
              className="group card-lift flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-5 hover:border-accent"
            >
              <CapabilityIcon slug={view.slug} />
              <h2 className="text-xl font-semibold tracking-tight">
                {view.title}
              </h2>
              <p className="text-sm leading-6 text-muted">{view.summary}</p>
              <span className="mt-auto text-sm font-medium text-accent">
                Explore the evidence <span aria-hidden="true" className="nudge-link inline-block">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageMain>
  );
}
