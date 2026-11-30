import { roles } from "@/lib/portfolio";
import { atlasSampleMarkers, approvedDestinations } from "@/lib/atlas";
import {
  CuriosityCabinet,
  EvidenceCallout,
  MidnightPanel,
  MilestoneTimeline,
  OrbitSectionHeader,
  PullNote,
} from "@/components/celestial/editorial-kit";
import { PersonalAtlas } from "@/components/celestial/personal-atlas";

/**
 * Design Lab showcase for the warm-celestial kit (KRU-392).
 * Demo copy is either already public on the site or labelled as a placeholder.
 */
export function CelestialKitShowcase() {
  const careerMilestones = [...roles].reverse().map((role) => ({
    when: role.years.split("–")[0],
    title: role.company,
    note: role.title,
  }));

  return (
    <div className="grid gap-14">
      <div className="grid gap-4">
        <h3 className="text-lg font-semibold">Section header with orbit cue</h3>
        <OrbitSectionHeader
          id="kit-demo-header"
          label="Approach"
          title="How I work"
          intro="The orbit cue marks an occasional editorial section label. It is decorative and never used in status or data UI."
        />
      </div>

      <div className="grid gap-4">
        <h3 className="text-lg font-semibold">Pull note</h3>
        <PullNote source="Guiding philosophy">
          People first. Problem-driven. Systems-minded.
        </PullNote>
      </div>

      <div className="grid gap-4">
        <h3 className="text-lg font-semibold">Evidence callout</h3>
        <EvidenceCallout
          title="Revenue Planning Simulator"
          contribution="I built the planner so retention, expansion, and new ARR stay separate formulas."
          evidence="An editable planning year for a fictional company. The formulas can be inspected in the case study."
          limits="The company is fictional and the dollar amounts are fixtures."
        />
      </div>

      <div className="grid gap-4">
        <h3 className="text-lg font-semibold">Midnight panel</h3>
        <MidnightPanel labelledBy="kit-demo-midnight">
          <p className="editorial-eyebrow text-surface-dark-accent">
            One featured moment per page
          </p>
          <h4
            id="kit-demo-midnight"
            className="mt-2 max-w-xl font-display text-3xl tracking-tight text-balance"
          >
            Exploration with purpose
          </h4>
          <p className="editorial-subtle mt-3 max-w-xl leading-7">
            Placeholder copy. Use this panel for a current chapter or a single
            highlight, with light bronze for accents on midnight.
          </p>
        </MidnightPanel>
      </div>

      <div className="grid gap-4">
        <h3 className="text-lg font-semibold">Milestone timeline</h3>
        <p className="max-w-2xl text-sm text-muted">
          Shown with the public career roles. Horizontal from 1024px, vertical
          below.
        </p>
        <MilestoneTimeline
          label="Career milestones"
          milestones={careerMilestones}
        />
      </div>

      <div className="grid gap-4">
        <h3 className="text-lg font-semibold">Curiosity cabinet</h3>
        <p className="max-w-2xl text-sm text-muted">
          Placeholder drawers. Real interests come from the owner.
        </p>
        <CuriosityCabinet
          label="Curiosity cabinet (placeholders)"
          items={[
            {
              kind: "Reading",
              title: "Placeholder: a book in progress",
              note: "One line on why it is worth reading.",
            },
            {
              kind: "Making",
              title: "Placeholder: something being built",
              note: "What it is and what you're learning.",
            },
            {
              kind: "Exploring",
              title: "Placeholder: a place or idea",
              note: "What drew you to it.",
            },
            {
              kind: "Learning",
              title: "Placeholder: a skill underway",
              note: "Where you are with it.",
            },
          ]}
        />
      </div>

      <div className="grid gap-4">
        <h3 className="text-lg font-semibold">Personal Atlas</h3>
        <p className="max-w-2xl text-sm text-muted">
          Published state: {approvedDestinations.length} approved places, so the
          empty state shows. Below it, unnamed sample markers show each status.
          Country boundaries are waiting on a reviewed geometry source.
        </p>
        <PersonalAtlas
          destinations={approvedDestinations}
          caption="Personal Atlas, published state"
        />
        <PersonalAtlas
          destinations={atlasSampleMarkers}
          caption="Personal Atlas with Design Lab sample markers (not real places)"
        />
      </div>
    </div>
  );
}
