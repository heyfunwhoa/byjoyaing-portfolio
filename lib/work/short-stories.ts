import { anonymizedDeal } from "./anonymized-deal.ts";
import type { WorkNarrativeId } from "./narratives.ts";

/**
 * Short versions of the three Experience stories. Every line restates copy from
 * content/work/stories, lib/work/anonymized-deal.ts or the role timeline.
 * The long case studies were retired from the page (Dec 14, 2026); Field Notes
 * holds the method, so each story ends with links there.
 */
/** One outcome/anchor per existing story, shared by Home and Experience. */
export const storyHighlights = {
  "enterprise-selling": {
    id: "enterprise-sales",
    title: "Enterprise Sales",
    outcome: "Manufacturing customer won and expanded",
    description: "At Truffle Security, I won a manufacturing customer after a three-to-six-month sale involving application security, product security, R&D and engineering. The customer later expanded.",
  },
  "team-enablement": {
    id: "people-leadership",
    title: "People & Leadership",
    outcome: "An SDR I coached was promoted to AE",
    description: "At Truffle Security and Forcepoint, I coached SDRs through research, campaigns, call reviews and deal management while carrying my own quota.",
  },
  "competitive-evidence": {
    id: "gtm-strategy",
    title: "GTM Strategy",
    outcome: "Sales playbooks adopted by teams",
    description: "Rapid7’s portfolio team used my threat intelligence playbooks. At Truffle Security, the sales team adopted my discovery and evaluation resources.",
  },
} as const satisfies Record<WorkNarrativeId, { id: string; title: string; outcome: string; description: string }>;

export type ShortStory = {
  bullets: readonly string[];
  example: { label: string; text: string };
  deeper: readonly { label: string; href: string }[];
};

export const shortStories: Record<WorkNarrativeId, ShortStory> = {
  "enterprise-selling": {
    bullets: [
      "Opened a greenfield territory at Darktrace, ran strategic opportunities at Rapid7, and owned new and expansion business at Forcepoint.",
      "I map who owns the risk, who will use the product and who can approve the purchase.",
      "Before an evaluation, I bring in a solution architect and agree with the buyer on what we need to prove.",
      "I time outreach to real signals and bring one shared story to the whole buying group. One AppSec team kept its incumbent AST vendor but still needed a high-fidelity source; I sold to that gap, through a proof of value to a sale.",
    ],
    example: {
      label: "One deal, anonymized",
      text: `${anonymizedDeal.industry} customer at ${anonymizedDeal.company}. Buying group: ${anonymizedDeal.buyingGroup}. ${anonymizedDeal.cycle}. ${anonymizedDeal.outcome}.`,
    },
    deeper: [
      { label: "Strategic Enterprise Deal Anatomy", href: "/field-notes/enterprise-deal" },
      { label: "Stakeholder mapping exercise", href: "/field-notes/multithreading" },
      { label: "Signal-to-conversation playbook", href: "/field-notes/playbooks#playbook-signal-to-conversation" },
    ],
  },
  "team-enablement": {
    bullets: [
      "At Truffle Security, I coached SDRs, newer AEs and solution architects, gave input on sales hires and helped onboard new teammates.",
      "At Forcepoint, as team lead, I ran coaching 1:1s with AEs and helped train SDRs.",
      "I coach SDRs on the whole job: research, targeted campaigns, role-play, call reviews and deal management.",
    ],
    example: {
      label: "What changed",
      text: "An SDR I coached was promoted to AE. My outbound coaching improved SDR responses and meetings booked.",
    },
    deeper: [
      { label: "Sales coaching example", href: "/field-notes/sales-coaching" },
      { label: "Sample AppSec seller ramp plan", href: "/field-notes/sales-coaching#ramp" },
    ],
  },
  "competitive-evidence": {
    bullets: [
      "Co-created an agency outreach playbook at Quantcast and helped set up Das Keyboard’s global channel program.",
      "Wrote threat-intelligence playbooks Rapid7’s portfolio team used.",
      "I log the questions I hear in deals and take recurring ones back to Product and Marketing.",
    ],
    example: {
      label: "What stuck",
      text: "The Truffle Security sales team adopted my discovery and evaluation resources.",
    },
    deeper: [
      { label: "How I’d build a motion", href: "/field-notes/build-the-motion" },
      { label: "Sales playbooks", href: "/field-notes/playbooks#sales-playbooks" },
    ],
  },
};
