import { completePageMetadata } from "@/lib/page-metadata";
import { KeepPhrases } from "@/components/keep-phrases";
import { BrandAvatar, homeBrandAvatarPortrait } from "@/components/brand-avatar";
import { ArrowRight } from "@/components/icons/arrow-right";
import { EditorialThemeLabel } from "@/components/icons/editorial-theme";
import { CelestialFrame } from "@/components/celestial-frame";
import { EditorialBento } from "@/components/editorial-bento";
import { Marginalia } from "@/components/marginalia";
import { PageMain } from "@/components/page-main";
import { salesMotionPhases } from "@/lib/field-notes/sales-motion";
import { homePage } from "@/lib/home/editorial";
import { riseIndex } from "@/lib/motion";
import { directoryProjects } from "@/lib/project-directory";
import { roles, statusCopy } from "@/lib/portfolio";
import { publicStories } from "@/lib/public-stories";
import type { Metadata } from "next";
import Link from "next/link";
import { contactHref } from "@/lib/contact-reasons";

export const metadata: Metadata = completePageMetadata(
  {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
  title: {
    absolute: "Kristen Aing | Cybersecurity Sales & GTM Leadership",
  },
  description: homePage.metaDescription,
},
  "/",
);

function roleByCompany(company: string) {
  const role = roles.find((item) => item.company === company);
  if (!role) {
    throw new Error(`Missing role ${company}`);
  }
  return role;
}

/** Work explorer anchors and the action each professional story invites. */
const storyLinks: Record<string, { anchor: string; action: string }> = {
  "Enterprise Sales": { anchor: "enterprise-sales", action: "See how I run enterprise deals" },
  "People & Leadership": { anchor: "people-leadership", action: "See how I coach sellers" },
  "GTM Strategy": { anchor: "gtm-strategy", action: "See how I build a GTM motion" },
};

/**
 * Every line below restates the career record in lib/portfolio.ts (roles).
 * Do not add outcomes, metrics or titles here that the record does not hold.
 */
const coaching = [
  "Co-led the Truffle Security sales team, with hiring input and onboarding for new hires.",
  "Coached SDRs, newer AEs and solution architects at Truffle Security; held coaching 1:1s with AEs as team lead at Forcepoint.",
  "Product training for new hires at Darktrace and Truffle Security.",
  "Built discovery, ICP, competitive and POC resources the Truffle Security sales team adopted.",
];

const gtmMotions = [
  "Co-created an agency-targeting and outreach playbook as an early member of Quantcast’s Austin sales team.",
  "Helped stand up a global channel program with executive leadership at Das Keyboard, including national distributors.",
  "Wrote threat-intelligence playbooks Rapid7’s portfolio team used.",
  "Co-wrote setup guides with solution architects at Forcepoint and Truffle Security.",
];

