import { WorkshopExplorer } from "@/components/workshop-explorer";
import { completePageMetadata } from "@/lib/page-metadata";
import { KeepPhrases } from "@/components/keep-phrases";
import { ArrowUpRight } from "@/components/icons/arrow-up-right";
import { CapabilityOrbit } from "@/components/capability-orbit";
import { OrbitArtwork } from "@/components/orbit-artwork";
import { CareerRail } from "@/components/career-rail";
import { PageMain } from "@/components/page-main";
import { ToolsMap } from "@/components/tools-map";
import { aboutPage } from "@/lib/about/editorial";
import { EducationCredentials } from "@/components/education-credentials";
import { riseIndex } from "@/lib/motion";
import { careerRailNodes } from "@/lib/career-rail";
import { fieldNoteBodies } from "@/lib/field-notes/bodies";
import { Headphones, Palette, Plane, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { OnThisPage } from "@/components/on-this-page";

const interestIcons = new Map([
  ["travel", Plane],
  ["music", Headphones],
  ["making", Wrench],
  ["creative", Palette],
]);

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/about" },
    openGraph: { url: "/about" },
    title: "About: Cybersecurity Sales & GTM",
    description: aboutPage.metaDescription,
  },
  "/about",
);

export default function AboutPage() {
  return (
    <PageMain>
      <section className="grid items-center gap-10 border-b border-border py-12 sm:py-16 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="order-2 mx-auto w-full max-w-[12rem] lg:order-1 lg:mx-0 lg:max-w-none">
          <OrbitArtwork
            treatment="transparent"
            surface="ivory"
            sizes="(min-width: 1024px) 22rem, 12rem"
          />
        </div>
        <div className="order-1 lg:order-2">
          <p className="editorial-eyebrow text-accent">{aboutPage.eyebrow}</p>
          <h1 className="editorial-title mt-3 max-w-2xl">
            {aboutPage.headline}
          </h1>
          {aboutPage.lead.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 max-w-2xl text-base leading-7 text-muted"
            >
              {paragraph}
            </p>
          ))}
          <p className="mt-4 text-sm font-medium text-muted">US-based, open to remote</p>
        </div>
      </section>

      <OnThisPage
        compact
        items={[
          { id: "philosophy", label: "Philosophy" },
          { id: "how-i-work", label: "How I work" },
          { id: "career-progression", label: "Career & education" },
          { id: "technologies", label: "Tools & systems" },
          { id: "work-and-writing", label: "Work & writing" },
          { id: "beyond-work", label: "Beyond work" },
        ]}
      />

      <section id="philosophy" className="section-enter scroll-mt-24 border-b border-border py-12">
        <p className="orbital-section-label text-sm font-medium text-muted">
          {aboutPage.philosophyLabel}
        </p>
        <h2 className="mt-3 font-display text-3xl">
          <KeepPhrases text={aboutPage.philosophyHeading} />
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {aboutPage.principles.map((principle, index) => (
            <article
              key={principle.name}
              style={riseIndex(index)}
              className="rise-in rounded-xl border border-border bg-card p-5"
            >
              <h3 className="text-lg font-semibold">{principle.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-muted">
          {aboutPage.leadershipApproach}
        </p>
      </section>

      <section
        id="how-i-work"
        aria-labelledby="how-i-work-heading"
        className="section-enter scroll-mt-24 border-b border-border py-12"
      >
        <p className="orbital-section-label editorial-eyebrow text-accent">
          {aboutPage.approachEyebrow}
        </p>
        <h2 id="how-i-work-heading" className="mt-3 font-display text-3xl">
          {aboutPage.approachHeading}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          {aboutPage.approachIntro}
        </p>
        <CapabilityOrbit />
      </section>

      <section id="career-progression" className="section-enter scroll-mt-24 border-b border-border py-12">
        <h2 className="font-display text-3xl tracking-tight">
          {aboutPage.careerHeading}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          {aboutPage.careerIntro}
        </p>
        <details className="mt-5 rounded-xl border border-border bg-card p-4">
          <summary className="flex min-h-11 cursor-pointer items-center py-2 font-medium">
            Career at a glance
          </summary>
          <CareerRail nodes={careerRailNodes()} />
        </details>
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:gap-6">
          <Link
            href="/experience"
            className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
          >
            Read the experience timeline
          </Link>
          <Link
            href="/capabilities"
            className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
          >
            See capabilities
          </Link>
        </div>
        <EducationCredentials
          heading={aboutPage.educationHeading}
          items={aboutPage.education}
        />
      </section>

      <section
        id="technologies"
        className="section-enter scroll-mt-24 border-b border-border py-12"
      >
        <p className="editorial-eyebrow text-accent">
          {aboutPage.practiceEyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl tracking-tight">
          {aboutPage.practiceHeading}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          {aboutPage.practiceIntro}
        </p>
        <details className="mt-6 rounded-xl border border-border bg-card p-4">
          <summary className="flex min-h-11 cursor-pointer items-center py-2 font-medium text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            See the tools and systems I use
          </summary>
          <div className="mt-4">
            <ToolsMap withBuildNotes={false} />
          </div>
        </details>
      </section>

      <section
        id="work-and-writing"
        aria-labelledby="work-and-writing-heading"
        className="section-enter scroll-mt-24 border-b border-border py-8"
      >
        <h2 id="work-and-writing-heading" className="font-display text-2xl">
          {aboutPage.exploreHeading}
        </h2>
        <ul
          aria-label="Featured illustrative guides"
          className="mt-5 divide-y divide-border border-y border-border"
        >
          {(["enterprise-deal", "multithreading"] as const).map((id, index) => {
            const guide = fieldNoteBodies[id];
            return (
              <li key={id} style={riseIndex(index)} className="rise-in py-4">
                <p className="text-xs font-medium text-muted">Illustrative guide</p>
                <h3 className="text-base font-semibold">
                  <Link
                    href={`/field-notes/${id}`}
                    className="inline-flex min-h-11 items-center text-accent underline underline-offset-4"
                  >
                    {guide.title}
                  </Link>
                </h3>
                <p className="max-w-2xl text-sm leading-6 text-muted">
                  Use this when {guide.sections["use-when"].body}
                </p>
              </li>
            );
          })}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-x-6 text-sm">
          <li>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
            >
              Professional Work
            </Link>
          </li>
          <li>
            <Link
              href="/field-notes"
              className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
            >
              Playbooks and practical guides
            </Link>
          </li>
          <li>
            <Link
              href="/side-quests"
              className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
            >
              Independent experiments
            </Link>
          </li>
        </ul>
      </section>

      <section
        id="beyond-work"
        aria-labelledby="beyond-work-heading"
        className="scroll-mt-24 border-b border-border py-12 sm:py-16"
      >
        <p className="editorial-eyebrow text-accent">{aboutPage.beyondLabel}</p>
        <h2 id="beyond-work-heading" className="mt-3 font-display text-3xl sm:text-4xl">
          A life in progress.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{aboutPage.beyondIntro}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-card p-6 md:col-span-2">
            <p className="editorial-eyebrow text-accent">Current chapter</p>
            <h3 className="mt-2 font-display text-2xl">Learning to wrench</h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Exploring automotive maintenance, learning how mechanical systems work,
              and getting more comfortable with hands-on repairs.
            </p>
          </article>
          {aboutPage.interests.map((interest) => {
            const InterestIcon = interestIcons.get(interest.id);
            return (
              <article key={interest.id} className="rounded-xl border border-border bg-card p-5">
                {InterestIcon ? <InterestIcon aria-hidden="true" className="size-6 text-accent" /> : null}
                <h3 className="mt-3 text-lg font-semibold">{interest.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{interest.detail}</p>
                <p className="mt-3 text-sm leading-6">{interest.connection}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-8 grid gap-6 border-t border-border pt-8 lg:grid-cols-2">
          <section aria-labelledby="atlas-heading" className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
            <p className="editorial-eyebrow text-accent">Personal atlas</p>
            <h3 id="atlas-heading" className="mt-2 font-display text-2xl">Places &amp; perspectives</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              A collection of travel memories and places I would love to explore.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Places I've been", "Past experiences and memories."],
                ["Where to next?", "Destinations I am curious about."],
                ["Places to revisit", "Experiences worth returning to."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-lg border border-border bg-background p-4">
                  <h4 className="font-semibold">{title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Travel stories and locations will appear here as I choose to share them.
            </p>
          </section>
          <section aria-labelledby="workshop-heading" className="rounded-xl border border-border bg-card p-6">
            <p className="editorial-eyebrow text-accent">The workshop</p>
            <h3 id="workshop-heading" className="mt-2 font-display text-2xl">Learning by doing</h3>
            <p className="mt-3 text-sm leading-6 text-muted">Learning how things work through automotive maintenance, DIY and creative projects.</p>
            <ul className="mt-4 space-y-2 text-sm leading-6">
              <li>Understanding mechanical systems and tools</li>
              <li>Practicing troubleshooting and hands-on repair</li>
              <li>Knowing when to seek professional help</li>
            </ul>
            <WorkshopExplorer />
          </section>
          <section aria-labelledby="curiosity-heading" className="rounded-xl border border-border bg-card p-6">
            <p className="editorial-eyebrow text-accent">Curiosity cabinet</p>
            <h3 id="curiosity-heading" className="mt-2 font-display text-2xl">Still exploring</h3>
            <p className="mt-3 text-sm leading-6 text-muted">Not every interest needs to become a project or an accomplishment.</p>
            <div className="mt-4 space-y-2">
              {[
                ["Things I want to learn", "New practical skills and how everyday systems work."],
                ["Things I enjoy", "Discovering music, traveling and trying creative projects."],
              ].map(([title, description]) => (
                <details key={title} className="rounded-lg border border-border bg-background px-4">
                  <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">{title}</summary>
                  <p className="pb-4 text-sm leading-6 text-muted">{description}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <p className="mt-8 text-sm leading-6 text-muted">
          <span className="font-medium text-foreground">{aboutPage.valuesLabel}:</span>{" "}
          {aboutPage.values.join(" · ")}
        </p>
      </section>

      <section className="py-12">
        <h2 className="text-lg font-semibold">{aboutPage.contactHeading}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          I&apos;m interested in work that connects customer insight, clear communication,
          and practical GTM execution. If you&apos;re building in cybersecurity or helping
          a technical product find its audience, I&apos;d enjoy comparing notes.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
          <Link href="/contact" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
            Start a conversation
          </Link>
          <a
            href="https://www.linkedin.com/in/kristenaing"
            className="inline-flex min-h-11 items-center text-accent underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
          >
            LinkedIn
            <ArrowUpRight size={16} className="ml-1 inline-block size-4 shrink-0" />
          </a>
        </div>
      </section>
    </PageMain>
  );
}

