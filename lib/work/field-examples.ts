/**
 * Professional field examples for the GTM Strategy Work story.
 * Employer examples restate Kristen's published career account. Publisher links support product context only.
 */
export const fieldExamples = [
  {
    id: "rapid7",
    company: "Rapid7",
    kind: "Field work",
    title: "Making threat intelligence usable across a sales team",
    context:
      "Rapid7 acquired IntSights in July 2021. The announcement explains what external threat intelligence added to its security portfolio.",
    action:
      "As a strategic AE, I sold threat intelligence and wrote playbooks the broader portfolio team could use in those conversations.",
    outcome:
      "The portfolio team used the playbooks, and I served as its field resource for threat intelligence.",
    source: {
      label: "Rapid7’s acquisition announcement",
      href: "https://www.rapid7.com/about/press-releases/rapid7-acquires-intsights/",
    },
    artifact: {
      label: "My sales experience",
      href: "/experience#career-details",
    },
  },
  {
    id: "truffle",
    company: "Truffle Security",
    kind: "Field work",
    title: "Turning recurring buyer questions into discovery guides",
    context:
      "Selling secrets detection put me in conversations with security, engineering and executive buyers. The same questions came up during discovery and technical evaluations.",
    action:
      "I turned recurring questions into discovery and proof-of-concept resources the sales team adopted. I co-wrote setup guides with solution architects, created product training for new hires and brought field feedback to Product and Marketing.",
    outcome:
      "The sales team adopted the discovery and evaluation materials. I helped onboard people across sales, solutions architecture and customer success.",
    source: {
      label: "TruffleHog product overview",
      href: "https://trufflesecurity.com/trufflehog",
    },
    artifact: { label: "My enablement work", href: "/experience#people-leadership" },
  },
] as const;
