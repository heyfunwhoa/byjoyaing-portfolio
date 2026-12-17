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
    </PageMain>
  );
}
