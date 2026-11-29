/**
 * Library topics. Each lesson belongs to exactly one topic; the catalog lists
 * topics in this order. Learning paths are separate curated sequences.
 */
export const lessonTopics = [
  {
    id: "software-delivery",
    title: "How software gets built",
    slugs: [
      "idea-to-verified-release",
      "reading-code-and-yaml",
      "package-registries",
      "cursor-workflows",
    ],
  },
  {
    id: "frontend",
    title: "Frontend and content",
    slugs: [
      "frontend-building-blocks",
      "storybook-visual-regression",
      "cms-fundamentals",
    ],
  },
  {
    id: "systems",
    title: "APIs, data and integrations",
    slugs: [
      "mcp-vs-rest-api",
      "database-branching-recovery",
      "background-job-recovery",
      "integration-registry-finops",
      "measure-product-use-safely",
    ],
  },
  {
    id: "security",
    title: "Security, identity and data protection",
    slugs: [
      "better-auth-gtm-workspace",
      "security-hardening-release-gates",
      "secure-account-import-research",
    ],
  },
  {
    id: "ai-basics",
    title: "AI basics",
    slugs: [
      "what-is-ai",
      "llms-models-inference-gateways",
      "evolution",
      "prompting",
      "privacy",
      "verification",
    ],
  },
  {
    id: "building-with-ai",
    title: "Building with AI",
    slugs: ["evaluate-ai-models", "skills", "fde-ai-agent-engineering"],
  },
  {
    id: "gtm-research",
    title: "GTM research",
    slugs: ["gtm-research", "evidence-based-product-request"],
  },
  {
    id: "enterprise-deal-cycle",
    title: "Enterprise deal cycle",
    slugs: [
      "sales-frameworks",
      "evaluation-discovery",
      "evaluation-value",
      "evaluation-deployment",
      "evaluation-poc",
      "evaluation-map",
      "enterprise-contracts-sales-cycle",
      "evaluation-procurement",
      "security-assessments-buyer-size",
      "evaluation-security",
      "evaluation-negotiation",
      "evaluation-readout",
      "evaluation-handoff",
    ],
  },
] as const;

export type TopicId = (typeof lessonTopics)[number]["id"];
export type LessonTopic = (typeof lessonTopics)[number];

export const topicOrder: readonly string[] = lessonTopics.flatMap((topic) => [
  ...topic.slugs,
]);

export function getLessonTopic(slug: string): LessonTopic | undefined {
  return lessonTopics.find((topic) =>
    (topic.slugs as readonly string[]).includes(slug),
  );
}
