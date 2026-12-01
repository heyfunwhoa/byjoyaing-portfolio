/**
 * Enterprise selling evidence, stage by stage.
 *
 * Every record line restates lib/portfolio.ts `roles` or a Work story, and names the employer.
 * This is professional experience (Work). Method links point to Field Notes, which hold
 * illustrative examples. Stages with no verified evidence are omitted, not shown empty:
 * negotiation, procurement and legal review, and customer handoff stay off the public site
 * until the owner supplies shareable evidence.
 */
export type EvidenceLine = { company: string; text: string };

export type SellingStage = {
  id: string;
  stage: string;
  record: readonly EvidenceLine[];
  method?: { label: string; href: string; category: "Field Notes" | "Work" };
};

export const unpublishedStages = [
  "Negotiation",
  "Procurement and legal",
  "Customer handoff",
] as const;

export const enterpriseSellingStages: readonly SellingStage[] = [
  {
    id: "account-planning",
    stage: "Strategic account planning",
    record: [
      { company: "Rapid7", text: "Full-cycle strategic sales across complex enterprise accounts." },
      { company: "Forcepoint", text: "Field lead for discovery and account strategy." },
    ],
    method: { label: "Strategic Enterprise Deal Anatomy", href: "/field-notes/enterprise-deal", category: "Field Notes" },
  },
  {
    id: "prospecting",
    stage: "Prospecting and opportunity creation",
    record: [
      { company: "Darktrace", text: "Opened a greenfield territory." },
      { company: "Forcepoint", text: "New-logo business across the Mid-Atlantic and Southeast." },
      { company: "Truffle Security", text: "Built ICP resources the sales team adopted." },
    ],
    method: { label: "Sales playbooks", href: "/field-notes/playbooks#sales-playbooks", category: "Field Notes" },
  },
  {
    id: "discovery",
    stage: "Enterprise discovery",
    record: [
      { company: "Forcepoint", text: "Co-created discovery templates the team used." },
      { company: "Truffle Security", text: "Built discovery resources the sales team adopted." },
    ],
    method: { label: "Discovery practice", href: "/field-notes#discovery-practice", category: "Field Notes" },
  },
  {
    id: "multithreading",
    stage: "Multithreading and executive engagement",
    record: [
      { company: "Truffle Security", text: "Full-cycle sales to security, engineering and executive buyers." },
      { company: "Rapid7", text: "Threat-intelligence resource for accounts, partners and customers." },
    ],
    method: { label: "Multithreading & Stakeholder Mapping", href: "/field-notes/multithreading", category: "Field Notes" },
  },
  {
    id: "evaluation",
    stage: "Technical evaluation and proof of value",
    record: [
      { company: "Truffle Security", text: "Built proof-of-concept resources the sales team adopted, and co-wrote setup guides with solution architects." },
      { company: "Forcepoint", text: "Worked with solution architects to write setup guides." },
    ],
    method: { label: "MEDDPICC decision packet", href: "/field-notes/enterprise-deal#decision-packet", category: "Field Notes" },
  },
  {
    id: "business-case",
    stage: "Business case and value",
    record: [
      { company: "Darktrace", text: "Coached newer sellers on value-based selling." },
    ],
    method: { label: "Strategic Enterprise Deal Anatomy", href: "/field-notes/enterprise-deal#apply-the-approach", category: "Field Notes" },
  },
  {
    id: "competitive",
    stage: "Competitive positioning",
    record: [
      { company: "Truffle Security", text: "Built competitive resources the sales team adopted." },
      { company: "Darktrace", text: "Coached newer sellers on competitive positioning." },
    ],
    method: { label: "Competitive Intelligence Engine field practice", href: "/work/competitive-intelligence-engine", category: "Work" },
  },
  {
    id: "closing",
    stage: "Closing",
    record: [
      { company: "Forcepoint", text: "Closed strategic web-security opportunities." },
      { company: "Truffle Security", text: "Full-cycle enterprise sales, from first conversation to the commercial decision." },
    ],
  },
  {
    id: "expansion",
    stage: "Account expansion",
    record: [
      { company: "Forcepoint", text: "Expansion business across an enterprise territory." },
    ],
  },
];
