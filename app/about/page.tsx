import { completePageMetadata } from "@/lib/page-metadata";
import { KeepPhrases } from "@/components/keep-phrases";
import { ArrowUpRight } from "@/components/icons/arrow-up-right";
import { CapabilityOrbit } from "@/components/capability-orbit";
import { BrandAvatar, heroBrandAvatarPortrait } from "@/components/brand-avatar";
import { CelestialFrame } from "@/components/celestial-frame";
import { CareerRail } from "@/components/career-rail";
import { PageMain } from "@/components/page-main";
import { ToolsMap } from "@/components/tools-map";
import { aboutPage } from "@/lib/about/editorial";
import { EducationCredentials } from "@/components/education-credentials";
import { riseIndex } from "@/lib/motion";
import { careerRailNodes } from "@/lib/career-rail";
import { Headphones, Palette, Plane, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { OnThisPage } from "@/components/on-this-page";
import { contactHref } from "@/lib/contact-reasons";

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
    <PageMain className="about-page">
      <section className="grid grid-cols-[minmax(0,1fr)_6rem] items-center gap-x-3 border-b border-border py-8 sm:grid-cols-[minmax(0,1fr)_10rem] sm:py-12 md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] md:gap-x-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-x-10 lg:py-16">
        <div className="col-start-2 row-start-1 w-full md:col-start-1">
          <CelestialFrame surface="page" compactOnPhone>
            <BrandAvatar variant="leader" portrait={heroBrandAvatarPortrait} sizes="(min-width: 1024px) 320px, (min-width: 640px) 128px, 84px" />
          </CelestialFrame>
        </div>
        <div className="contents md:block md:min-w-0">
          <div className="col-start-1 row-start-1 min-w-0">
            <p className="editorial-eyebrow text-accent">{aboutPage.eyebrow}</p>
            <h1 className="editorial-title mt-3 max-w-2xl">
              {aboutPage.headline}
            </h1>
          </div>
          <div className="col-span-2 min-w-0">
            {aboutPage.lead.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 max-w-2xl text-base leading-7 text-muted text-pretty"
              >
                {paragraph}
              </p>
            ))}
            <p className="mt-4 text-sm font-medium text-muted">US-based</p>
          </div>
        </div>
      </section>

      <OnThisPage
        compact
        items={[
          { id: "philosophy", label: "Philosophy" },
          { id: "how-i-work", label: aboutPage.approachEyebrow },
          { id: "career-progression", label: "Career & education" },
          { id: "technologies", label: "Tools & systems" },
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

