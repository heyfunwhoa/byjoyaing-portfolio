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
import { AtlasMark } from "@/components/atlas-marks";
import { contactHref } from "@/lib/contact-reasons";

/**
 * The atlas family. Staged release: shown as "Coming soon" with no links until
 * Kristen announces them. Live URLs: stack.kristenaing.com, secrets.kristenaing.com,
 * and the /work/detector-coverage-atlas case study.
 */
const atlasSites = [
  {
    id: "stack",
    name: "stack atlas",
    href: null,
    status: "Coming soon",
    note: "I built a sourced map to see where security and engineering products overlap.",
    caseStudy: null,
  },
  {
    id: "scanning",
    name: "secret scanning atlas",
    href: null,
    status: "Coming soon",
    note: "I trace detector claims to their sources so I can compare what each scanner covers.",
    caseStudy: null,
  },
  {
    id: "partner",
    name: "partner atlas",
    href: null,
    status: "Coming soon",
    note: "I use sample accounts to show what a rep should review before sharing them with a partner.",
    caseStudy: null,
  },
] as { id: "stack" | "scanning" | "partner"; name: string; href: string | null; status: string; note: string; caseStudy: string | null }[];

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
    title: "About: Background, Values & Approach",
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
          <p className="mt-4 text-sm font-medium text-muted">US-based</p>
        </div>
      </section>

      <OnThisPage
        compact
        items={[
          { id: "philosophy", label: "Philosophy" },
          { id: "how-i-work", label: aboutPage.approachEyebrow },
          { id: "career-progression", label: "Career & education" },
          { id: "technologies", label: "Tools & systems" },
          { id: "work-and-writing", label: "Work & writing" },
          { id: "atlases", label: "The atlases" },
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
            Browse tools by category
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
              </li>
            );
          })}
        </ul>
        <Link href="/field-notes" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
          All Field Notes
        </Link>
      </section>

      <section
        id="atlases"
        aria-labelledby="atlases-heading"
        className="section-enter scroll-mt-24 border-b border-border py-8"
      >
        <h2 id="atlases-heading" className="font-display text-2xl">
          The atlases
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          I build these research tools in my own time.
        </p>
        <ul className="mt-5 divide-y divide-border border-y border-border">
          {atlasSites.map((site) => (
            <li key={site.name} className="flex gap-3 py-4">
              <span className="mt-2.5">
                <AtlasMark atlas={site.id} />
              </span>
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-x-3 text-base font-semibold">
                  {site.href ? (
                    <a href={site.href} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                      {site.name}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-11 items-center">{site.name}</span>
                  )}
                  <span className="text-xs font-medium text-muted">{site.status}</span>
                </h3>
                <p className="max-w-2xl text-sm leading-6 text-muted">{site.note}</p>

                {site.caseStudy ? (
                  <Link href={site.caseStudy} className="group mt-1 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">
                    How I built it
                    <span aria-hidden="true" className="nudge-link ml-1.5 inline-block">→</span>
                    <span className="sr-only">: {site.name}</span>
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
          <Link href="/experience" className="font-medium text-accent underline underline-offset-4">
            Professional experience
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href="/side-quests" className="font-medium text-accent underline underline-offset-4">
            Side Quests
          </Link>
        </p>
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
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {aboutPage.interests.map((interest) => {
            const InterestIcon = interestIcons.get(interest.id);
            return (
              <article key={interest.id} className="rounded-xl border border-border bg-card p-5">
                {InterestIcon ? <InterestIcon aria-hidden="true" className="size-6 text-accent" /> : null}
                <h3 className="mt-3 text-lg font-semibold">{interest.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{interest.detail}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-8 grid gap-6 border-t border-border pt-8 lg:grid-cols-2">
          <section aria-labelledby="workshop-heading" className="rounded-xl border border-border bg-card p-6">
            <p className="editorial-eyebrow text-accent">The workshop</p>
            <h3 id="workshop-heading" className="mt-2 font-display text-2xl">Learning by doing</h3>
            <p className="mt-3 text-sm leading-6 text-muted">I started with my car’s maintenance schedule and YouTube. Now I share how I decide which repairs to try myself and when to call a mechanic.</p>
            <Link
              href="/about/workshop"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
            >
              See what I&apos;m learning in the workshop →
            </Link>
          </section>
          <section aria-labelledby="curiosity-heading" className="rounded-xl border border-border bg-card p-6">
            <p className="editorial-eyebrow text-accent">Curiosity cabinet</p>
            <h3 id="curiosity-heading" className="mt-2 font-display text-2xl">Still exploring</h3>
            <p className="mt-3 text-sm leading-6 text-muted">Not every interest needs to become a project or an accomplishment.</p>
            <div className="mt-4 space-y-2">
              <details className="rounded-lg border border-border bg-background px-4">
                <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">Things I want to learn</summary>
                <p className="pb-4 text-sm leading-6 text-muted">New practical skills and how everyday systems work.</p>
              </details>
              <details className="rounded-lg border border-border bg-background px-4">
                <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">Things I enjoy</summary>
                <p className="text-sm leading-6 text-muted">{aboutPage.beyondIntro}</p>
                <dl className="space-y-2 py-4 text-sm leading-6">
                  {aboutPage.interests.map((interest) => (
                    <div key={interest.id}>
                      <dt className="font-medium">{interest.title}</dt>
                      <dd className="text-muted">{interest.connection}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>
          </section>
          <section aria-labelledby="atlas-heading" className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
            <p className="editorial-eyebrow text-accent">Atlas</p>
            <h3 id="atlas-heading" className="mt-2 font-display text-2xl">Places I&apos;ve been</h3>
            <p className="mt-3 text-sm leading-6 text-muted">Fourteen countries across Asia, North America and Europe.</p>
            <Link
              href="/about/atlas"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4"
            >
              See the atlas →
            </Link>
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
          I’d love to compare notes on cybersecurity, GTM and building useful things.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
          <Link href={contactHref("connect")} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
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

