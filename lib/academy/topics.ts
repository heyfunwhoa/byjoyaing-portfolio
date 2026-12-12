/**
 * Library topics. Each lesson belongs to exactly one topic; the catalog lists
 * topics in this order. `labs` are academyResources ids shown as practice for
 * the topic. AI basics comes second because its privacy and grounding lessons
 * are prerequisites across later topics. Learning paths are separate curated
 * sequences.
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
    labs: ["programming", "version-control", "lockfiles", "build-rate-limits"],
  },
  {
    id: "ai-basics",
    title: "AI basics",
    slugs: [
      "what-is-ai",
      "evolution",
      "privacy",
      "prompting",
      "verification",
      "llms-models-inference-gateways",
    ],
    labs: ["playground"],
  },
  {
    id: "frontend",
    title: "Frontend and content",
    slugs: [
      "frontend-building-blocks",
      "storybook-visual-regression",
      "cms-fundamentals",
    ],
    labs: [],
  },
  {
    id: "systems",
    title: "APIs, data and integrations",
    slugs: [
      "mcp-vs-rest-api",
      "database-branching-recovery",
      "background-job-recovery",
      "gke-terraform-sensor-rollout",
      "integration-registry-finops",
      "measure-product-use-safely",
    ],
    labs: ["follow-one-click", "systems-roadmap"],
  },
  {
    id: "security",
    title: "Security, identity and data protection",
    slugs: [
      "better-auth-gtm-workspace",
      "security-hardening-release-gates",
      "secure-account-import-research",
    ],
    labs: ["identity-journey", "credential-risk"],
  },
  {
    id: "building-with-ai",
    title: "Building with AI",
    slugs: ["evaluate-ai-models", "skills", "fde-ai-agent-engineering"],
    labs: [],
  },
  {
    id: "gtm-research",
    title: "GTM research",
    slugs: ["gtm-research", "evidence-based-product-request"],
    labs: [],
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
    labs: [],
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
