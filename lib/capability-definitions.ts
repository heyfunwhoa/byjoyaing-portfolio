/** Public editorial capability registry, also used by sitemap coverage tests. */
export const capabilityViews = [
  {
    slug: "revenue-strategy",
    title: "Revenue Strategy",
    summary:
      "Connect account priorities, territory coverage and partner strategy to a clear commercial plan.",
    professionalHref: "/experience#enterprise-sales",
    professionalLabel: "Enterprise selling and account strategy",
    boundary: "The planning simulations use fictional companies and figures. They are independent designs, not employer forecasts.",
    slugs: ["revenue-planning-simulator", "gtm-operating-plan", "revenue-intelligence", "partner-gtm-engine"],
  },
  {
    slug: "gtm-engineering",
    title: "GTM Engineering",
    summary:
      "Turn recurring sales and research friction into workflows people can inspect, review and reuse.",
    professionalHref: "/experience#gtm-strategy",
    professionalLabel: "Competitive positioning and field guidance",
    boundary: "Explore the coverage table, related workflow designs and supporting source material.",
    slugs: ["detector-coverage-atlas", "account-intelligence", "competitive-intelligence-engine"],
  },
  {
    slug: "revenue-operations",
    title: "Revenue Operations",
    summary:
      "Make handoffs between sales, product and customer-facing teams easier to understand and follow through.",
    professionalHref: "/experience#career-details",
    professionalLabel: "Cross-functional career contributions",
    boundary: "These examples illustrate operating approaches. No live CRM, forecast or customer system is connected to this portfolio.",
    slugs: ["customer-feedback-intelligence", "product-release-intelligence", "partner-gtm-engine"],
  },
  {
    slug: "ai-product",
    title: "AI Product & Systems",
    summary:
      "Design research and product workflows that preserve sources, uncertainty and human judgment.",
    professionalHref: "/experience#gtm-strategy",
    professionalLabel: "Evidence-led field guidance",
    boundary: "AI-assisted steps are proposed where labeled. These portfolio examples do not call an LLM.",
    slugs: ["detector-coverage-atlas", "competitive-intelligence-engine", "account-intelligence"],
  },
  {
    slug: "sales-enablement",
    title: "Sales Enablement",
    summary:
      "Help sellers build product understanding, improve discovery and share useful field knowledge.",
    professionalHref: "/experience#people-leadership",
    professionalLabel: "Coaching and onboarding experience",
    boundary: "Professional enablement experience is separate from Truffle Camp, an independent curriculum design that has not been deployed.",
    slugs: ["truffle-camp", "competitive-intelligence-engine", "product-release-intelligence"],
  },
] as const;

export type CapabilityView = (typeof capabilityViews)[number];
