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
