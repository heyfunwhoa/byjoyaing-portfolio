import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { WorkshopExplorer } from "@/components/workshop-explorer";
import { completePageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
    title: "The workshop",
    description:
      "Functional hobbies, practical life skills and lessons from working with my hands.",
  },
  "/about/workshop",
);

export default function WorkshopPage() {
  return (
    <PageMain>
      <section className="border-b border-border py-12">
        <CollectionBreadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
            { label: "The workshop" },
          ]}
        />
        <p className="editorial-eyebrow mt-6 text-accent">
          Beyond work · The workshop
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
          Learning by doing.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          I work in tech, and I like having hobbies that get me away from a
          screen and give me something practical to figure out with my hands.
          I’m learning to do more for myself, recognize when it makes sense to
          get professional help, and share the resources and experiences that
          have helped me.
        </p>
      </section>

      <section
        aria-labelledby="automotive-heading"
        className="border-b border-border py-8 sm:py-10"
      >
        <div className="rounded-xl border border-border bg-surface-mist p-5 sm:p-6">
          <h2
            id="automotive-heading"
            className="font-display text-2xl tracking-tight"
          >
            Automotive Maintenance &amp; DIY
          </h2>
          <p className="mt-2 max-w-xl text-base leading-7">
            My first functional hobby. I started by tracking routine maintenance
            and got curious about how the systems, tools and parts fit together.
          </p>
          <Link
            href="/about/workshop/automotive"
            className="mt-2 inline-flex min-h-11 items-center font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4"
          >
            Explore Automotive Maintenance &amp; DIY →
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="workshop-explorer-heading"
        className="grid gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
      >
        <div>
          <h2 id="workshop-explorer-heading" className="font-display text-2xl">
            What I&apos;m practicing
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            <li>Understanding mechanical systems and tools</li>
            <li>Practicing troubleshooting and hands-on repair</li>
            <li>Knowing when to seek professional help</li>
          </ul>
        </div>
        <WorkshopExplorer />
      </section>

      <p className="border-t border-border py-8 text-sm">
        <Link
          href="/about#beyond-work"
          className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
        >
          ← Back to About
        </Link>
      </p>
    </PageMain>
  );
}
