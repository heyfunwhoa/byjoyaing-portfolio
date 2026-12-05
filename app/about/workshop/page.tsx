import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { WorkshopCar } from "@/components/workshop-car";
import { completePageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";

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
      <section className="grid items-center gap-8 border-b border-border py-12 md:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="min-w-0">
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
        </div>
        <div aria-hidden="true" className="hidden md:block">
          <OrbitStudyIllustration variant="workshop" />
        </div>
      </section>

      <section aria-labelledby="automotive-heading" className="py-8 sm:py-10">
        <div className="grid items-center gap-4 rounded-xl border border-border bg-surface-mist p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] sm:gap-6 sm:p-6">
          <div>
            <h2
              id="automotive-heading"
              className="font-display text-2xl tracking-tight"
            >
              Automotive Maintenance &amp; DIY
            </h2>
            <p className="mt-2 max-w-xl text-base leading-7">
              My first functional hobby. I started by tracking routine
              maintenance and got curious about how the systems, tools and parts
              fit together.
            </p>
            <Link
              href="/about/workshop/automotive"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4"
            >
              Explore Automotive Maintenance &amp; DIY →
            </Link>
          </div>
          <WorkshopCar className="w-full max-w-48 justify-self-center rounded-lg border border-border bg-card text-foreground sm:max-w-none" />
        </div>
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
