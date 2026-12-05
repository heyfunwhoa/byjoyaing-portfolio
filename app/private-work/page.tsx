import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { completePageMetadata } from "@/lib/page-metadata";
import { PageMain } from "@/components/page-main";
import { robotsNoindex } from "@/lib/indexing";
import type { Metadata } from "next";
import Link from "next/link";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";

export const metadata: Metadata = completePageMetadata(
  {
    title: "Private case studies",
    description:
      "Learn about invitation-based access to selected portfolio case studies.",
    robots: robotsNoindex,
  },
  "/private-work",
);

export default function PrivateWorkInfoPage() {
  return (
    <PageMain>
      <header className="grid items-center gap-8 border-b border-border py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="min-w-0">
          <CollectionBreadcrumb
            items={[
              { href: "/", label: "Home" },
              { href: "/field-notes", label: "Field Notes" },
              { label: "Private case studies" },
            ]}
          />
          <p className="mt-8 text-xs font-medium tracking-wide text-muted uppercase">
            Selected work · Access by invitation
          </p>
          <h1 className="editorial-title mt-3 max-w-3xl">
            A deeper look at the work.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted">
            Public examples explain the approach. Some detailed, approved case
            studies and operating artifacts may be shared only with specific
            reviewers, with additional access controls.
          </p>
        </div>
        <div aria-hidden="true" className="hidden md:block">
          <OrbitStudyIllustration variant="private-work" />
        </div>
      </header>
      <section className="grid gap-6 border-b border-border py-12 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface-mist p-6">
          <h2 className="text-xl font-semibold">What belongs here</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Approved, sanitized deal narratives, expanded revenue operating
            examples, coaching artifacts, and decision frameworks that benefit
            from a smaller audience.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface-clay p-6">
          <h2 className="text-xl font-semibold">What never belongs here</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Customer secrets, confidential employer documents, undisclosed
            account lists, restricted deal information, or materials I do not
            have permission to share. A login does not make disclosure
            authorized.
          </p>
        </div>
      </section>
      <section className="py-12">
        <p className="editorial-eyebrow text-accent">01 / Invitation only</p>
        <h2 className="editorial-section-title mt-3">Requesting access</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          The reviewer portal is not enabled yet. When available, approved
          reviewers will receive a time-limited invitation and sign in through a
          verified email flow. Until then, please contact me to discuss the
          right materials for the conversation.
        </p>
        <Link
          href="/contact#access"
          className="mt-6 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-2 text-sm font-medium text-accent-foreground"
        >
          Request work examples →
        </Link>
      </section>
    </PageMain>
  );
}
