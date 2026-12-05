import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { robotsNoindex } from "@/lib/indexing";
import { completePageMetadata } from "@/lib/page-metadata";
import {
  automotiveRoute,
  vehicleProfiles,
} from "@/lib/workshop/vehicle-profiles";

type Props = { params: Promise<{ vehicle: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return vehicleProfiles.map(({ slug }) => ({ vehicle: slug }));
}

async function getProfile(params: Props["params"]) {
  const { vehicle } = await params;
  return vehicleProfiles.find(({ slug }) => slug === vehicle) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const profile = await getProfile(params);
  return completePageMetadata(
    {
      title: profile.name,
      description: profile.summary,
      robots: robotsNoindex,
    },
    `${automotiveRoute}/vehicles/${profile.slug}`,
  );
}

export default async function VehicleProfile({ params }: Props) {
  const profile = await getProfile(params);

  return (
    <PageMain>
      <header className="border-b border-border py-10 sm:py-12">
        <CollectionBreadcrumb
          items={[
            { href: "/about/workshop", label: "The Workshop" },
            { href: automotiveRoute, label: "Automotive" },
            {
              href: `${automotiveRoute}#vehicle-profiles`,
              label: "Vehicle Profiles",
            },
            { label: profile.name },
          ]}
        />
        <h1 className="mt-6 max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-prose leading-7 text-muted">
          {profile.summary}
        </p>
      </header>
      <section aria-labelledby="notes" className="border-b border-border py-10">
        <h2 id="notes" className="font-display text-2xl tracking-tight">
          Research and planning
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {profile.notes.map(({ title, status, description }) => (
            <article
              key={title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <p className="text-sm text-muted">{status}</p>
              <h3 className="mt-2 font-display text-xl">{title}</h3>
              <p className="mt-3 leading-7 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="source" className="py-10">
        <h2 id="source" className="font-display text-2xl tracking-tight">
          Manufacturer reference
        </h2>
        <a
          href={profile.sourceUrl}
          className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
        >
          {profile.sourceLabel}
        </a>
        <p className="max-w-prose leading-7 text-muted">
          {profile.sourceScope}
        </p>
      </section>
    </PageMain>
  );
}
