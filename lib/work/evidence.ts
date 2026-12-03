/**
 * Professional evidence panels for the Work stories.
 *
 * Every record line restates lib/portfolio.ts `roles` or a Work story, and names the employer.
 * This is professional experience (Work). Method links point to Field Notes, which hold
 * methodology and illustrative examples, or to the one professional Work case study.
 * Areas with no verified evidence are omitted, not shown empty.
 * Security review, procurement and legal, negotiation and customer handoff (Truffle Security
 * and Forcepoint), the close plan template and handoff brief, and AI-assisted selling
 * workflows (Truffle Security) were confirmed by the owner on 2026-12-01.
 * Co-leading the Truffle Security sales team (hiring input, onboarding) and deal sizes were
 * confirmed by the owner on 2026-12-01 and are now published.
 */
export type EvidenceLine = { company: string; text: string };

export type EvidenceItem = {
  id: string;
  title: string;
  /** The problem or business need, stated generally. Not a claim about a specific deal. */
  need?: string;
  record: readonly EvidenceLine[];
  withWhom?: string;
  /** Why this matters for a future leadership role. Forward-looking reasoning, not a result. */
  relevance?: string;
  method?: { label: string; href: string; category: "Field Notes" | "Work" };
};

export type EvidencePanelData = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  items: readonly EvidenceItem[];
};

/** Areas still waiting on shareable evidence. Empty once the owner has confirmed each one. */
export const unpublishedAreas: readonly string[] = [];

const enterpriseSellingStages: readonly EvidenceItem[] = [
  {
    id: "account-planning",
    title: "Strategic account planning",
    record: [
      { company: "Rapid7", text: "Full-cycle strategic sales across complex enterprise accounts." },
      { company: "Forcepoint", text: "Field lead for discovery and account strategy." },
    ],
    method: { label: "Strategic Enterprise Deal Anatomy", href: "/field-notes/enterprise-deal", category: "Field Notes" },
  },
  {
    id: "prospecting",
    title: "Prospecting and opportunity creation",
    record: [
      { company: "Darktrace", text: "Opened a greenfield territory." },
      { company: "Forcepoint", text: "New-logo business across the Mid-Atlantic and Southeast." },
      { company: "Truffle Security", text: "Built ICP resources the sales team adopted." },
    ],
    method: { label: "Sales playbooks", href: "/field-notes/playbooks#sales-playbooks", category: "Field Notes" },
  },
  {
    id: "discovery",
    title: "Enterprise discovery",
    record: [
      { company: "Forcepoint", text: "Co-created discovery templates the team used." },
      { company: "Truffle Security", text: "Built discovery resources the sales team adopted." },
    ],
    method: { label: "Discovery practice", href: "/field-notes#discovery-practice", category: "Field Notes" },
  },
  {
    id: "multithreading",
    title: "Multithreading and executive engagement",
    record: [
      { company: "Truffle Security", text: "Full-cycle sales to security, engineering and executive buyers." },
      { company: "Rapid7", text: "Threat-intelligence resource for accounts, partners and customers." },
      { company: "Truffle Security", text: "Anonymized manufacturing deal: application security, product security, R&D and engineering in one buying group." },
    ],
    method: { label: "Multithreading & Stakeholder Mapping", href: "/field-notes/multithreading", category: "Field Notes" },
  },
  {
    id: "security-and-engineering",
    title: "Bridging security and engineering",
    need: "Security tools fail when developers see them as friction. Security teams need findings that the people who build the product will actually fix.",
    record: [
      { company: "Truffle Security", text: "Sold developer-first secrets detection to security and engineering buyers together." },
      { company: "Truffle Security", text: "Co-wrote setup guides with solution architects so evaluations fit how engineering teams work." },
    ],
    withWhom: "AppSec and product security, engineering and R&D, and solution architects.",
    relevance: "The developers make the magic; security keeps it safe. A deal moves when both sides agree on a way to find and fix exposed secrets without slowing delivery.",
    method: { label: "The developer workstation is the new soft target", href: "/field-notes/developer-workstations", category: "Field Notes" },
  },
  {
    id: "evaluation",
    title: "Technical evaluation and proof of value",
    record: [
      { company: "Truffle Security", text: "Built proof-of-concept resources the sales team adopted, and co-wrote setup guides with solution architects." },
      { company: "Forcepoint", text: "Worked with solution architects to write setup guides." },
    ],
    method: { label: "MEDDPICC decision packet", href: "/field-notes/enterprise-deal#decision-packet", category: "Field Notes" },
  },
  {
    id: "business-impact",
    title: "Translating technical proof into business impact",
    record: [
      { company: "Truffle Security", text: "Carried one technical evaluation to security, engineering and executive buyers, each with a reason that fits their role." },
      { company: "Truffle Security", text: "Anonymized manufacturing deal: AppSec, product security, R&D and engineering agreed on one decision; won, then expanded." },
      { company: "Darktrace", text: "Coached newer sellers on value-based selling." },
    ],
    method: { label: "Strategic Enterprise Deal Anatomy", href: "/field-notes/enterprise-deal#apply-the-approach", category: "Field Notes" },
  },
  {
    id: "competitive",
    title: "Competitive positioning",
    record: [
      { company: "Truffle Security", text: "Built competitive resources the sales team adopted." },
      { company: "Darktrace", text: "Coached newer sellers on competitive positioning." },
    ],
    method: { label: "Competitive Intelligence Engine field practice", href: "/work/competitive-intelligence-engine", category: "Work" },
  },
  {
    id: "closing",
    title: "Closing",
    record: [
      { company: "Forcepoint", text: "Closed strategic web-security opportunities." },
      { company: "Truffle Security", text: "Full-cycle enterprise sales, from first conversation to the commercial decision, on deals from $50K to $600K ARR (about $125K on average)." },
    ],
    method: { label: "From verbal yes to a live customer", href: "/field-notes/close-to-handoff", category: "Field Notes" },
  },
  {
    id: "security-review",
    title: "Security review",
    record: [
      { company: "Truffle Security", text: "Ran vendor security reviews with our security team: questionnaires, SOC 2 and penetration test requests." },
      { company: "Forcepoint", text: "Ran vendor security reviews with our security team on enterprise deals." },
    ],
    method: { label: "Security review step", href: "/field-notes/close-to-handoff#security-review", category: "Field Notes" },
  },
  {
    id: "procurement-negotiation",
    title: "Procurement, legal and negotiation",
    record: [
      { company: "Truffle Security", text: "Kept MSA, DPA and order form redlines on a shared timeline with the buyer, and traded term, payment timing, scope or start date for pricing within approval limits." },
      { company: "Forcepoint", text: "Worked buyers' procurement and legal processes and negotiated within approval limits." },
      { company: "Truffle Security", text: "Built a mutual close plan template for the path from technical win to signature." },
    ],
    method: { label: "Procurement and negotiation steps", href: "/field-notes/close-to-handoff#procurement-legal", category: "Field Notes" },
  },
  {
    id: "customer-handoff",
    title: "Customer handoff",
    record: [
      { company: "Truffle Security", text: "Built a handoff brief, and brought customer success and solution architects in before signature." },
      { company: "Forcepoint", text: "Brought the post-sale team in before signature." },
    ],
    method: { label: "Customer handoff step", href: "/field-notes/close-to-handoff#handoff", category: "Field Notes" },
  },
  {
    id: "expansion",
    title: "Account expansion",
    record: [
      { company: "Forcepoint", text: "Expansion business across an enterprise territory." },
      { company: "Truffle Security", text: "Anonymized manufacturing deal: won as a new customer, then expanded." },
    ],
  },
];

