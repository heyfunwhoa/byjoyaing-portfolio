import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { PersonalAtlas } from "@/components/personal-atlas";
import { completePageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { contactHref } from "@/lib/contact-reasons";

export const metadata: Metadata = completePageMetadata(
  {
    title: "Atlas",
    description: "The countries I have visited, on a map and in a list.",
  },
  "/about/atlas",
);

export default function AtlasPage() {
  return (
    <PageMain>
      <section className="border-b border-border py-12">
        <CollectionBreadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
            { label: "Atlas" },
          ]}
        />
        <p className="editorial-eyebrow mt-6 text-accent">Beyond work · Atlas</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
          Places I&apos;ve been.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          The countries I&apos;ve visited so far. Select one to find it on the map.
        </p>
      </section>
      <section aria-label="Visited countries" className="py-10">
        <PersonalAtlas />
      </section>
      <section aria-labelledby="suggest-title" className="rounded-xl border border-border bg-card p-6">
        <h2 id="suggest-title" className="font-display text-2xl">
          Where should I go next?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Suggest a place and something to do there. It comes to me privately through the
          contact form; nothing is posted on this page.
        </p>
        <Link
          href={contactHref("place")}
          className="mt-4 inline-flex min-h-11 items-center rounded-md bg-accent px-4 text-sm font-semibold text-accent-foreground"
        >
          Suggest a place
        </Link>
      </section>
      <nav aria-label="Next step" className="mt-8 border-t border-border py-8">
        <Link
          href="/about"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
        >
          Back to About
        </Link>
      </nav>
    </PageMain>
  );
}
