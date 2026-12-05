import { completePageMetadata } from "@/lib/page-metadata";
import { riseIndex } from "@/lib/motion";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { FeaturedSideQuestStrip } from "@/components/featured-side-quest-strip";
import { PageMain } from "@/components/page-main";
import { featuredSideQuestSlides } from "@/lib/featured-work";
import { academyEntry } from "@/lib/project-presentation";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/side-quests" },
    openGraph: { url: "/side-quests" },
    title: "Side Quests: Projects and Builds",
    description:
      "Projects and learning experiences Kristen Aing builds on her own time, including Builder Academy. Each one leads with the problem and a next step. None are employer deployments.",
  },
  "/side-quests",
);

const focusLinks = [
  {
    label: "GTM & Revenue Systems",
    art: "revenue-systems" as const,
    detail: "Planning, coverage, and pipeline review in one system",
    href: "/projects?category=revenue",
  },
  {
    label: "Security & Market Intelligence",
    art: "market-intelligence" as const,
    detail: "Account signals and security research",
    href: "/projects?category=accounts",
  },
  {
    label: "Technical Systems & AI",
    art: "technical-systems" as const,
    detail: "Detection and developer-focused experiments",
    href: "/projects?category=technical",
  },
] as const;

export default function SideQuestsPage() {
  return (
    <PageMain>
      <section className="grid items-center gap-10 border-b border-border py-12 sm:py-16 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
        <div className="order-2 mx-auto hidden w-full max-w-[9rem] lg:order-1 lg:mx-0 lg:block lg:max-w-[14rem]">
          <OrbitStudyIllustration variant="side-quests" />
        </div>
        <div className="order-1 lg:order-2">
          <p className="editorial-eyebrow text-accent">Side Quests / Builds</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.16] tracking-normal sm:text-5xl">
            Curiosity, put to work.
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Projects I build on my own time around cybersecurity and
            go-to-market problems. They aren&apos;t employer deployments; my
            professional work is in{" "}
            <Link
              href="/work"
              className="font-semibold text-accent underline underline-offset-4"
            >
              Work
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        aria-labelledby="featured-quests-title"
        className="section-enter min-w-0 overflow-x-clip border-b border-border py-12"
      >
        <p className="orbital-section-label editorial-eyebrow text-accent">
          Featured builds
        </p>
        <h2 id="featured-quests-title" className="mt-2 font-display text-3xl">
          Selected examples
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Three good places to start.
        </p>
        <FeaturedSideQuestStrip slides={featuredSideQuestSlides()} />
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
            <Link
              href="/builder-academy"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
            >
              Open Builder Academy
            </Link>
          </div>
        </div>
      </section>

      <section
        id="look-closer"
        aria-labelledby="look-closer-title"
        className="scroll-mt-24 py-12"
      >
        <h2 id="look-closer-title" className="font-display text-3xl">
          All side quests
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Every project, with its status and limits. Pick a focus or see them
          all.
        </p>
        <nav
          aria-label="Explore projects by focus"
          className="mt-6 grid gap-3 md:grid-cols-3"
        >
          {focusLinks.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              style={riseIndex(index)}
              className="card-lift rise-in rounded-xl border border-border bg-card p-4 hover:border-accent"
            >
              <span aria-hidden="true" className="art-nudge mb-3 block w-14">
                <OrbitStudyIllustration variant={item.art} />
              </span>
              <span className="block font-display text-xl">{item.label}</span>
              <span className="mt-2 block text-sm leading-6 text-muted">
                {item.detail}
              </span>
              <span className="mt-3 block text-sm font-medium text-accent">
                Explore →
              </span>
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link
            href="/projects#directory"
            className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
          >
            Browse all side quests →
          </Link>
          <Link
            href="/capabilities"
            className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
          >
            Browse by skill →
          </Link>
        </div>
      </section>
    </PageMain>
  );
}
