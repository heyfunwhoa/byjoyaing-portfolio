import { completePageMetadata } from "@/lib/page-metadata";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { LeadershipLevels } from "@/components/editorial/leadership-levels";
import { SelectedWork } from "@/components/editorial/selected-work";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { industriesSold } from "@/lib/work/domains";
import { PageMain } from "@/components/page-main";
import type { Metadata } from "next";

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

export default function ExperiencePage() {
  return (
    <PageMain>
      <section className="grid items-center gap-6 border-b border-border py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-8 lg:py-16">
        <div className="min-w-0">
          <p className="editorial-eyebrow text-accent">Experience</p>
          <h1 className="editorial-title mt-3 max-w-[24ch]">
            <span className="block">Winning complex deals.</span>{" "}
            <span className="block">Building repeatable sales motions.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted text-pretty">
            My experience spans enterprise cybersecurity sales, coaching sellers, and building repeatable GTM practices. I’ve sold to teams in {industriesSold.join(", ")}. The work below shows my own contributions and how I would build on them to lead a sales team.
          </p>
        </div>
        <div className="mx-auto hidden w-full max-w-[12rem] lg:block">
          <OrbitStudyIllustration variant="experience" />
          <p className="editorial-eyebrow mt-3 text-center text-muted">Leader / Experience</p>
        </div>
      </section>
      <SelectedWork />
      <LeadershipLevels />
      <ExperienceTimeline related={related} />
    </PageMain>
  );
}
