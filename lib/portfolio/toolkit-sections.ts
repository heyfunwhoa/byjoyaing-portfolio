import { techCategories, type TechStance } from "../portfolio.ts";
import { officialToolWebsites } from "./external-links.ts";
import { gtmSystemsToolkit } from "./toolkit-registry.ts";

type ToolkitTool = {
  id: string;
  name: string;
  note: string;
  stance: TechStance;
  logo?: string;
  href?: string;
};

export type ToolkitSection = {
  id: string;
  title: string;
  mobileLabel: string;
  summary: string;
  example: string;
  status: string;
  evidence: { label: string; href: string };
  categories: { title: string; tools: ToolkitTool[] }[];
};

const tools = new Map<string, ToolkitTool>([
  ...techCategories.flatMap((group) =>
    group.items.map((item) => [item.id, item] as const),
  ),
  ...gtmSystemsToolkit.map((item) => [item.id, item] as const),
]);
const definitions = [
  {
    id: "revenue",
    title: "Revenue execution",
    mobileLabel: "Revenue execution",
    summary: "Move complex buying decisions forward.",
    example:
      "I keep track of who’s involved in a deal, what the buyer needs to decide and who owns the next step.",
    status: "Professional practice",
    evidence: {
      label: "Explore enterprise selling",
      href: "/experience#enterprise-sales",
    },
    categories: [
      { title: "CRM & pipeline review", ids: ["salesforce", "attio"] },
      { title: "Sales engagement", ids: ["outreach", "nooks"] },
    ],
  },
  {
    id: "research",
    title: "Market & account intelligence",
    mobileLabel: "Market intelligence",
    summary: "Turn market context into useful field guidance.",
    example:
      "I check account signals against their sources and compare notes with partners to find a way into an account.",
    status: "Professional practice",
    evidence: {
      label: "Explore competitive field work",
      href: "/experience#gtm-strategy",
    },
    categories: [
      { title: "Account signals & enrichment", ids: ["linkedin", "commonroom", "clay"] },
      { title: "Territory & partner mapping", ids: ["sheets"] },
      { title: "Market research", ids: ["firecrawl", "exa"] },
    ],
  },
  {
    id: "collaboration",
    title: "Team enablement & collaboration",
    mobileLabel: "Team enablement",
    summary: "Help people ramp and share what they know.",
    example:
      "I turn recurring discovery and evaluation questions into shared resources for sellers and customer-facing teams.",
    status: "Professional practice",
    evidence: {
      label: "Explore coaching and enablement",
      href: "/experience#people-leadership",
    },
    categories: [
      { title: "Call review & coaching", ids: ["gong"] },
      { title: "Playbooks & team communication", ids: ["notion", "workspace", "slack"] },
    ],
  },
  {
    id: "build",
    title: "Building & automation",
    mobileLabel: "Building & automation",
    summary: "Turn recurring problems into practical experiments.",
    example:
      "I track portfolio changes in Linear, review them in GitHub and use n8n for recurring tasks in my own workspace.",
    status: "Personal build",
    evidence: {
      label: "Explore Projects",
      href: "/side-quests",
    },
    categories: [
      { title: "Project tracking & development", ids: ["linear", "cursor", "next", "github"] },
      { title: "Hosting & email delivery", ids: ["vercel", "aws", "resend"] },
      { title: "Workflow automation", ids: ["n8n"] },
    ],
  },
  {
    id: "ai",
    title: "AI & data practice",
    mobileLabel: "AI & data",
    summary: "Explore assistance with evidence and human review.",
    example:
      "I use AI for drafting support and am learning how structured, source-grounded information could support research workflows.",
    status: "Learning · proposed workflow",
    evidence: { label: "Read how I use AI in the sales cycle", href: "/field-notes/ai-in-the-sales-cycle" },
    categories: [
      { title: "AI writing & research", ids: ["chatgpt", "claude"] },
      { title: "Data & structured outputs", ids: ["postgres", "aisdk", "schema", "ingest"] },
    ],
  },
];
export const toolkitSections: ToolkitSection[] = definitions.map(
  ({ categories, ...section }) => ({
    ...section,
    categories: categories.map(({ title, ids }) => ({
      title,
      tools: ids.map((id) => {
        const item = tools.get(id);
        if (!item) throw new Error(`Missing toolkit item: ${id}`);
        return { ...item, href: officialToolWebsites[id] };
      }),
    })),
  }),
);
