# Two proofs: revocation and recovery

**Builder Academy · Identity Security · Draft written companion, not registered**

> **Status:** draft for owner review. This is not a registered catalog lesson and has no route. It does not change the 39-lesson catalog, any learning path or the live Academy. Publishing it as a lesson experience needs a separate approval.
>
> - **Format:** short lesson plus written evidence-classification exercise and self-review. Estimated time: 15 minutes, an author estimate, not measured learner timing.
> - **Prerequisites:** [Why secrets, non-human identities, and IAM belong together](secrets-non-human-identity.md). Pairs with the Remediate stage of the existing Credential-to-Identity Risk Explorer ([source](../../app/builder-academy/credential-risk/page.tsx), live at `/builder-academy/credential-risk`).
> - **Output of:** editorial record `EDIT-CREDENTIAL-001`, kept privately in GTM Revenue OS with the claim ledger and review gates. This lesson is one educational output of that record, not a second research record. It uses only claims C3, C4 and C9 from the record, plus the record's editorial interpretation C5, labelled as such.
> - **Related outputs of the same record:** the draft Field Note "Finding a secret is not the same as containing it" ([PR #494](https://github.com/heyfunwhoa/byjoyaing-portfolio/pull/494)) and a private seller adaptation. Each has its own review gate.

## Learning objectives

After this lesson you can:

1. Explain, in plain language, why revoking an exposed credential and recovering the systems that used it are two different results.
2. Classify a piece of incident evidence as proof of revocation, proof of recovery, or neither.
3. Explain, without notes, why a case cannot be closed when either proof is missing.
4. Turn those two proofs into a neutral discovery question for a security buyer, including the answer "there may be no project here".

## Plain-language explanation

A **credential** (a password, API key or token) lets a piece of software prove who it is to another service. The service that accepts it is the **issuer**. The programs that use it are its **consumers**, often several of them.

When a credential leaks, three different things can happen, and teams often blur them:

- **Revocation:** the issuer stops accepting the old credential. After this, the leaked copy is useless.
- **Rotation:** a new credential is issued and handed to the consumers.
- **Recovery:** every consumer is working again on the new credential, including jobs that run rarely.

Rotation without revocation leaves the leaked credential working. Revocation without recovery breaks the systems that depended on it. Neither, on its own, closes the case.

**Editorial interpretation (record claim C5, owner-approved as interpretation):** this lesson frames containment as two separate proofs. *Proof of revocation* is evidence from the issuer that the old credential no longer authenticates. *Proof of recovery* is evidence that each consumer is healthy on the replacement. This framing is the author's reading of the sources below, the same reading the Stack Atlas guide uses. It is a teaching model, not a quotation from a standard.

## What the sources say

These three points are **verified source principles**, checked against the primary sources on 2026-12-13 (record claims C3, C4 and C9).

- **Rotation and revocation are separate steps (C3).** The OWASP Secrets Management Cheat Sheet lists them as separate stages of a secret's lifecycle. For an exposed secret, it puts revocation first, then issuing a new secret, then removing the exposed copy.
- **An expiry in a secrets manager is not revocation by itself (C4).** The same cheat sheet notes that a time limit set in a secrets manager expires the manager's lease. The credential itself stops working only if the target service enforces that limit, or the manager revokes it.
- **Some workloads can avoid long-lived credentials (C9).** The SPIFFE project describes short-lived identity documents that workloads can use instead of a password or API key, where the platforms involved accept them. Fewer long-lived keys means fewer things to revoke, but it does not remove the need to show recovery.

The sources are linked at the end. This lesson paraphrases them and does not reproduce their text.

## Fictional scenario

**Label: fictional case facts.** No real company, credential format or product. Never practise with a live credential.

At 09:10 on a Tuesday, a secrets scanner flags an API key for a fictional internal reporting service in a public CI log. The key is used by three consumers:

- the **nightly export job**, which runs at 02:00;
- the **dashboard service**, which calls the reporting service whenever someone opens a dashboard;
- the **month-end billing job**, which runs once a month and last ran 12 days ago.

The platform team stores a copy of the key in a secrets manager with a 24-hour lease. The reporting service is the issuer. Its owner is a different team from the one that runs the consumers.

## Exercise: classify the evidence

Write your answers before opening the key. For each item, choose one:

- **R:** proof of revocation
- **V:** proof of recovery, for the named consumer
- **N:** not proof of either, even if it is useful
- **U:** not enough yet; name the missing evidence

| # | Evidence the team has at 10:30 |
| --- | --- |
| 1 | The secrets manager shows a new version of the key, created at 09:40. |
| 2 | The reporting service's admin console shows the old key's status as "revoked" from 09:55. |
| 3 | The reporting service's audit log shows a request using the old key at 10:05 was rejected as unauthenticated. |
| 4 | The secrets manager's 24-hour lease on the old key will expire tomorrow morning. |
| 5 | The scanner alert was closed at 09:45. |
| 6 | The commit that exposed the key was removed from the repository's history. |
| 7 | The dashboard service's health check has been green since 10:20. |
| 8 | The nightly export ran at 02:00 the next morning with the new key, and its output file passed its usual validation. |
| 9 | The month-end billing job has not run since the rotation. |

Then write a three-line status note: what is proven, what is not, and who owns the next step.

### Answer key and explanations

1. **N.** A new version in the vault is rotation of the stored copy. It says nothing about whether the issuer still accepts the old key (C3).
2. **R.** Issuer-side status is the clearest proof of revocation, as long as it comes from the issuer itself.
3. **R,** supporting item 2. An observed rejection of the old key after revocation shows the issuer enforcing it. One rejected request is corroboration; the issuer's status is the primary record.
4. **N.** A lease expiry in a secrets manager does not invalidate the credential unless the issuer enforces it or the manager revokes it (C4). It is also in the future.
5. **N.** Closing an alert records a decision about the alert. It is not evidence about the credential.
6. **N.** Removing the exposed copy is the last containment step in the source's order (C3). It matters, but anyone who copied the key already has it.
7. **U.** A green health check may not exercise the call that needs the key. Ask for a check that actually authenticates to the reporting service, such as a dashboard that loads report data.
8. **V,** for the nightly export only. It shows that consumer working on the replacement with a checked result.
9. **U.** Recovery for this consumer is unproven until it runs, or until a safe test run shows it can authenticate with the new key. It is the most common place a case is closed too early.

**Model status note:** "Revocation proven by the issuer at 09:55 (items 2 and 3). Recovery proven for the nightly export only. Dashboard and month-end billing not yet shown; their owners must confirm with an authenticated check or a test run before the case closes."

These are self-review answers. This written exercise does not save or grade a submission, and a correct answer here is not proof that you can run a real incident.

## Unaided explanation check

Close this page. In four sentences or fewer, explain to a colleague why "we rotated the key" is not enough to close this case, and what two things you would need to see. Then compare with the rubric.

### Assessment rubric

| Criterion | Meets | Not yet |
| --- | --- | --- |
| Separates the two proofs | Names both revocation (issuer no longer accepts the old credential) and recovery (consumers working on the new one) | Treats rotation, revocation and recovery as one step |
| Uses evidence, not activity | Says what evidence shows each proof, such as issuer status or an authenticated consumer check | Cites actions taken, such as "we rotated" or "the alert is closed" |
| Covers every consumer | Mentions rarely run or scheduled consumers | Assumes one working consumer means all are recovered |
| States uncertainty | Says what is still unknown and who owns it | Declares the case closed without naming gaps |

An answer that meets all four is ready for the transfer task. If you miss one, reread the matching part of the explanation, then try again with a new colleague in mind.

## Misconceptions

- **"The vault has a new version, so we're contained."** Rotation of a stored copy is not revocation (C3).
- **"The lease expires tomorrow, so it will stop working anyway."** Only if the issuer enforces it or the manager revokes it (C4).
- **"Health checks are green."** Only if the check exercises the credential.
- **"Short-lived identity means none of this applies."** Short-lived identity documents reduce what can leak (C9). You still need to show that workloads recovered after any change.

## Transfer: security buyer discovery and commercial conversations

The same two proofs make a useful, neutral discovery question. They help a seller, partner or advisor understand a buyer's real process without assuming there is a problem to sell into.

**Discovery question:** "When a credential turns up somewhere it shouldn't, how does your team show that the old one stopped working, and that everything using it is running on the replacement?"

Listen for:

- **Who produces each proof.** Is it the issuer's owner, the consumers' owners, or nobody in particular?
- **Where the evidence lives.** Is it in a case record, or only in someone's memory?
- **Rarely run consumers.** How are scheduled jobs confirmed?

**Editorial interpretation (record claim C8, owner-approved as interpretation):** a gap you find can be one of ownership (nobody is responsible for one proof), capability (the team cannot produce the evidence), or none at all. If a team already produces both proofs with named owners, there may be no project. Say so, offer the free guide, and stop.

Ground rules for commercial use:

- Reading or completing this lesson is not buying intent.
- Name no vendor and claim no product capability. This lesson makes no vendor claims.
- Make no compliance claims. Framework wording about credentials was not verified for this record.
- Use fictional or permitted examples only. Never ask a buyer to share a real credential.

**Transfer task:** a fictional buyer says, "Our scanner checks whether a key is live, so we know when we're safe." In two sentences, explain what that check does and does not show, using the two proofs, and ask one follow-up question.

*Model answer:* a liveness check shows whether a key works right now. It does not show that the issuer revoked it on purpose, or that every workload recovered on a replacement. Follow-up: "After a key is replaced, how do you confirm the jobs that run monthly are working?"

## Go deeper

- [Exposed machine credentials: a buyer decision guide](https://stack.kristenaing.com/use-cases/secrets-detection/decide) on Stack Atlas walks through the same question, with a worksheet that stays in your browser.
- The [Credential-to-Identity Risk Explorer](../../app/builder-academy/credential-risk/page.tsx) (live at `/builder-academy/credential-risk`) covers the stages before this one: detect, identify, verify, assess and investigate.
- [Why pre-commit alone cannot stop every secret](pre-commit-secrets-defense-in-depth.md) covers prevention and the wider response checklist.

## Sources, revision and corrections

**Source record** (link and paraphrase only; nothing reproduced):

| Source | Publisher | Supports | Checked against | Verified | Confidence |
| --- | --- | --- | --- | --- | --- |
| [Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | OWASP | C3 and C4 | Source file in `OWASP/CheatSheetSeries` at commit `4d7a5dbd3868a5b3155194461b2a421e5ce69d1f`, sections 2.7 and 9.2 | 2026-12-13 | High for the paraphrased points |
| [SPIFFE overview](https://spiffe.io/docs/latest/spiffe-about/overview/) | SPIFFE project (CNCF) | C9 | Source file in `spiffe/spiffe.io` at commit `67f14a87c1047d67f513e2c322ba304ca0bb4684` | 2026-12-13 | High for the paraphrased point |
| [Exposed machine credentials guide](https://stack.kristenaing.com/use-cases/secrets-detection/decide) | Stack Atlas (the author's project) | Further reading; source of the two-proof framing (C5) | `security-market-map` main at `d03326038a21d1ba2764ebe8d96b6ea49b8ce20b` | 2026-12-12 (page returned 200) | Interpretation, not a source of fact |

The published OWASP and SPIFFE pages could not be opened from the authoring environment, so the GitHub source files at the commits above were read instead.

**Labels used:** verified source principle (C3, C4, C9); editorial interpretation (C5, C8); fictional case fact (scenario, exercise and transfer task).

**Limitations:** the scenario is fictional; no vendor or product was evaluated; this is not incident-response guidance for a real system and not a compliance determination.

**Revision metadata**

| Field | Value |
| --- | --- |
| Lesson revision | 1 (draft) |
| Derived from | `EDIT-CREDENTIAL-001`, claims C3, C4, C9 and interpretations C5, C8, as of 2026-12-13 |
| Author | Prepared by an agent session on 2026-12-13 for Kristen |
| Reviewer | Kristen. C5 and C8 approved as labeled editorial interpretation on 2026-12-13; lesson content review pending |
| Lesson gate | Not started: owner content review, accessibility review, one learner test |
| Review due | 2027-06-11, or sooner when a trigger below occurs |

**Correction handling**

- **Triggers:** a new version of the OWASP cheat sheet or SPIFFE overview, a change to the Stack Atlas guide, a reader-reported error, or a correction to any claim in `EDIT-CREDENTIAL-001`.
- **On a trigger:** put the lesson on hold along with the record's other outputs, re-check the affected claims against the new source revision, and record the result in the editorial record first.
- **Then:** update this file as a new revision with a dated note here. Earlier revisions stay in git history. Never quietly edit a published lesson.
- **Owner:** Kristen.
