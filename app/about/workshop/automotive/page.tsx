import type { Metadata } from "next";
import Link from "next/link";
import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { OnThisPage } from "@/components/on-this-page";
import { PageMain } from "@/components/page-main";
import { WorkshopExplorer } from "@/components/workshop-explorer";
import { robotsNoindex } from "@/lib/indexing";
import { completePageMetadata } from "@/lib/page-metadata";
import { automotivePage } from "@/lib/workshop/automotive";

import {
  automotiveRoute,
  vehicleProfiles,
} from "@/lib/workshop/vehicle-profiles";

export const metadata: Metadata = completePageMetadata(
  {
    title: "Automotive Maintenance & DIY",
    description: automotivePage.description,
    robots: robotsNoindex,
  },
  "/about/workshop/automotive",
);

const contents = [
  { id: "how-it-started", label: "How It Started" },
  { id: "vehicle-profiles", label: "Vehicle Profiles" },
  { id: "automotive-systems", label: "Automotive systems" },
  ...automotivePage.sections.map(({ id, label }) => ({ id, label })),
];

export default function AutomotivePage() {
  return (
    <PageMain>
      <header className="pt-10 pb-9 sm:pt-12 sm:pb-12">
        <CollectionBreadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
            { href: "/about/workshop", label: "The workshop" },
            { label: "Automotive" },
          ]}
        />
        <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
          Automotive Maintenance &amp; DIY
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          {automotivePage.description}
        </p>
      </header>

      <OnThisPage compact items={contents} />

      <section
        id="how-it-started"
        aria-labelledby="origin-heading"
        className="scroll-mt-36 border-b border-border py-10 sm:py-12"
      >
        <h2
          id="origin-heading"
          className="font-display text-2xl tracking-tight sm:text-3xl"
        >
          How It Started
        </h2>
        <div className="mt-5 max-w-[68ch] space-y-4 text-base leading-7 text-muted">
          {automotivePage.origin.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        id="vehicle-profiles"
        aria-labelledby="vehicle-heading"
        className="scroll-mt-36 border-b border-border py-10 sm:py-12"
      >
        <h2
          id="vehicle-heading"
          className="font-display text-2xl tracking-tight sm:text-3xl"
        >
          Vehicle Profiles
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vehicleProfiles.map(({ slug, name, summary }) => (
            <li
              key={slug}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-display text-xl tracking-tight">
                <Link
                  href={`${automotiveRoute}/vehicles/${slug}`}
                  className="inline-flex min-h-11 items-center text-accent underline underline-offset-4"
                >
                  {name}
                </Link>
              </h3>
              <p className="mt-2 leading-7 text-muted">{summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="automotive-systems"
        aria-labelledby="systems-heading"
        className="grid scroll-mt-36 gap-x-8 border-b border-border py-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start"
      >
        <div>
          <h2
            id="systems-heading"
            className="font-display text-2xl tracking-tight sm:text-3xl"
          >
            Automotive systems
          </h2>
          <p className="mt-3 max-w-prose text-base leading-7 text-muted">
            Choose a numbered point or a system name to see where it fits on the
            car and what it does.
          </p>
        </div>
        <WorkshopExplorer />
      </section>

      {automotivePage.sections.length > 0 && (
        <div className="grid max-w-3xl gap-5 py-10 sm:py-12">
          {automotivePage.sections.map(({ id, label, paragraphs }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="scroll-mt-36 rounded-xl border border-border bg-card p-5 sm:p-6"
            >
              <h2
                id={`${id}-heading`}
                className="font-display text-xl tracking-tight"
              >
                {label}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-7 text-muted">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <p className="border-t border-border py-8 text-sm">
        <Link
          href="/about/workshop"
          className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
        >
          ← Back to the Workshop
        </Link>
      </p>
    </PageMain>
  );
}
