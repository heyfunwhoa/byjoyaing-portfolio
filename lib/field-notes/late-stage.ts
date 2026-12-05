/**
 * Late-stage deal methodology: security review, procurement and legal, negotiation and
 * customer handoff, run as one plan. This is how Kristen approaches these stages. It is
 * methodology, not a record of specific deals, outcomes or customer terms.
 */
export type LateStageStep = {
  id: string;
  title: string;
  startWhen: string;
  iDo: readonly string[];
  artifact: string;
  stuckSignal: string;
};

export const lateStageSteps: readonly LateStageStep[] = [
  {
    id: "close-plan",
    title: "Mutual close plan",
    startWhen: "When the evaluation criteria are agreed, not when the buyer says yes.",
    iDo: [
      "Write the dated steps from technical win to a live customer with the champion, and name an owner on each side.",
      "Ask early how their paper process works: vendor onboarding, security review, legal, purchase order and who signs.",
      "Review it with the buyer every week and move dates in the open rather than letting them slide quietly.",
    ],
    artifact: "A shared close plan with dates, owners and the signer named.",
    stuckSignal: "A step has no owner on the buyer's side, or the signer is still unknown after the technical win.",
  },
  {
    id: "security-review",
    title: "Security review",
    startWhen: "During the evaluation, in parallel with the technical work.",
    iDo: [
      "Find out who reviews vendors and what they need: questionnaire, SOC 2 report, penetration test summary, data flow, sub-processors.",
      "Send a prepared packet under NDA instead of answering from scratch, and keep answers consistent with what was already shared.",
      "Route anything I cannot answer to our security or engineering team. I do not guess on a security question.",
    ],
    artifact: "A security review packet and a log of questions, answers and who approved each answer.",
    stuckSignal: "Questions sit unanswered for more than a few days, or a reviewer appears for the first time after the technical win.",
  },
  {
    id: "procurement-legal",
    title: "Procurement and legal",
    startWhen: "As soon as the buyer confirms whose paper they want to use.",
    iDo: [
      "Agree early whether we sign their paper or ours, and get the order form, MSA and DPA to the right reviewers in one pass.",
      "Keep a redline tracker: each open point, who owns it on both sides and when it is due.",
      "Route legal language to Legal. My job is the timeline and making sure nothing waits on an unanswered email.",
    ],
    artifact: "A redline and issue tracker with an owner and status for every open point.",
    stuckSignal: "The same clause comes back twice, or no one can say who is reviewing it this week.",
  },
  {
    id: "negotiation",
    title: "Negotiation",
    startWhen: "Before the first price conversation: know the approval limits and what can be traded.",
    iDo: [
      "Anchor on the value the buyer agreed during the evaluation, in their words.",
      "Trade rather than give: term length, payment timing, scope and start date in exchange for any commercial concession.",
      "Know who must approve an exception before offering it, and never discount to work around a security or legal blocker.",
    ],
    artifact: "A give-and-get list and an approval path agreed with my manager or deal desk.",
    stuckSignal: "The ask keeps changing, or a concession is requested without anything offered in return.",
  },
  {
    id: "handoff",
    title: "Customer handoff",
    startWhen: "Before signature, so the customer meets the post-sale team while the deal is still warm.",
    iDo: [
      "Introduce customer success and the solution architect before the contract is signed.",
      "Write a handoff brief: why they bought, success criteria from the evaluation, stakeholders, open risks and anything promised.",
      "Join the kickoff, and check in at the first value milestone so expansion starts from a customer who is succeeding.",
    ],
    artifact: "A handoff brief and a joint kickoff with a first value milestone and date.",
    stuckSignal: "Customer success learns about the deal at signature, or the success criteria are not written down.",
  },
];

/** What a team lead would standardize so the process repeats without the original seller. */
export const repeatableStandards = [
  "Start the close plan at technical win, with the signer named, in every late-stage deal.",
  "Keep one security review packet and answer library, owned with the security team and updated after each review.",
  "Track redlines and security questions in the CRM or a shared tracker, with an owner and due date for each.",
  "Agree discount and exception approval limits in advance, so negotiation never waits on an ad hoc escalation.",
  "Require a handoff brief before the deal is marked closed-won.",
  "Review stuck signals in the weekly pipeline meeting, not at the end of the quarter.",
] as const;