export default function Home() {
  const securityRoles = [
    { role: roleByCompany("Truffle Security"), label: "Secrets detection" },
    { role: roleByCompany("Darktrace"), label: "Greenfield territory" },
    { role: roleByCompany("Rapid7"), label: "Strategic enterprise" },
    { role: roleByCompany("Forcepoint"), label: "New logo and expansion" },
  ];
  const earlierRoles = ["Websense", "Quantcast", "Das Keyboard (Metadot)"].map(roleByCompany);
  const featuredStories = publicStories.map((story) => {
    const link = storyLinks[story.area];
    if (!link) {
      throw new Error(`Missing homepage link for ${story.area}`);
    }
    return { ...story, ...link };
  });
  const sideQuest = directoryProjects.find((project) => project.slug === "detector-coverage-atlas",
  );
  if (!sideQuest) {
    throw new Error("Missing detector-coverage-atlas");
  }

  return (
    <PageMain>
      <section
        aria-labelledby="home-title"
        className="editorial-dark -mx-5 grid min-w-0 items-center gap-8 px-5 py-12 sm:-mx-8 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.45fr)_minmax(13rem,0.55fr)] lg:gap-12 lg:py-20"
      >
        <div className="min-w-0">
          <p className="editorial-eyebrow text-surface-dark-accent">{homePage.eyebrow}</p>
          <h1 id="home-title" className="editorial-title mt-5 max-w-[15ch]">
            {homePage.headline}
            <span className="mt-2 block italic text-surface-dark-accent">{homePage.headlineAccent}</span>
          </h1>
          <p className="mt-5 max-w-[38rem] text-base font-medium leading-7 sm:text-lg sm:leading-8">
            <KeepPhrases text={homePage.philosophy} />
          </p>
          <p className="editorial-subtle mt-3 max-w-[38rem] text-base leading-7">
            {homePage.body}
          </p>
          <p className="editorial-subtle mt-3 max-w-[38rem] text-sm leading-6">
            Open to Strategic Enterprise AE, Founding AE / GTM Lead and Head of Sales roles.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
            <Link
              href="/work"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground hover:bg-foreground"
            >
              Explore Work {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
            <Link
              href="/experience"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#D4CEC4] px-5 py-3 text-center text-sm font-semibold text-[#F3EFE6] hover:bg-white/10"
            >
              View Experience {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[10rem] sm:max-w-[15rem] lg:max-w-[19rem]">
          <CelestialFrame>
            <BrandAvatar variant="leader" portrait={homeBrandAvatarPortrait} />
          </CelestialFrame>
          <p className="editorial-subtle mt-3 text-center text-xs leading-5">{homePage.caption}</p>
        </div>
      </section>

      <section aria-labelledby="experience-title" className="section-enter border-b border-border py-12 sm:py-16">
        <p className="editorial-eyebrow text-accent">01 / Experience</p>
        <h2 id="experience-title" className="editorial-section-title mt-3 max-w-[24ch]">
          Enterprise cybersecurity sales, from strategic accounts to greenfield territory.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Four security companies since 2018, each an enterprise selling role. I own the
          opportunity myself, from discovery and technical evaluation to the commercial decision.
          At Truffle Security, I&apos;ve sold to security, engineering and executive buyers
          in the same deal.
        </p>
        <ol aria-label="Recent security roles, most recent first" className="mt-7 grid min-w-0 gap-3 sm:grid-cols-2 lg:gap-4">
          {securityRoles.map(({ role, label }, index) => (
            <li
              key={role.company}
              style={riseIndex(index)}
              className="rise-in flex min-w-0 flex-col rounded-2xl border border-border bg-card p-4 sm:p-6"
            >
              <p className="editorial-eyebrow text-accent">{label}</p>
              <h3 className="mt-2 font-display text-xl leading-tight tracking-tight sm:text-2xl">
                {role.company}
              </h3>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-3 text-sm">
                <span className="font-medium">{role.title}</span>
                <span className="tabular-nums text-accent">{role.years}</span>
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">{role.points[0]}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted">
          Earlier roles:{" "}
          {earlierRoles.map((role, index) => (
            <span key={role.company}>
              {role.title} at {role.company.replace(" (Metadot)", "")} ({role.years})
              {index < earlierRoles.length - 1 ? "; " : "."}
            </span>
          ))}
        </p>
        <Link
          href="/experience#career-details"
          className="editorial-link mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline"
        >
          Full career timeline
          <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
        </Link>
      </section>

      <section aria-labelledby="leadership-title" className="section-enter border-b border-border py-12 sm:py-16">
        <p className="editorial-eyebrow text-accent">02 / Leadership &amp; GTM</p>
        <h2 id="leadership-title" className="editorial-section-title mt-3 max-w-[22ch]">
          Coaching sellers and building repeatable sales practices.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Alongside my own quota, I coach newer sellers, build the resources teams use and
          take what buyers ask in the field back to Product and Marketing.
        </p>
        <div className="mt-7 grid min-w-0 gap-3 md:grid-cols-2 lg:gap-4">
          {([
            { id: "coaching", eyebrow: "People", title: "Coaching and enablement", items: coaching },
            { id: "gtm", eyebrow: "Strategy", title: "GTM motions and playbooks", items: gtmMotions },
          ] as const).map((group, index) => (
            <article
              key={group.id}
              aria-labelledby={`leadership-${group.id}`}
              style={riseIndex(index)}
              className="rise-in min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <p className="editorial-eyebrow text-accent"><EditorialThemeLabel theme={group.eyebrow} /></p>
              <h3 id={`leadership-${group.id}`} className="mt-2 font-display text-xl leading-tight">
                {group.title}
              </h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <aside aria-label="Sales leadership approach" className="mt-6 rounded-xl border border-border bg-card p-5 sm:p-6">
          <p className="editorial-eyebrow text-muted">Field Notes · Illustrative model</p>
          <h3 className="mt-2 font-display text-xl">How I’d build a motion at your stage</h3>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3 sm:gap-0" aria-label="Sales motion stages">
            {salesMotionPhases.map((phase) => (
              <li key={phase.id} className="relative border-l border-accent/40 pl-4 sm:border-t sm:border-l-0 sm:pt-4 sm:pr-5 sm:pl-0">
                <span aria-hidden="true" className="absolute top-1.5 -left-1 size-2 rounded-full bg-accent sm:-top-1 sm:left-0" />
                <h4 className="font-display text-base font-semibold">{phase.title}</h4>
                <p className="mt-1 text-sm leading-6 text-muted">{phase.gate}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-lg border-l-4 border-accent bg-background px-4 py-3">
            <h4 className="font-display text-lg font-semibold">Who I’d hire first</h4>
            <p className="mt-1 max-w-3xl text-sm leading-6">
              I’d hire an AE when qualified deals outgrow my capacity, an SE when
              technical evaluations back up, or outbound support when we need more
              meetings with buyers who already convert.
            </p>
          </div>
          <Link href="/field-notes/build-the-motion" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
            Read the sales-motion plan →
          </Link>
        </aside>
      </section>

      <section aria-labelledby="selected-work-title" className="section-enter border-b border-border py-12 sm:py-16">
        <p className="editorial-eyebrow text-accent">03 / Selected work</p>
        <h2 id="selected-work-title" className="editorial-section-title mt-3 max-w-[20ch]">
          Professional case studies.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          What I did, who I worked with and the judgment behind it. Customer names and
          deal amounts stay private; I’m happy to walk through examples in a conversation.
        </p>
        <ul className="mt-7 grid min-w-0 gap-3 lg:grid-cols-3 lg:gap-4">
          {featuredStories.map((story, index) => (
            <li
              key={story.id}
              style={riseIndex(index)}
              className="card-lift rise-in flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <p className="editorial-eyebrow text-accent">{story.area}</p>
              <h3 className="mt-2 font-display text-xl leading-tight">{story.title}</h3>
              <Link
                href={`/work#${story.anchor}`}
                className="editorial-link mt-auto inline-flex min-h-11 items-center pt-4 text-sm font-semibold text-accent underline"
              >
                {story.action}
                <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/work"
          className="editorial-link mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline"
        >
          All professional work
          <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
        </Link>
      </section>

      <EditorialBento eyebrow="04 / Beyond the case studies" title="How I think and what I build." />

      <section aria-labelledby="build-title" className="section-enter border-b border-border py-10 sm:py-12">
        <p className="editorial-eyebrow text-accent">05 / A side quest</p>
        <div className="mt-3 max-w-2xl">
          <p className="editorial-eyebrow text-muted">{statusCopy[sideQuest.status]}</p>
          <h2 id="build-title" className="mt-2 font-display text-2xl leading-tight">
            {sideQuest.title}
          </h2>
          <p className="mt-3 text-base leading-7">{sideQuest.summary}</p>
          <Marginalia>A personal build, not employer work. See the walkthrough for its scope and limitations.</Marginalia>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            <Link
              href={sideQuest.caseStudyUrl}
              className="editorial-link inline-flex min-h-11 items-center text-sm font-semibold text-accent underline"
            >
              Read the sample {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
            <Link
              href="/side-quests"
              className="editorial-link inline-flex min-h-11 items-center text-sm font-semibold text-accent underline"
            >
              All Side Quests {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="close-title" className="section-enter py-14 sm:py-20">
        <p className="editorial-eyebrow text-accent">06 / A note</p>
        <h2 id="close-title" className="editorial-quotation mt-4 max-w-[24ch]">
          The useful next step is a conversation.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted">
          Hiring a strategic enterprise AE, a founding AE or GTM lead, or a sales leader?
          Let’s talk about the customers, team and stage you’re building for.
        </p>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          Away from work, you’ll find me traveling, discovering new electronic music, or
          working on a car or a DIY project.
        </p>
        <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
          <Link
            href={contactHref("role")}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground hover:bg-foreground"
          >
            Get in touch {" "}
            <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
          </Link>
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 min-[420px]:px-1"
          >
            About Me
          </Link>
        </div>
      </section>
    </PageMain>
  );
}
