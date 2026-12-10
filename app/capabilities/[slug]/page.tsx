import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { completePageMetadata } from "@/lib/page-metadata";
import { PageMain } from "@/components/page-main";
import { ProjectStatusPill } from "@/components/project-status-pill";
import { CapabilityIcon } from "@/components/capability-icon";
import { capabilityBySlug, capabilityViews, projectsForCapability,
} from "@/lib/capabilities";
import type { Metadata } from "next";
import Link from "next/link";
import { riseIndex } from "@/lib/motion";
import { Item, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader } from "@/components/ui/item";
import { notFound } from "next/navigation";

// Single-sentence cards keep contribution and evidence limits together.
const planningExamples: Record<string, string> = {
  "revenue-planning-simulator": "I built a one-year planner for a fictional company to show how much ARR needs to come from retention, expansion and new business.",
  "gtm-operating-plan": "I modeled a fictional territory so a team can see how a new hire changes estimated capacity while bookings stay fixed.",
  "revenue-intelligence": "I used synthetic stage histories and bookings to show pipeline health, calculating win rate from closed deals.",
};

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return capabilityViews.map((view) => ({ slug: view.slug }));
}

export async function generateMetadata({ params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const view = capabilityBySlug(slug);
  if (!view) return { title: "Capabilities" };
  return completePageMetadata(
    {
    title: view.title,
    description: view.summary,
  },
    `/capabilities/${slug}`,
  );
}

export default async function CapabilityPage({ params }: PageProps) {
  const { slug } = await params;
  const view = capabilityBySlug(slug);
  if (!view) notFound();
  const projects = projectsForCapability(view);

  return (
    <PageMain>
      <section className="border-b border-border py-12">
        <CollectionBreadcrumb items={[{ href: "/", label: "Home" }, { href: "/side-quests", label: "Side Quests" }, { href: "/capabilities", label: "Capabilities" }, { label: view.title }]} />
        <CapabilityIcon slug={view.slug} className="mt-5 size-8" />
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">{view.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{view.summary}</p>
      </section>
      <section className="section-enter border-b border-border py-8" aria-labelledby="professional-evidence">
        <h2 id="professional-evidence" className="text-xl font-semibold">Start with professional experience</h2>
        <Link href={view.professionalHref} className="group mt-3 inline-flex min-h-11 items-center gap-1.5 font-medium text-accent underline underline-offset-4">{view.professionalLabel} <span aria-hidden="true" className="nudge-link inline-block">→</span></Link>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{view.boundary}</p>
      </section>
      <section className="section-enter py-8" aria-labelledby="related-examples"><h2 id="related-examples" className="text-xl font-semibold">Related projects and field artifacts</h2>
      <ItemGroup className="mt-5 grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <Item
            key={project.slug}
            role="listitem"
            variant="outline"
            style={riseIndex(index)}
            className="card-lift rise-in group relative min-w-0 flex-col flex-nowrap items-stretch gap-0 rounded-2xl bg-card p-0 hover:border-accent focus-within:border-accent"
          >
            <ItemHeader className="basis-auto flex-col items-start justify-start gap-1.5 border-b border-border px-5 py-3">
              <ProjectStatusPill status={project.status} />
              <span className="text-xs text-muted">{project.categories[0]}</span>
            </ItemHeader>
            <ItemContent className="basis-auto gap-2 px-5 pt-4 pb-5">
              <h3 className="text-xl font-semibold tracking-tight text-balance">{project.title}</h3>
              <ItemDescription className="line-clamp-none leading-6 text-pretty text-muted">{planningExamples[project.slug] ?? project.summary}</ItemDescription>
              {!planningExamples[project.slug] && (
                <p className="border-l-2 border-accent/50 pl-3 text-sm leading-6">{project.role}</p>
              )}
            </ItemContent>
            <ItemFooter className="mt-auto basis-auto border-t border-border px-5">
              <Link
                href={project.caseStudyUrl}
                className="inline-flex min-h-12 items-center text-sm font-medium text-accent after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
              >
                View case study<span className="sr-only">: {project.title}</span>
                <span aria-hidden="true" className="nudge-link ml-1.5">→</span>
              </Link>
            </ItemFooter>
          </Item>
        ))}
      </ItemGroup></section>
      <p className="pb-12 text-sm">
        <Link href="/projects" className="inline-flex min-h-11 items-center font-medium text-accent">Back to all projects</Link>
      </p>
    </PageMain>
  );
}
