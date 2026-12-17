# Two proofs: revocation and recovery

**Builder Academy · Identity Security · Draft written companion, not registered**

> **Status:** draft for owner review. This is not a registered catalog lesson and has no route. It does not change the 39-lesson catalog, any learning path or the live Academy. Publishing it as a lesson experience needs a separate approval.
>
> - **Format:** a short lesson, a written evidence-classification exercise, an explanation check and a transfer task. Part 1 is for learners. The answers are in Part 2, so you can test yourself first. Estimated time: 15 minutes, an author estimate, not measured learner timing.
> - **Prerequisites:** [Why secrets, non-human identities, and IAM belong together](secrets-non-human-identity.md). Pairs with the Remediate stage of the [Credential-to-Identity Risk Explorer](https://www.kristenaing.com/builder-academy/credential-risk).
> - **Sources and review record:** see Part 3. This lesson is an output of editorial record `EDIT-CREDENTIAL-001`.

## Part 1: Learn and try

### Learning objectives

After this lesson you can:

1. Explain, in plain language, why revoking an exposed credential and recovering the systems that used it are two different results.
2. Classify a piece of incident evidence as proof of revocation, proof of recovery, or neither.
3. Explain, without notes, why a case cannot be closed when either proof is missing, and why the two proofs together still do not close it by themselves.
4. Turn those two proofs into a neutral discovery question for a security buyer, including the answer "there may be no project here".

### Plain-language explanation

A **credential** (a password, API key or token) lets a piece of software prove who it is to another service. Three roles matter when one leaks, and they are easy to blur:

- **Issuer authority:** whoever can invalidate or replace the credential.
- **Enforcement:** the service that checks the credential on each request. Sometimes this is the issuer itself, sometimes a separate service that relies on it.
- **Consumers:** the programs that use the credential, often several, each with an owner.

One team can hold all three roles, or they can be split across teams. What matters is knowing who holds each one.

A leak usually comes to light through a scanner. **A detection alert indicates a possible credential exposure. It does not, on its own, establish whether the match is a genuine credential or whether it remains valid.** Someone has to confirm both before the rest of this lesson applies.

When a credential leaks, three different things can happen, and teams often blur them too:

- **Revocation:** the credential is invalidated, so the enforcing service stops accepting the old value.
- **Rotation:** a new credential is issued and handed to the consumers.
- **Recovery:** every consumer is working again on the new credential, including jobs that run rarely.

How these work depends on the credential type and the platform. Some credentials can be revoked one at a time. Others are invalidated by disabling the identity behind them, or only stop working when they expire. Some platforms invalidate the old value as part of rotation; on others the old value keeps working until it is revoked separately. Check what your issuer and enforcing service actually do rather than assume.

Where rotation leaves the old value valid, the leaked credential keeps working. Revocation without recovery breaks the systems that depended on it.

**Editorial interpretation (record claim C5, owner-approved as interpretation):** this lesson frames containment as two separate proofs. *Proof of revocation* is evidence from the issuer or the enforcing service that the old credential no longer authenticates. *Proof of recovery* is evidence that each consumer is healthy on the replacement. This framing is the author's reading of the sources below, the same reading the Stack Atlas guide uses. It is a teaching model, not a quotation from a standard.

### What the two proofs do not cover

The two proofs are necessary, but they do not close an incident by themselves. Closing it also needs, at least:

- a review of whether the credential was used while it was exposed, and how much of that window the available logs actually cover;
- removal of the exposed copies, such as the log line or commit;
- whatever else your own incident process requires, such as notifications or follow-up actions.

This lesson practises the two proofs only. It is not a full incident-closure checklist.

### What the sources say

These three points are **verified source principles**, checked against the primary sources on 2026-12-13 (record claims C3, C4 and C9).

- **Rotation and revocation are separate steps (C3).** The OWASP Secrets Management Cheat Sheet lists them as separate stages of a secret's lifecycle. For an exposed secret, it puts revocation first, then issuing a new secret, then removing the exposed copy.
- **An expiry in a secrets manager is not revocation by itself (C4).** The same cheat sheet notes that a time limit set in a secrets manager expires the manager's lease. The credential itself stops working only if the target service enforces that limit, or the manager revokes it.
- **Some workloads can avoid long-lived credentials (C9).** The SPIFFE project describes short-lived identity documents that workloads can use instead of a password or API key, where the platforms involved accept them. Whether a workload can use them depends on those platforms. A short-lived credential can still be exposed while it is valid, so it shortens the window rather than removing the need to show revocation and recovery.

The sources are linked in Part 3. This lesson paraphrases them and does not reproduce their text.

### Fictional scenario

**Label: fictional case facts.** No real company, credential format or product. Never practise with a live credential.

**What the scanner detection establishes.** At 09:10 on Tuesday, a secrets scanner raises an alert: a string in a public CI (continuous integration) log matches the pattern of an API key for a fictional internal reporting service. On its own, that alert establishes only a possible exposure. It does not show that the string is the genuine key, or that the key still works.

**Case facts given for this exercise.** The following facts are part of the fictional scenario. You do not have to establish them. In a real incident, someone would have to confirm them first.

- The matched string is the genuine production key for the reporting service.
- The key was still valid when the alert was raised.

The key is used by three consumers:

- the **nightly export job**, which runs at 02:00 every night;
- the **dashboard service**, which calls the reporting service whenever someone opens a dashboard;
- the **month-end billing job**, which runs once a month and last ran 12 days ago.

In this scenario, the reporting service both issues the key and enforces it on every request. Its owner is a different team from the ones that run the consumers. The platform team also stores a copy of the key in a secrets manager with a 24-hour lease.

### Exercise: classify the evidence

It is now **08:00 on Wednesday, the morning after the alert.** Here is the evidence the team has. Write your answers before you open Part 2.

For each item, choose one answer:

- **Revocation:** proof of revocation
- **Recovery:** proof of recovery, for the named consumer
- **Neither:** not proof of either, even if it is useful
- **Not enough yet:** name the missing evidence

| Item | Evidence the team has at 08:00 on Wednesday |
| --- | --- |
| 1 | The secrets manager shows a new version of the key, created at 09:40 on Tuesday. |
| 2 | The reporting service's admin console shows the old key's status as "revoked" from 09:55 on Tuesday. |
| 3 | The reporting service's audit log shows that a request using the old key at 10:05 on Tuesday was rejected as unauthenticated. |
| 4 | The secrets manager's 24-hour lease on the old key ends at 09:40 this morning. |
| 5 | The scanner alert was closed at 09:45 on Tuesday. |
| 6 | The commit that exposed the key was removed from the repository's history. |
| 7 | The dashboard service's health check has been green since 10:20 on Tuesday. |
| 8 | The nightly export ran at 02:00 this morning with the new key, and its output file passed its usual validation. |
| 9 | The month-end billing job has not run since the rotation. |

Then write a three-line status note: what is proven, what is not, and who owns the next step.

### Unaided explanation check

Close this page. In four sentences or fewer, explain to a colleague why "we rotated the key" is not enough to close this case, what two things you would need to see, and what would still be left after that. Then compare your answer with the rubric in Part 2.

### Transfer: security buyer discovery and commercial conversations

The same two proofs make a useful, neutral discovery question. They help a seller, partner or advisor understand a buyer's real process without assuming there is a problem to sell into.

**Discovery question:** "When a credential turns up somewhere it shouldn't, how does your team show that the old one stopped working, and that everything using it is running on the replacement?"

Listen for:

- **Who produces each proof.** Is it whoever holds issuer authority, the consumers' owners, or nobody in particular?
- **Where the evidence lives.** Is it in a case record, or only in someone's memory?
- **Rarely run consumers.** How are scheduled jobs confirmed?
- **What else closes the case.** Is there a review of whether the credential was used while exposed?

**Editorial interpretation (record claim C8, owner-approved as interpretation):** a gap you find can be one of ownership (nobody is responsible for one proof), capability (the team cannot produce the evidence), or none at all. If a team already produces both proofs with named owners, there may be no project. Say so, offer the free guide, and stop.

Ground rules for commercial use:

- Reading or completing this lesson is not buying intent.
- Name no vendor and claim no product capability. This lesson makes no vendor claims.
- Make no compliance claims. Framework wording about credentials was not verified for this record.
- Use fictional or permitted examples only. Never ask a buyer to share a real credential.

**Transfer task:** a fictional buyer says, "Our scanner checks whether a key is live, so we know when we're safe." In two sentences, explain what that check does and does not show, using the two proofs, and ask one follow-up question. A model answer is in Part 2.

### Go deeper

- [Exposed machine credentials: a buyer decision guide](https://stack.kristenaing.com/use-cases/secrets-detection/decide) on Stack Atlas walks through the same question. Its worksheet keeps what you type in your browser and builds downloads on your device; the page itself, like the rest of the site, counts visits with privacy-filtered analytics.
- The [Credential-to-Identity Risk Explorer](https://www.kristenaing.com/builder-academy/credential-risk) covers the stages before this one: detect, identify, verify, assess and investigate. Its [source code is in this repository](../../app/builder-academy/credential-risk/page.tsx).
- [Why pre-commit alone cannot stop every secret](pre-commit-secrets-defense-in-depth.md) covers prevention and the wider response checklist.

## Part 2: Answers and self-review

Open this part only after you have written your own answers.

### Exercise answer key and explanations

1. **Neither.** A new version in the vault is rotation of the stored copy. It says nothing about whether the enforcing service still accepts the old key (C3).
2. **Revocation.** Status recorded by the issuer is the clearest proof of revocation, as long as it comes from the issuer itself.
3. **Revocation,** supporting item 2. An observed rejection of the old key after revocation shows the service enforcing it. One rejected request is corroboration; the issuer's status is the primary record.
4. **Neither.** A lease ending in a secrets manager does not invalidate the credential unless the enforcing service honours it or the manager revokes it (C4). At 08:00 it has not even ended yet.
5. **Neither.** Closing an alert records a decision about the alert. It is not evidence about the credential.
6. **Neither.** Removing the exposed copy is the last containment step in the source's order (C3). It matters for closing the incident, but it proves neither revocation nor recovery, and anyone who copied the key already has it.
7. **Not enough yet.** A green health check may not exercise the call that needs the key. Ask for a check that actually authenticates to the reporting service, such as a dashboard that loads report data.
8. **Recovery,** for the nightly export only. It ran this morning, after the rotation, and shows that consumer working on the replacement with a checked result.
9. **Not enough yet.** Recovery for this consumer is unproven until it runs, or until a safe test run shows it can authenticate with the new key. Rarely run jobs like this one are an easy place to close a case too early.

**Model status note:** "Revocation proven by the issuer at 09:55 Tuesday (items 2 and 3). Recovery proven for the nightly export only, at 02:00 Wednesday. Dashboard and month-end billing not yet shown; their owners must confirm with an authenticated check or a test run. Even then, the case stays open until the exposure-window review is done."

These are self-review answers. This written exercise does not save or grade a submission, and a correct answer here is not proof that you can run a real incident.

### Explanation check rubric

| Criterion | Meets | Not yet |
| --- | --- | --- |
| Separates the two proofs | Names both revocation (the old credential is no longer accepted) and recovery (consumers working on the new one) | Treats rotation, revocation and recovery as one step |
| Uses evidence, not activity | Says what evidence shows each proof, such as issuer status or an authenticated consumer check | Cites actions taken, such as "we rotated" or "the alert is closed" |
| Covers every consumer | Mentions rarely run or scheduled consumers | Assumes one working consumer means all are recovered |
| States what is still open | Says what is still unknown, who owns it, and that the two proofs alone do not close the incident | Declares the case closed once both proofs exist |

An answer that meets all four is ready for the transfer task. If you miss one, reread the matching part of Part 1, then try again with a new colleague in mind.

### Transfer task model answer

A liveness or validity check, where the scanner is authorized to run one, shows whether a key works at the moment it is checked. It does not show that the key was deliberately revoked, or that every workload recovered on a replacement. Follow-up: "After a key is replaced, how do you confirm the jobs that run monthly are working?"

### Common misconceptions

- **"The vault has a new version, so we're contained."** Rotation of a stored copy is not revocation (C3), unless your platform's rotation also invalidates the old value, and you have checked that it does.
- **"The lease expires tomorrow, so it will stop working anyway."** Only if the enforcing service honours it or the manager revokes it (C4).
- **"Health checks are green."** Only if the check exercises the credential.
- **"Both proofs are in, so the case is closed."** The exposure-window review and the rest of your incident process still apply.
- **"Short-lived identity means none of this applies."** Short-lived identity documents shorten what can leak and for how long (C9). You still need to show revocation where it applies, and that workloads recovered after any change.

## Part 3: Sources, revision and corrections

**Editorial record:** this lesson is an output of editorial record `EDIT-CREDENTIAL-001`, kept privately in GTM Revenue OS with the claim ledger and review gates. It is one educational output of that record, not a second research record. It uses claims C1, C3, C4 and C9 from the record, plus the record's editorial interpretations C5 and C8, labelled as such.

**Related outputs of the same record:** the draft Field Note "Finding a secret is not the same as containing it" ([PR #494](https://github.com/heyfunwhoa/byjoyaing-portfolio/pull/494)) and a private seller adaptation. Each has its own review gate.

**Source record** (link and paraphrase only; nothing reproduced):

| Source | Publisher | Supports | Checked against | Verified | Confidence |
| --- | --- | --- | --- | --- | --- |
| [Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | OWASP | C3 and C4 | Source file in `OWASP/CheatSheetSeries` at commit `4d7a5dbd3868a5b3155194461b2a421e5ce69d1f`, sections 2.7 and 9.2 | 2026-12-13 | High for the paraphrased points |
| [SPIFFE overview](https://spiffe.io/docs/latest/spiffe-about/overview/) | SPIFFE project (CNCF) | C9 | Source file in `spiffe/spiffe.io` at commit `67f14a87c1047d67f513e2c322ba304ca0bb4684` | 2026-12-13 | High for the paraphrased point |
| [Exposed machine credentials guide](https://stack.kristenaing.com/use-cases/secrets-detection/decide) | Stack Atlas (the author's project) | Further reading; source of the two-proof framing (C5); worksheet and page-analytics behaviour | Code in `security-market-map` main at `d03326038a21d1ba2764ebe8d96b6ea49b8ce20b`, read 2026-12-13 | Code read 2026-12-13; live page returned 200 on 2026-12-12; not yet checked in a live browser | Interpretation, not a source of fact |

The published OWASP and SPIFFE pages could not be opened from the authoring environment, so the GitHub source files at the commits above were read instead.

**Labels used:** verified source principle (C3, C4, C9); what a detection alert does and does not establish (C1); editorial interpretation (C5, C8); general caution about credential types and platforms, not a claim about any product; fictional case fact (scenario, exercise and transfer task).

**Limitations:** the scenario is fictional; no vendor or product was evaluated; this is not incident-response guidance for a real system, not a full incident-closure checklist, and not a compliance determination.

**Revision metadata**

| Field | Value |
| --- | --- |
| Lesson revision | 4 (draft) |
| Derived from | `EDIT-CREDENTIAL-001`, claims C1, C3, C4, C9 and interpretations C5, C8, as of 2026-12-13 |
| Author | Prepared by an agent session on 2026-12-13 for Kristen |
| Reviewer | Kristen. C5 and C8 approved as labeled editorial interpretation on 2026-12-13. Revision 3 approved on 2026-12-17; revision 4 awaits her re-review |
| Lesson gate | In review at revision 4. Accessibility review of revision 3 run on 2026-12-17; its fixes are in revision 4. One learner test not run |
| Review due | 2027-06-11, or sooner when a trigger below occurs |

**Revision notes**

- **Revision 4, 2026-12-17 (draft):** accessibility fixes from the review of revision 3. The Risk Explorer links now open the live explorer, and its source code link is named. Parts are level-2 headings under the title, with their sections at level 3. The exercise table's first column is headed "Item". Answer choices are spelled out (Revocation, Recovery, Neither, Not enough yet) instead of single letters. "CI" is expanded on first use. The record and related-output details moved from the status block to Part 3. Content, exercise items, answers and rubric are otherwise unchanged.
- **Revision 3, 2026-12-13 (draft):** described a detection alert as a possible exposure, using Kristen's wording for record claim C1. In the scenario, separated what the scanner detection establishes from the fictional case facts given for the exercise (the match is the genuine key and was still valid). The exercise, answers and rubric are unchanged.
- **Revision 2, 2026-12-13 (draft):** after technical review. Fixed the exercise timeline: the evidence is now dated 08:00 on Wednesday, so the 02:00 nightly export can count as evidence. Separated issuer authority, enforcement and consumers. Qualified rotation, revocation and short-lived identity by credential type and platform. Added what the two proofs do not cover. Moved the answers, rubric, model answer and misconceptions into Part 2 for self-testing. Corrected how the Stack Atlas worksheet and page analytics are described.
- **Revision 1, 2026-12-13 (draft):** first draft. In git history.

**Correction handling**

- **Triggers:** a new version of the OWASP cheat sheet or SPIFFE overview, a change to the Stack Atlas guide, a reader-reported error, or a correction to any claim in `EDIT-CREDENTIAL-001`.
- **On a trigger:** put the lesson on hold along with the record's other outputs, re-check the affected claims against the new source revision, and record the result in the editorial record first. This lesson is a listed dependent in the record's correction drill.
- **Then:** update this file as a new revision with a dated note here. Earlier revisions stay in git history. Never quietly edit a published lesson.
- **Owner:** Kristen.
