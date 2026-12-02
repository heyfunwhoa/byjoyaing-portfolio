/**
 * AI in the sales cycle: how Kristen uses AI for research, notes, competitive work and
 * enablement, and the checks around it. Methodology, not a record of specific deals,
 * customers or results. No customer data appears here.
 */
export type AiWorkflow = {
  id: string;
  title: string;
  aiDoes: string;
  iCheck: string;
  neverIn: string;
};

export const aiWorkflows: readonly AiWorkflow[] = [
  {
    id: "account-research",
    title: "Account research and call prep",
    aiDoes: "Pulls public signals into a short brief: what the company builds, recent news, likely security and engineering owners, and questions worth asking.",
    iCheck: "Every claim against its source and date before it shapes a call plan. A guess stays labeled as a guess.",
    neverIn: "Internal pipeline data or anything a buyer shared under NDA.",
  },
  {
    id: "signal-prioritization",
    title: "Prioritizing account signals",
    aiDoes: "Every week, pulls together signals across my accounts, mainly security and engineering hiring and changes in their tech stack and GitHub activity. It summarizes them, suggests which accounts to work first and why, and drafts outreach that references the signal.",
    iCheck: "That each signal is real, recent and relevant to what we sell before an account moves up the list or a draft goes out. The ranking is a starting point; I make the final call.",
    neverIn: "Outreach triggered by a signal no one has checked.",
  },
  {
    id: "notes-follow-ups",
    title: "Call notes to recaps and follow-ups",
    aiDoes: "Turns my notes into a recap: what we heard, decisions, open questions, owners and next steps.",
    iCheck: "That nothing was added that the buyer did not say, and that owners and dates match what was agreed.",
    neverIn: "Unapproved tools for customer conversations. Notes stay in the workspace the company approves.",
  },
  {
    id: "competitive-research",
    title: "Competitive research",
    aiDoes: "Collects competitors' public claims, docs and release notes so I can compare them side by side.",
    iCheck: "Primary sources for any difference I would say out loud to a buyer. Vendor marketing alone is not proof.",
    neverIn: "A claim about a competitor I cannot point to a source for.",
  },
  {
    id: "enablement-drafts",
    title: "Enablement and onboarding drafts",
    aiDoes: "Drafts first versions of training, guides and onboarding material from what the team already knows.",
    iCheck: "Accuracy with the solution architects and product team before anything reaches a new hire.",
    neverIn: "Customer names or deal details used as training examples.",
  },
];

/** What a team lead would set so AI use is consistent and safe across the team. */
export const aiTeamStandards = [
  "Write down which tools are approved for customer data and which are for public research only.",
  "AI drafts; a person sends. Nothing goes to a buyer without a seller reading it first.",
  "Keep sources with every research brief, so the next seller can check it.",
  "Share prompts that work as team templates, and retire ones that produce errors.",
  "Review AI-drafted enablement with solution architects before it reaches new hires.",
] as const;