const peopleLeadershipAreas: readonly EvidenceItem[] = [
  {
    id: "co-leading",
    title: "Co-leading the sales team",
    need: "A growing sales team needs someone close to the deals to help choose who joins and get them productive.",
    record: [
      { company: "Truffle Security", text: "Co-led the sales team, with hiring input and onboarding for new hires across sales, solutions architecture and customer success." },
      { company: "Forcepoint", text: "As team lead, held coaching 1:1s with AEs and helped train SDRs." },
    ],
    withWhom: "Sales leadership, new hires, AEs and SDRs.",
    relevance: "Hiring input and onboarding are the first leadership responsibilities in an early sales team, and I have done both while carrying a quota.",
    method: { label: "How I'd choose the first hires", href: "/field-notes/build-the-motion#first-hire", category: "Field Notes" },
  },
  {
    id: "coaching",
    title: "Coaching and developing sellers",
    need: "Newer sellers need help running discovery, positioning against competitors and talking about value, from someone who is still in live deals.",
    record: [
      { company: "Darktrace", text: "Coached newer sellers on discovery, competitive positioning and value-based selling." },
      { company: "Truffle Security", text: "Coached SDRs, newer AEs and solution architects while carrying my own quota." },
      { company: "Forcepoint", text: "Held coaching 1:1s with AEs as team lead." },
    ],
    withWhom: "SDRs, newer AEs and solution architects.",
    relevance: "Coaching from inside live deals is the core of a player-coach role: the advice comes from what is working this quarter.",
    method: { label: "Sales coaching exercise", href: "/field-notes/sales-coaching", category: "Field Notes" },
  },
  {
    id: "onboarding",
    title: "Onboarding and enablement",
    need: "Security products are technical. New hires need product, buyer and evaluation context before they can run a deal well.",
    record: [
      { company: "Truffle Security", text: "Created product training for new hires and helped onboard teammates across sales, solutions architecture and customer success." },
      { company: "Darktrace", text: "Built product and industry training and onboarding resources." },
      { company: "Websense", text: "Built cybersecurity ramp resources for new hires." },
    ],
    withWhom: "Sales, solutions architecture and customer success teammates.",
    relevance: "An early sales team grows through onboarding. I have built that material at three security companies while selling.",
    method: { label: "Carry the practice into onboarding", href: "/field-notes/sales-coaching#ramp", category: "Field Notes" },
  },
  {
    id: "discovery-qualification",
    title: "Improving discovery and qualification",
    need: "When every seller runs discovery differently, it is hard to tell which opportunities are real or to coach to one standard.",
    record: [
      { company: "Forcepoint", text: "Co-created discovery templates the team used, and served as a field lead for discovery and account strategy." },
      { company: "Truffle Security", text: "Built discovery and proof-of-concept resources the sales team adopted." },
    ],
    withWhom: "The sales teams at Forcepoint and Truffle Security.",
    relevance: "A shared discovery and qualification standard is what lets a sales leader inspect pipeline and coach to the same bar.",
    method: { label: "Coaching scorecard with MEDDPICC behaviors", href: "/field-notes/sales-coaching#scorecard", category: "Field Notes" },
  },
  {
    id: "technical-teams",
    title: "Working with technical teams",
    need: "Technical evaluations stall when sellers and solution architects work from different assumptions.",
    record: [
      { company: "Forcepoint", text: "Worked with solution architects to write setup guides." },
      { company: "Truffle Security", text: "Co-wrote setup guides with solution architects." },
    ],
    withWhom: "Solution architects.",
    relevance: "In an early team the AE and SE share every evaluation. Writing the guidance together sets up that working relationship from the start.",
    method: { label: "MEDDPICC decision packet", href: "/field-notes/enterprise-deal#decision-packet", category: "Field Notes" },
  },
];

