import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { completePageMetadata } from "@/lib/page-metadata";
import { PageMain } from "@/components/page-main";
import { ProjectStatusPill } from "@/components/project-status-pill";
import { capabilityBySlug, capabilityViews, projectsForCapability,
} from "@/lib/capabilities";
import type { Metadata } from "next";
import Link from "next/link";
import { riseIndex } from "@/lib/motion";
import { Item, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader } from "@/components/ui/item";
import { notFound } from "next/navigation";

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
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">{view.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{view.summary}</p>
      </section>
      <section className="section-enter border-b border-border py-8" aria-labelledby="professional-evidence">
        <h2 id="professional-evidence" className="text-xl font-semibold">Start with professional experience</h2>
        <Link href={view.professionalHref} className="mt-3 inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4">{view.professionalLabel} →</Link>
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
            className="card-lift rise-in group min-w-0 flex-col flex-nowrap items-stretch gap-3 rounded-2xl bg-card p-5"
          >
            <ItemHeader className="basis-auto flex-wrap justify-start gap-2">
              <ProjectStatusPill status={project.status} />
              <span className="text-xs text-muted">{project.categories[0]}</span>
            </ItemHeader>
            <ItemContent className="basis-auto gap-2">
              <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
              <ItemDescription className="line-clamp-none leading-6 text-pretty text-muted">{project.summary}</ItemDescription>
              <p className="text-sm leading-6">{project.role}</p>
            </ItemContent>
            <ItemFooter className="mt-auto basis-auto">
              <Link href={project.caseStudyUrl} className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline">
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
