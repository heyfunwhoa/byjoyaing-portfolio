import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { completePageMetadata } from "@/lib/page-metadata";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { PageMain } from "@/components/page-main";
import { ProjectsDirectory } from "@/components/projects-directory";
import { categoryFromSlug,
  lifecycleStages,
} from "@/lib/project-directory";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
  title: "Selected Projects",
  description:
    "Browse Kristen Aing’s independent sales and security projects and a public example of her professional field briefs. Filter by topic or stage.",
},
  "/projects",
);

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; stage?: string; q?: string }>;
}) {
  const { category, stage, q } = await searchParams;
  const initialStage =
    lifecycleStages.find((value) => value === stage) ?? "All";

  return (
    <PageMain>
      <section className="grid items-center gap-7 border-b border-border py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="min-w-0">
        <CollectionBreadcrumb items={[{"href":"/","label":"Home"},{"href":"/side-quests","label":"Projects"},{"label":"Selected projects"}]} />
          <p className="editorial-eyebrow text-accent">Projects · Directory</p>
        <h1 className="editorial-title mt-3 max-w-3xl">
          Selected projects.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Explore published independent projects alongside Competitive Field Briefs, a public sample of my <Link href="/work/competitive-intelligence-engine" className="font-semibold text-accent underline underline-offset-4">professional field work</Link>.
        </p>
        </div>
        <div className="mx-auto w-full max-w-[8rem] md:max-w-[12rem]"><OrbitStudyIllustration variant="projects" /><p className="editorial-eyebrow mt-3 text-center text-muted">Independent work</p>
        </div>
      </section>

      <section id="directory" className="section-enter scroll-mt-24 border-b border-border py-12">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Search and filter</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Find a project by topic, stage or keyword.
        </p>
        <div className="mt-6">
          <ProjectsDirectory
            initialCategory={categoryFromSlug(category)}
            initialStage={initialStage}
            initialQuery={q}
          />
        </div>
      </section>

    </PageMain>
  );
}
