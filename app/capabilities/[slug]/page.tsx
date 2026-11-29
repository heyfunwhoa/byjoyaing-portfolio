import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { completePageMetadata } from "@/lib/page-metadata";
import { PageMain } from "@/components/page-main";
import { ProjectStatusPill } from "@/components/project-status-pill";
import { capabilityBySlug, capabilityViews, projectsForCapability,
} from "@/lib/capabilities";
import type { Metadata } from "next";
import Link from "next/link";
import { riseIndex } from "@/lib/motion";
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
        <CollectionBreadcrumb items={[{ href: "/", label: "Home" }, { href: "/work", label: "Work" }, { href: "/capabilities", label: "Capabilities" }, { label: view.title }]} />
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">{view.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{view.summary}</p>
      </section>
      <section className="section-enter border-b border-border py-8" aria-labelledby="professional-evidence">
        <h2 id="professional-evidence" className="text-xl font-semibold">Start with professional experience</h2>
        <Link href={view.professionalHref} className="mt-3 inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4">{view.professionalLabel} →</Link>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{view.boundary}</p>
      </section>
      <section className="section-enter py-8" aria-labelledby="related-examples"><h2 id="related-examples" className="text-xl font-semibold">Related projects and field artifacts</h2>
      <ul className="mt-5 flex flex-col gap-4">
        {projects.map((project, index) => (
          <li key={project.slug} style={riseIndex(index)} className="rise-in">
            <article className="card-lift rounded-2xl border border-border p-5">
              <div className="flex flex-wrap items-center gap-2">
                <ProjectStatusPill status={project.status} />
                <span className="text-xs text-muted">{project.categories[0]}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
              <p className="mt-2 text-sm leading-6">{project.role}</p>
              <Link href={project.caseStudyUrl} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent">
                View case study
              </Link>
            </article>
          </li>
        ))}
      </ul></section>
      <p className="pb-12 text-sm">
        <Link href="/projects" className="inline-flex min-h-11 items-center font-medium text-accent">Back to all projects</Link>
      </p>
    </PageMain>
  );
}
