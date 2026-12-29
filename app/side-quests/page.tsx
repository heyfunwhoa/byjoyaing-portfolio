import { completePageMetadata } from "@/lib/page-metadata";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { SceneArt } from "@/components/scene-art";
import { AtlasResources } from "@/components/atlas-resources";
import { ComingSoonTag } from "@/components/coming-soon-tag";
import { PageMain } from "@/components/page-main";
import { SampleDataNote } from "@/components/sample-data-note";
import { academyEntry } from "@/lib/project-presentation";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/side-quests" },
    openGraph: { url: "/side-quests" },
    title: "Projects: Research, Tools and Learning",
    description:
      "Projects and learning experiences Kristen Aing builds on her own time, including Builder Academy. Each one leads with the problem and a next step. None are employer deployments.",
  },
  "/side-quests",
);

export default function SideQuestsPage() {
  return (
    <PageMain>
      <section className="grid items-center gap-10 border-b border-border py-12 sm:py-16 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <div className="order-2 mx-auto hidden w-full lg:order-1 lg:mx-0 lg:block">
          <SceneArt name="research-desk" className="w-full" />
        </div>
        <div className="order-1 lg:order-2">
          <p className="editorial-eyebrow text-accent">Projects</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.16] tracking-normal sm:text-5xl">
            Research, tools &amp; experiments.
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            I build these on my own time to explore questions I hear in sales and security. My professional experience is in{" "}
            <Link
              href="/experience"
              className="font-semibold text-accent underline underline-offset-4"
            >
              Experience
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        aria-labelledby="featured-quests-title"
        className="section-enter min-w-0 overflow-x-clip border-b border-border py-12"
      >
        <h2 id="featured-quests-title" className="font-display text-3xl">
          Research &amp; resources
        </h2>
        <AtlasResources />
      </section>

      <section
        aria-labelledby="academy-entry-title"
        className="border-b border-border py-12"
      >
        <div className="flex items-start gap-5">
          <span aria-hidden="true" className="art-nudge hidden w-16 shrink-0 sm:block">
            <OrbitStudyIllustration variant="academy" />
          </span>
          <div>
            <p className="editorial-eyebrow text-accent">Learning experiences</p>
            <h2 id="academy-entry-title" className="mt-2 font-display text-3xl">
              Builder Academy
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              {academyEntry.summary}
            </p>
            <ComingSoonTag />
          </div>
        </div>
      </section>

      <section id="look-closer" aria-labelledby="look-closer-title" className="scroll-mt-24 py-12">
        <h2 id="look-closer-title" className="font-display text-3xl">Selected projects</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Published examples and personal experiments. New work is added as it is reviewed.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 className="font-display text-xl">Account Signals</h3>
            <p className="mt-3 text-base leading-7 text-muted">
              A seller desk that sits under the atlases. It follows a book of accounts, scores what changed, and gives each one a short brief: why now, my angle, and the sources. It shows how I&rsquo;d work a territory from day one.
            </p>
            <SampleDataNote className="mt-4">Shown with fictional accounts only.</SampleDataNote>
          </article>
        </div>
      </section>
    </PageMain>
  );
}
