import { completePageMetadata } from "@/lib/page-metadata";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { domainsAndBuyers, industriesSold } from "@/lib/work/domains";
import { MaterialsInvitation } from "@/components/materials-invitation";
import { PageMain } from "@/components/page-main";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
  alternates: { canonical: "/experience" },
  openGraph: { url: "/experience" },
  title: "Experience: Career Timeline",
  description:
    "Kristen Aing's career timeline: enterprise security sales roles at Truffle Security, Darktrace, Rapid7, Forcepoint and Websense, plus earlier GTM and channel roles at Das Keyboard and Quantcast.",
},
  "/experience",
);

/** Each employer links only to professional Work. Independent builds live in Side Quests. */
const related: Record<string, { href: string; label: string }[]> = {
  "Truffle Security": [
    { href: "/work#enterprise-sales", label: "Enterprise selling at Truffle" },
    { href: "/work#people-leadership", label: "Coaching and enablement" },
    { href: "/work/competitive-intelligence-engine", label: "Competitive briefs" },
  ],
  Darktrace: [{ href: "/work#people-leadership", label: "Coaching newer sellers" }],
  Rapid7: [{ href: "/work#gtm-strategy", label: "Threat-intelligence playbooks" }],
  Forcepoint: [{ href: "/work#enterprise-sales", label: "Enterprise selling" }],
  "Das Keyboard (Metadot)": [{ href: "/work#gtm-strategy", label: "Global channel program" }],
};

const nextSteps = [
  { href: "/work", label: "Work", detail: "What I did in these roles, case by case." },
  { href: "/field-notes", label: "Field Notes", detail: "How I approach discovery, deals and coaching." },
  { href: "/contact", label: "Contact", detail: "Talk about a role or the team you are building." },
] as const;

export default function ExperiencePage() {
  return (
    <PageMain>
      <section className="grid items-center gap-8 border-b border-border py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="min-w-0">
          <p className="editorial-eyebrow text-accent">Experience</p>
          <h1 className="editorial-title mt-3 max-w-[18ch]">
            Enterprise security sales, role by role.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Employers, titles, dates and responsibilities, most recent first. For what I did in
            these roles, see <Link href="/work" className="font-semibold text-accent underline underline-offset-4">Work</Link>.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[12rem]">
          <OrbitStudyIllustration variant="experience" />
          <p className="editorial-eyebrow mt-3 text-center text-muted">Leader / Experience</p>
        </div>
      </section>
      <section aria-labelledby="domains-title" className="border-b border-border py-10">
        <h2 id="domains-title" className="font-display text-2xl">Domains and buyers</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          The security domains I have sold and the people I sold to, most recent first.
          Industries I have sold into: {industriesSold.join(", ")}.
        </p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {domainsAndBuyers.map((row) => (
            <li key={row.company} className="min-w-0 rounded-xl border border-border bg-card p-4">
              <p className="flex flex-wrap items-baseline gap-x-3 text-sm">
                <span className="font-semibold">{row.company}</span>
                <span className="tabular-nums text-accent">{row.years}</span>
              </p>
              <dl className="mt-2 grid gap-1 text-sm leading-6">
                <div><dt className="sr-only">Domain</dt><dd>{row.domain}</dd></div>
                <div><dt className="inline font-medium text-muted">Buyers: </dt><dd className="inline text-muted">{row.buyers}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>
      <ExperienceTimeline related={related} />
      <nav aria-labelledby="experience-next-title" className="my-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 id="experience-next-title" className="text-lg font-semibold">Where to go next</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {nextSteps.map((step) => (
            <li key={step.href}>
              <Link
                href={step.href}
                className="flex min-h-12 flex-col justify-center rounded-lg border border-border bg-background px-4 py-3 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="text-sm font-semibold text-accent">{step.label} →</span>
                <span className="mt-1 text-xs leading-5 text-muted">{step.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted">
          Independent builds made outside employer work are in{" "}
          <Link href="/side-quests" className="font-semibold text-accent underline underline-offset-4">Side Quests</Link>.
        </p>
      </nav>
      <MaterialsInvitation tone="work" />
    </PageMain>
  );
}
