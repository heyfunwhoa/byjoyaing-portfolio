/**
 * The evidence pipeline as it is implemented in lib/account-signal, for the selectable map
 * on the Account Intelligence side quest (KRU-402). Every step names the file and function
 * that do the work; lib/account-signal/map.test.ts checks they exist, so the map cannot
 * describe connections the code does not have.
 */
export type PipelineOutcome = "stored" | "duplicate" | "conflict" | "rejected";

export type PipelineStep = {
  id: string;
  label: string;
  does: string;
  /** What happens next, in order. A branch names the outcome it ends in. */
  next: readonly { to: string; when: string }[];
  file: string;
  fn: string;
};

export const pipelineSteps: readonly PipelineStep[] = [
  {
    id: "snapshot",
    label: "Public snapshot",
    does: "A saved copy of one public page: its address, capture date, a note on where it came from, and the page itself.",
    next: [{ to: "source-check", when: "Always" }],
    file: "lib/account-signal/types.ts",
    fn: "PublicSnapshot",
  },
  {
    id: "source-check",
    label: "Source check",
    does: "Accepts only an https address on the allowed domain, with no embedded credentials. The capture date must be a real timestamp and the provenance note cannot be empty.",
    next: [
      { to: "safety-check", when: "All checks pass" },
      { to: "rejected", when: "Any check fails" },
    ],
    file: "lib/account-signal/source.ts",
    fn: "canonicalSourceUrl",
  },
  {
    id: "safety-check",
    label: "Safety check",
    does: "Rejects a page that is empty, over 50,000 characters, contains a null byte or has an unclosed script tag.",
    next: [
      { to: "hash", when: "The page is safe to read" },
      { to: "rejected", when: "The page fails a check" },
    ],
    file: "lib/account-signal/source.ts",
    fn: "rejectUnsafeSnapshot",
  },
  {
    id: "hash",
    label: "Content hash",
    does: "Takes a SHA-256 fingerprint of the page, so any later change to the text is detectable.",
    next: [{ to: "compare", when: "Always" }],
    file: "lib/account-signal/hash.ts",
    fn: "contentHash",
  },
  {
    id: "compare",
    label: "Compare with saved copy",
    does: "Looks up the same address in the store. Same fingerprint means nothing changed. A different fingerprint means the page changed since it was saved, so the earlier copy is kept and the change is flagged for review.",
    next: [
      { to: "brief", when: "First time this address is seen" },
      { to: "duplicate", when: "Same fingerprint as the saved copy" },
      { to: "conflict", when: "Different fingerprint from the saved copy" },
    ],
    file: "lib/account-signal/pipeline.ts",
    fn: "ingestPublicSnapshot",
  },
  {
    id: "brief",
    label: "Research brief",
    does: "Separates verified facts, each with an exact quote from the page, from hypotheses, which state their basis. It also lists what the page does not say, such as pricing or customers.",
    next: [{ to: "store", when: "Always" }],
    file: "lib/account-signal/brief.ts",
    fn: "buildBrief",
  },
  {
    id: "store",
    label: "Store",
    does: "Saves the address, capture date, fingerprint, provenance note, page text and brief together, so a reader can check the source later.",
    next: [{ to: "stored", when: "Saved" }],
    file: "lib/account-signal/store.ts",
    fn: "MemoryResearchStore",
  },
];

export const pipelineOutcomes: Record<PipelineOutcome, string> = {
  stored: "Stored: a new source and its brief are saved.",
  duplicate: "Duplicate: nothing changed, the saved copy is returned.",
  conflict: "Conflict: the page changed; the earlier copy is kept for review.",
  rejected: "Rejected: the reason is returned and nothing is saved.",
};