const gtmAreas: readonly EvidenceItem[] = [
  {
    id: "repeatable-practices",
    title: "Developing repeatable sales practices",
    need: "A motion only repeats when what works in one deal is written down for the next seller.",
    record: [
      { company: "Rapid7", text: "Wrote threat-intelligence playbooks the portfolio team used, and served as the field resource for that motion." },
      { company: "Truffle Security", text: "Built discovery, ICP, competitive and POC resources the sales team adopted." },
      { company: "Forcepoint", text: "Co-created discovery templates the team used." },
    ],
    withWhom: "Rapid7's portfolio team and the Forcepoint and Truffle Security sales teams.",
    relevance: "These are the building blocks a first sales leader writes: playbooks the team actually uses, kept current by someone who also sells.",
    method: { label: "Sales playbooks", href: "/field-notes/playbooks#sales-playbooks", category: "Field Notes" },
  },
  {
    id: "account-territory",
    title: "Supporting account and territory strategy",
    need: "A new motion has to decide which accounts and segments to work first.",
    record: [
      { company: "Forcepoint", text: "Field lead for discovery and account strategy in Mid-Atlantic and Southeast enterprise." },
      { company: "Darktrace", text: "Opened a greenfield territory." },
      { company: "Truffle Security", text: "Built ICP resources the sales team adopted." },
    ],
    relevance: "Choosing where to focus is one of the first strategic calls in a new motion, and it shapes every hire that follows.",
    method: { label: "Strategic Enterprise Deal Anatomy", href: "/field-notes/enterprise-deal", category: "Field Notes" },
  },
  {
    id: "early-gtm",
    title: "Supporting early GTM development",
    need: "A new market or channel needs a target, an outreach approach and a partner path before there is a team to run it.",
    record: [
      { company: "Quantcast", text: "Early member of the Austin sales team. Co-created a GTM playbook for agency targeting and repeatable outreach." },
      { company: "Das Keyboard (Metadot)", text: "Helped stand up a global channel program with executive leadership, and managed distributor and reseller relationships." },
    ],
    withWhom: "The early Austin sales team at Quantcast; executive leadership, distributors and resellers at Das Keyboard.",
    relevance: "Early-stage sales work is mostly this: choosing a target, writing the first playbook and opening the first channels.",
    method: { label: "How I'd build a motion at your stage", href: "/field-notes/build-the-motion", category: "Field Notes" },
  },
  {
    id: "ai-assisted-selling",
    title: "AI-assisted selling workflows",
    need: "AI saves a seller hours on research, notes and drafts, but only if someone decides what it may draft and what a person checks.",
    record: [
      { company: "Truffle Security", text: "Used AI for account research and call prep." },
      { company: "Truffle Security", text: "Used AI each week to summarize account signals, mainly security and engineering hiring and tech stack and GitHub changes, rank which accounts to work first and draft outreach, verifying each signal before acting." },
      { company: "Truffle Security", text: "Used AI to turn call notes into recaps and follow-ups." },
      { company: "Truffle Security", text: "Used AI for competitive research." },
      { company: "Truffle Security", text: "Used AI to draft enablement and onboarding content for the team." },
    ],
    relevance: "A first sales leader sets how the team uses AI: what it drafts, what a person checks and what data never goes in.",
    method: { label: "AI in the sales cycle", href: "/field-notes/ai-in-the-sales-cycle", category: "Field Notes" },
  },
  {
    id: "product-feedback",
    title: "Cross-functional collaboration and product feedback",
    need: "Product and Marketing need to hear what buyers keep asking, in a form they can act on.",
    record: [
      { company: "Truffle Security", text: "Brought field feedback to Product and Marketing." },
    ],
    withWhom: "Product and Marketing at Truffle Security.",
    relevance: "In an early company the first sales leader is a main channel from buyers to the roadmap and the message.",
  },
];

