import { completePageMetadata } from "@/lib/page-metadata";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { LeadershipLevels } from "@/components/editorial/leadership-levels";
import { MoreProfessionalEvidence, SelectedWork } from "@/components/editorial/selected-work";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { industriesSold } from "@/lib/work/domains";
import { contactHref } from "@/lib/contact-reasons";
import { PageMain } from "@/components/page-main";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = completePageMetadata(
  {
  alternates: { canonical: "/experience" },
  openGraph: { url: "/experience" },
  title: "Experience: Enterprise Sales, Coaching & Career",
  description:
    "Kristen Aing's professional experience: enterprise cybersecurity selling, coaching and GTM playbooks, plus the career timeline across Truffle Security, Darktrace, Rapid7, Forcepoint and Websense, and earlier GTM and channel roles at Das Keyboard and Quantcast.",
},
  "/experience",
);

/** Each employer links to its story on this page. Independent builds live in Side Quests. */
const related: Record<string, { href: string; label: string }[]> = {
  "Truffle Security": [
    { href: "#enterprise-sales", label: "Enterprise selling at Truffle" },
    { href: "#people-leadership", label: "Coaching and enablement" },
    { href: "/work/competitive-intelligence-engine", label: "Competitive briefs" },
  ],
  Darktrace: [{ href: "#people-leadership", label: "Coaching newer sellers" }],
  Rapid7: [{ href: "#gtm-strategy", label: "Threat-intelligence playbooks" }],
  Forcepoint: [{ href: "#enterprise-sales", label: "Enterprise selling" }],
  "Das Keyboard (Metadot)": [{ href: "#gtm-strategy", label: "Global channel program" }],
};

const nextSteps = [
  { href: "/field-notes", label: "Field Notes", detail: "How I approach discovery, deals and coaching." },
  { href: contactHref("connect"), label: "Contact", detail: "Ask about the work or an anonymized example." },
  { href: "/private-work", label: "Work samples", detail: "How I share additional materials." },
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
            I’ve sold to teams in {industriesSold.join(", ")}. At Truffle Security, I won a manufacturing customer that later expanded.
            At Rapid7, I wrote the playbooks our portfolio team used to talk with buyers about threat intelligence.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[12rem]">
          <OrbitStudyIllustration variant="experience" />
          <p className="editorial-eyebrow mt-3 text-center text-muted">Leader / Experience</p>
        </div>
      </section>
      <SelectedWork />
      <LeadershipLevels />
      <ExperienceTimeline related={related} />
      <MoreProfessionalEvidence />
      <nav aria-labelledby="experience-next-title" className="my-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 id="experience-next-title" className="text-lg font-semibold">Where to go next</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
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
      </nav>
    </PageMain>
  );
}
