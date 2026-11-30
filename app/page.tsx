import { completePageMetadata } from "@/lib/page-metadata";
import { KeepPhrases } from "@/components/keep-phrases";
import { BrandAvatar, homeBrandAvatarPortrait } from "@/components/brand-avatar";
import { ArrowRight } from "@/components/icons/arrow-right";
import { CelestialFrame } from "@/components/celestial-frame";
import { EditorialBento } from "@/components/editorial-bento";
import { Marginalia } from "@/components/marginalia";
import { PageMain } from "@/components/page-main";
import { ProjectTechnologyStack } from "@/components/portfolio/technology-stack";
import { salesMotionPhases } from "@/lib/field-notes/sales-motion";
import { homePage } from "@/lib/home/editorial";
import { directoryProjects } from "@/lib/project-directory";
import { getProject, roles, statusCopy, statusHelp } from "@/lib/portfolio";
import { salesFor } from "@/lib/sales";
import type { Metadata } from "next";
import Link from "next/link";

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

export default function Home() {
  const current = roleByCompany("Truffle Security");
  const earlier = [roleByCompany("Rapid7"), roleByCompany("Forcepoint")];
  const roleProofs = [
    {
      role: current,
      label: "Developer security",
      detail:
        "Created discovery templates and co-wrote setup guides with solution architects.",
      href: "/work#people-leadership",
      action: "See how I coach sellers",
    },
    {
      role: earlier[0],
      label: "Strategic enterprise",
      detail: "Wrote threat-intelligence playbooks the portfolio team used.",
      href: "/work#enterprise-sales",
      action: "See how I run enterprise deals",
    },
    {
      role: earlier[1],
      label: "Security sales",
      detail: "Closed strategic web-security opportunities and supported broader field execution.",
      href: "/experience#career-details",
      action: "Full career timeline",
    },
  ];
  const sideQuest = directoryProjects.find((project) => project.slug === "detector-coverage-atlas",
  );
  if (!sideQuest) {
    throw new Error("Missing detector-coverage-atlas");
  }
  const sideQuestRecord = getProject(sideQuest.slug);
  if (!sideQuestRecord) {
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
          <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
            <Link
              href="/work"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground hover:bg-foreground"
            >
              Explore Work {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#D4CEC4] px-5 py-3 text-center text-sm font-semibold text-[#F3EFE6] hover:bg-white/10"
            >
              About Me {" "}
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

      <section aria-labelledby="credibility-title" className="section-enter border-b border-border py-12 sm:py-16">
        <p className="editorial-eyebrow text-accent">01 / Credibility</p>
        <h2 id="credibility-title" className="editorial-section-title mt-3 max-w-[24ch]">
          Enterprise sales, team development, and practical systems.
        </h2>
        <div className="mt-6 grid min-w-0 gap-3 sm:mt-7 sm:grid-cols-2 lg:grid-cols-3">
          {roleProofs.map(({ role, label, detail, href, action }, index) => (
            <article
              key={role.company}
              className={`flex min-w-0 flex-col rounded-2xl border border-border bg-card p-4 sm:p-6 ${
                index === 2
                  ? "sm:col-span-2 sm:w-1/2 sm:justify-self-center lg:col-span-1 lg:w-full"
                  : ""
              }`}
            >
              <p className="editorial-eyebrow text-accent">{label}</p>
              <h3 className="mt-2 font-display text-xl leading-tight tracking-tight sm:mt-3 sm:text-2xl">
                {role.company}
              </h3>
              <p className="mt-1 text-sm font-medium leading-6">{role.title}</p>
              {/* Phones show the evidence line only; the role summary returns from sm. */}
              <p className="mt-4 hidden text-sm leading-6 text-muted sm:block">
                {role.points[0]}
              </p>
              {detail ? (
                <p className="mt-3 text-sm leading-6 text-muted">{detail}</p>
              ) : null}
              <Link
                href={href}
                className="editorial-link mt-auto inline-flex min-h-11 items-center pt-2 text-sm font-semibold text-accent underline sm:pt-4"
              >
                {action}
                <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted">
          Earlier, I co-created an agency-targeting and outreach playbook as an early
          member of Quantcast’s Austin sales team, and helped stand up a global
          channel program with executive leadership at Das Keyboard.
          {" "}<Link href="/work#gtm-strategy" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
            See how I build a GTM motion →
          </Link>
        </p>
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

      <EditorialBento />

      <section aria-labelledby="build-title" className="section-enter border-b border-border py-12 sm:py-16">
        <p className="editorial-eyebrow text-accent">03 / A side quest</p>
        <div className="mt-4 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <p className="editorial-eyebrow text-muted">{statusCopy[sideQuest.status]}</p>
            <h2 id="build-title" className="editorial-section-title mt-3 max-w-[16ch]">
              {sideQuest.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7">{sideQuest.summary}</p>
            <Marginalia>A personal build, not employer work. See the walkthrough for its scope and limitations.</Marginalia>
          </div>
          <div className="min-w-0">
            <dl className="grid max-w-xl gap-4 border-l-2 border-border pl-5">
              <div>
                <dt className="editorial-eyebrow text-accent">Problem</dt>
                <dd className="mt-1 text-sm leading-6">{sideQuestRecord.problem.summary}</dd>
              </div>
              <div>
                <dt className="editorial-eyebrow text-accent">Contribution</dt>
                <dd className="mt-1 text-sm leading-6">{sideQuest.role}</dd>
              </div>
              <div>
                <dt className="editorial-eyebrow text-accent">Intended value</dt>
                <dd className="mt-1 text-sm leading-6">{salesFor(sideQuest.slug).decision}</dd>
              </div>
            </dl>
            <p className="mt-5 text-xs leading-5 text-muted">
              {statusHelp[sideQuest.status]} Built with:
            </p>
            <ProjectTechnologyStack slug={sideQuest.slug} presentation="compact" labels className="mt-2" />
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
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
        </div>
      </section>

      <section aria-labelledby="close-title" className="section-enter py-14 sm:py-20">
        <p className="editorial-eyebrow text-accent">04 / A note</p>
        <h2 id="close-title" className="editorial-quotation mt-4 max-w-[24ch]">
          The useful next step is a conversation.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted">
          Looking for someone to own complex enterprise deals and help build the sales motion? Let’s talk about the customers, team and stage you’re building for.
        </p>
        <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
          <Link
            href="/contact"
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

