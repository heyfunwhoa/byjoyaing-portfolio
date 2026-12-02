import { CollectionBreadcrumb } from "@/components/collection-breadcrumb";
import { GtmRevenueSystem } from "@/components/gtm-revenue-system";
import { completePageMetadata } from "@/lib/page-metadata";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { PageMain } from "@/components/page-main";
import { ProjectsDirectory } from "@/components/projects-directory";
import { ProjectsSystems } from "@/components/projects-systems";
import { categoryFromSlug,
  lifecycleStages,
} from "@/lib/project-directory";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
  title: "All Side Quests: Project Directory",
  description:
    "Every independent project Kristen Aing has built or designed outside employer work, with filters by focus and stage. Revenue, account, enablement, customer and technical GTM examples.",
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
        <CollectionBreadcrumb items={[{"href":"/","label":"Home"},{"href":"/side-quests","label":"Side Quests"},{"label":"All side quests"}]} />
          <p className="editorial-eyebrow text-accent">Side Quests · Directory</p>
        <h1 className="editorial-title mt-3 max-w-3xl">
          Every side quest, in one directory.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Independent projects I built or designed on my own time: systems for how a revenue team plans, sells and learns. None of them are employer deployments. For professional contributions, see <Link href="/work" className="font-semibold text-accent underline underline-offset-4">Work</Link>.
        </p>
        </div>
        <div className="mx-auto w-full max-w-[8rem] md:max-w-[12rem]"><OrbitStudyIllustration variant="projects" /><p className="editorial-eyebrow mt-3 text-center text-muted">Builder / Side Quests</p>
        </div>
      </section>

      <section id="directory" className="section-enter scroll-mt-24 border-b border-border py-12">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Search and filter</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Filter by focus or lifecycle stage, then open a project for the problem, the contribution, and one next step.
        </p>
        <div className="mt-6">
          <GtmRevenueSystem />
        </div>
        <div className="mt-6">
          <ProjectsDirectory
            initialCategory={categoryFromSlug(category)}
            initialStage={initialStage}
            initialQuery={q}
          />
        </div>
      </section>

      <section id="systems" className="section-enter scroll-mt-24 py-12">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Connected GTM systems</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">From market intelligence to customer execution.</p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          These projects cover different parts of the same motion. Selecting one shows its inputs and output. The lines are a map, not a data integration.
        </p>
        <details className="mt-5 rounded-xl border border-border bg-card p-4">
          <summary className="flex min-h-11 cursor-pointer items-center py-2 font-medium">
            Explore how the systems connect
          </summary>
          <div className="mt-4">
          <ProjectsSystems />
        </div>
        </details>
      </section>

    </PageMain>
  );
}