export const evidencePanels: Record<string, EvidencePanelData> = {
  "enterprise-selling": {
    id: "enterprise-stages",
    eyebrow: "Professional experience",
    title: "Enterprise selling, stage by stage",
    intro: "Where each part of the sale shows up in my career record. Customer names and deal amounts stay private. Method links open Field Notes, which use illustrative examples.",
    items: enterpriseSellingStages,
  },
  "team-enablement": {
    id: "people-areas",
    eyebrow: "Professional experience",
    title: "Coaching and enablement, area by area",
    intro: "Each area names the need, what my career record shows, who I worked with and why it matters for leading a team. All of it alongside my own quota, without direct reports.",
    items: peopleLeadershipAreas,
  },
  "competitive-evidence": {
    id: "gtm-areas",
    eyebrow: "Professional experience",
    title: "GTM contributions, area by area",
    intro: "Each area names the need, what my career record shows, who I worked with and why it matters for building an early sales motion.",
    items: gtmAreas,
  },
};

/** Kept for the enterprise selling tests and links. */
export { enterpriseSellingStages };

export type LeadershipLevel = {
  id: string;
  title: string;
  label: string;
  items: readonly { text: string; href?: string }[];
  note?: string;
};

/**
 * Four kinds of leadership evidence, kept separate on purpose.
 * Only `held` and `influence` describe the past. `method` links to illustrative Field Notes.
 * `next` lists future responsibilities, never past titles.
 */
export const leadershipLevels: readonly LeadershipLevel[] = [
  {
    id: "held",
    title: "Responsibilities I have held",
    label: "From my career record",
    items: [
      { text: "Truffle Security: co-led the sales team, with hiring input and onboarding for new hires." },
      { text: "Forcepoint, Senior Account Executive, Lead: coaching 1:1s with AEs, SDR training, and field lead for discovery and account strategy." },
      { text: "Das Keyboard (Metadot), Manager, Global Accounts & Channel: helped stand up a global channel program with executive leadership and managed distributors and resellers." },
      { text: "Rapid7: field resource for the threat-intelligence motion." },
    ],
    note: "No direct reports or ownership of a team forecast. Hiring input is not the same as owning hiring decisions.",
  },
  {
    id: "influence",
    title: "Leadership through influence and coaching",
    label: "From my career record",
    items: [
      { text: "Coached SDRs, newer AEs and solution architects at Truffle Security, and newer sellers at Darktrace." },
      { text: "Created product training for new hires at Darktrace and Truffle Security." },
      { text: "Built resources the Truffle Security sales team adopted, and playbooks Rapid7's portfolio team used." },
      { text: "Did all of this while carrying my own quota." },
    ],
  },
  {
    id: "method",
    title: "Capability shown through methodology",
    label: "Field Notes, illustrative",
    items: [
      { text: "How I'd build a motion at your stage", href: "/field-notes/build-the-motion" },
      { text: "Sales coaching and onboarding exercise", href: "/field-notes/sales-coaching" },
      { text: "Multithreading, with a sales leader view", href: "/field-notes/multithreading" },
      { text: "Strategic Enterprise Deal Anatomy", href: "/field-notes/enterprise-deal" },
    ],
  },
  {
    id: "next",
    title: "What I'm ready to take on next",
    label: "Future responsibilities, not past titles",
    items: [
      { text: "Carry a number while writing the first repeatable playbook." },
      { text: "Choose the first hires by the bottleneck: AE, SE or outbound support." },
      { text: "Run a weekly pipeline and forecast review the team uses." },
      { text: "Onboard new sellers against a ramp plan built from real deals." },
      { text: "Bring buyer feedback to Product and Marketing on a regular cadence." },
    ],
  },
];
