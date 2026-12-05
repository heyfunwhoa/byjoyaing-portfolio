export const salesMotionPhases = [
  {
    id: "prove",
    window: "Months 0–3",
    title: "Prove the deal",
    work: [
      "Run the full cycle myself: outbound, discovery, POC and close.",
      "Pressure-test the ICP against real conversations, not the pitch deck.",
    ],
    gate: "First closed deals, plus a repeatable first-meeting-to-opportunity rate.",
    team: "Me, the founder on strategic deals, one SE shared with product.",
  },
  {
    id: "repeat",
    window: "Months 3–9",
    title: "Make it repeatable",
    work: [
      "Turn what is working into a written playbook: discovery questions, objection handling and POC criteria.",
      "Tighten the loop with product and marketing on what buyers actually ask for.",
    ],
    gate: "A second person (rep, SE or founder) can run the playbook and get similar results.",
    team: "Add the first hire where the motion is constrained: an AE if I have more qualified pipeline than I can work, an SE if evaluations are queuing.",
  },
  {
    id: "scale",
    window: "Months 9–12",
    title: "Scale what is proven",
    work: [
      "Hire or onboard against the playbook, with a ramp plan built from my own first 90 days.",
      "Run a weekly pipeline and forecast rhythm the whole team uses.",
    ],
    gate: "Predictable pipeline and a ramp time the team can plan around.",
    team: "A small pod (AEs, an SE, outbound support) on one playbook, with me still carrying a number and owning the forecast.",
  },
] as const;

/**
 * Where a company is decides where I start. Illustrative methodology, not a past result.
 * Each entry point maps to the phase in `salesMotionPhases` the company is already in.
 */
export const stageEntryPoints = [
  {
    id: "founder-led",
    title: "Founder-led sales",
    phase: "prove",
    youHave: "A founder still closing most deals, a few customers and little written down.",
    whereIStart: "Take over the full cycle on accounts the founder hands off, and write down why the early customers bought.",
    iCarry: "The first quota, with the founder still on strategic deals.",
    firstBuild: "A discovery and evaluation guide drawn from the founder's wins and losses.",
  },
  {
    id: "early-repeatability",
    title: "Early repeatability",
    phase: "repeat",
    youHave: "A first segment that closes, one or two sellers and deal reviews that vary by person.",
    whereIStart: "Run the same playbook as the team, agree one qualification standard and coach to it in deal reviews.",
    iCarry: "A full quota alongside the team.",
    firstBuild: "A shared playbook, a weekly pipeline review and the first ramp plan.",
  },
  {
    id: "scaling-demand",
    title: "Scaling established demand",
    phase: "scale",
    youHave: "Proven or inbound demand, a growing team and pressure to add headcount.",
    whereIStart: "Segment the demand, set territory and account coverage, and hire against the bottleneck the pipeline shows.",
    iCarry: "Strategic accounts, while the team carries the core segment.",
    firstBuild: "Territory and account plans, a forecast rhythm and onboarding against the written playbook.",
  },
] as const;
