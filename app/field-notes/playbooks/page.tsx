import type { Metadata } from "next";
import Link from "next/link";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PlaybookOutlines } from "@/components/field-notes/playbook-outlines";
import { OnThisPage } from "@/components/on-this-page";
import {
  AutomationEconomics,
  RevenueCapacity,
} from "@/components/interactive-planning";
import { PageMain } from "@/components/page-main";
import { marketingPlaybooks } from "@/lib/field-notes/marketing-playbooks";
import { salesPlaybooks } from "@/lib/field-notes/sales-playbooks";
import { completePageMetadata } from "@/lib/page-metadata";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";

export const metadata: Metadata = completePageMetadata(
  {
    title: "Playbook Library",
    description:
      "Sales and marketing playbook outlines for account planning, deal coaching, campaigns and follow-through. Open a playbook for its steps, starter materials and related work.",
    alternates: { canonical: "/field-notes/playbooks" },
    openGraph: { url: "/field-notes/playbooks" },
  },
  "/field-notes/playbooks",
);

export default function PlaybookLibraryPage() {
  return (
    <PageMain>
      <header className="grid items-center gap-8 py-8 sm:py-12 md:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="min-w-0">
          <FieldNoteBreadcrumb title="Playbook Library" />
          <h1 className="editorial-title mt-5">Playbook Library</h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Choose the task in front of you. Each outline covers what to do
            before, during and after, with starter materials and examples from
            related work.
          </p>
        </div>
        <div aria-hidden="true" className="hidden md:block">
          <OrbitStudyIllustration variant="playbooks" />
        </div>
      </header>
      <OnThisPage
        compact
        showCurrentSection
        label="Playbook Library sections"
        heading="Jump to section"
        items={[
          {
            id: "sales-playbooks",
            label: `Sales playbooks · ${salesPlaybooks.length}`,
          },
          {
            id: "marketing-playbooks",
            label: `Marketing playbooks · ${marketingPlaybooks.length}`,
          },
          { id: "interactive-planning", label: "Planning calculators" },
        ]}
      />
      <section
        id="sales-playbooks"
        aria-labelledby="sales-playbooks-heading"
        className="scroll-mt-24 border-b border-border py-8"
      >
        <h2
          id="sales-playbooks-heading"
          className="font-display text-3xl tracking-tight"
        >
          Sales playbooks
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Plan a territory, work through a deal or coach a seller.
        </p>
        <PlaybookOutlines playbooks={salesPlaybooks} />
        <Link
          href="https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/docs/enterprise-evaluation/README.md"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
        >
          Open the enterprise evaluation toolkit on GitHub
        </Link>
      </section>
      <section
        id="marketing-playbooks"
        aria-labelledby="marketing-playbooks-heading"
        className="scroll-mt-24 border-b border-border py-8"
      >
        <h2
          id="marketing-playbooks-heading"
          className="font-display text-3xl tracking-tight"
        >
          Marketing playbooks
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Plan a campaign, support a launch or coordinate the follow-up with
          Sales.
        </p>
        <PlaybookOutlines playbooks={marketingPlaybooks} />
      </section>
      <section
        id="interactive-planning"
        aria-labelledby="interactive-planning-heading"
        className="scroll-mt-24 border-b border-border py-8"
      >
        <h2
          id="interactive-planning-heading"
          className="font-display text-3xl tracking-tight"
        >
          Planning calculators
        </h2>
        <p className="mt-2 max-w-2xl leading-7 text-muted">
          Adjust the assumptions to estimate sales capacity and the value of
          time saved. Both calculators use illustrative inputs.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <RevenueCapacity />
          <AutomationEconomics />
        </div>
      </section>
      <Link
        href="/field-notes"
        className="my-5 inline-flex min-h-11 items-center self-start text-sm font-medium text-accent underline underline-offset-4"
      >
        Back to Field Notes
      </Link>
    </PageMain>
  );
}
