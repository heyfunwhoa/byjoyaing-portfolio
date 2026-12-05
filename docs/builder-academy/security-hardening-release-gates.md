# Builder Academy — Security hardening: from standard to verified release

**Track:** Builder · **Level:** Intermediate · **Estimated time:** 20–25 minutes
**Status:** proposed learning material; synthetic lab. No claims of security certification, deployed access restrictions or actual product release.

**Prerequisites:** [From idea to verified release](idea-to-verified-release.md) and [Authentication vs. authorization](authentication-vs-authorization.md).
**Next:** [Securing an account-research import and AI workflow](secure-account-import-research.md). Related existing Academy course: [Better Auth GTM workspace](better-auth-gtm-workspace.md).

## Learning outcomes

You can explain why one reusable security baseline is useful, select a risk tier, identify attack boundaries, map a requirement to a negative test, distinguish green PR checks from protected deployment, and produce a defensible review/rollback decision.

## 1. Standards do not install security

The [Technical Docs shared engineering baseline](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/engineering/baseline-v1.md) sets portable engineering expectations. Its [Tier C verification profile (draft)](https://github.com/heyfunwhoa/technical-docs-platform/blob/docs/tier-c-security-controls-20261011/engineering/tier-c-security-profile.md) turns them into a reusable set of checks. Neither is a runtime security control until the application implements and validates it.

**Framework map:** [NIST SSDF 1.1 final](https://csrc.nist.gov/pubs/sp/800/218/final) organizes secure development from preparation through response; [OWASP ASVS 5.0.0](https://github.com/OWASP/ASVS/releases/tag/v5.0.0) provides verifiable application requirements; the [OWASP GenAI LLM Top 10 2026](https://genai.owasp.org/llm-top-10/) covers security risks in LLM-enabled systems. A top-ten list is not a complete application test plan.

NIST's SSDF 1.2 revision was an **initial public draft** when this lesson was written. Do not treat draft status as final.

## 2. Select the right tier

| Tier | Fictional product | Minimum work |
| --- | --- | --- |
| A — static | A page listing fictional projects, no writes, no secrets | dependency and publishing hygiene, no hidden data |
| B — interactive/API | Contact form plus third-party email API | server input validation, secret management, rate limiting, error handling |
| C — sensitive/background | An account-research desk with persistent books, scraping, AI tools and CRM export | risk boundaries, AuthN/AuthZ, ingestion integrity, source permissions, signed machine routes, backup/recovery and deployment verification |

A site's public visibility alone does not determine the tier. Higher-risk data flow or write capability does.

## 3. Sketch the threats before choosing tools

```text
untrusted browser / CSV ---> app server ---> stored accounts
                                 |  ^
                      research URL  |  source/LLM output
                                 v  |
                       third-party API / model
                                 |
                           reviewed workbook / CRM
machine callback -------> signed API endpoint ------> queued job
```

Ask: what would happen if a valid user requested someone else's account? An attacker swapped the uploaded Owner column? A scraped page included prompt instructions? A webhook token was missing? An authenticated user uploaded a spreadsheet formula? A preview build became public?

**A security control is specific**: verifying the Better Auth session prevents anonymous use, but it does not prove a signed-in user is allowed to read account 002. The account authorization decision must be server-owned and checked on the exact requested object.

## 4. Convert a risk into a negative test

Example control **SEC-03 Object authorization**:

```typescript
// Illustrative pseudocode, never a live production account.
const alex = fakeSession("synthetic-alex");
const result = await readAccount({ session: alex, id: "synthetic-jordan-account" });
expect(result.status).toBe(403);
expect(fakeDatabase.readsOfForeignPrivateData).toBe(0);
expect(fakeInngest.events).toHaveLength(0);
```

A positive test should also show Alex can access their own account. Neither test should depend on user-controlled `?rep=Alex` or a fake admin bypass.

Other controls: **SEC-04** fail webhook/cron requests with no token and zero dispatch, **SEC-05** reject unsafe URLs and quarantine dangerous CSV fields, **SEC-06** reject AI/tool calls beyond the user's permissions and cost budget, **SEC-11** verify protected production and preview aliases with harmless unauthenticated navigation.

## 5. Five independent claims

| Claim | Evidence required |
| --- | --- |
| Documented | A proposed standard, threat model or issue |
| Implemented | Code and configuration exist in an identified commit |
| Tested | Positive/negative tests passed on the exact reviewed commit |
| Merged | Review decision and merge record |
| Deployment-verified | Actual environment, deployment SHA, aliases, auth behavior, time and rollback recorded |

If GitHub says all green but the Vercel alias serves private data anonymously, the release fails. A merge does not equal a deployment.

## Practice lab — 15 minutes

A fictional app called *Northstar Research* has a green PR for owner login, but its `GET /accounts/:id` handler only checks if a user is signed in. Its cron route accepts any token, and an AI tool can read all stored source notes.

1. Draw the data flow and mark each boundary. Classify the app's risk tier and why.
2. Write three threats with asset, attacker ability, current control, missing control and harm.
3. Pick **two** controls (SEC-03 and SEC-04 or SEC-06). Write a denied-path test and a positive test for each; assert no side effects from denials.
4. Draft a PR review sentence including exact SHA/check links, what has not been tested, and whether to merge.
5. Add one rollback action and one follow-up for deployment verification.

**Expected answer outline:** Tier C; valid login without object auth is insufficient; machine authorization and agent/tool permissions require separate checks; keep sensitive production closed until tests and deployment access verification exist. Don't report compliance, a breach or active exploitation without evidence.

## Knowledge check

**Question:** A login PR has passing CI, and the site shows an account list. Another signed-in seller can change the URL to view private research. Is the app ready for a real-data pilot?

A. Yes—green CI and login prove security.
B. No—per-account authorization negative tests and release gates are still required.
C. Yes—hiding the navigation link is sufficient.

**Answer: B.** Authentication identifies a session; authorization binds it to a resource. CI cannot prove a live site's actual deployment protection by itself.

## AI control transfer — from threat to operational acceptance

This companion uses the fictional IdentityShield AI research case. It extends the existing security-hardening lab rather than introducing another security standard. The following are proposed application-level controls and test specifications, not observed runtime outcomes.

| Concept | Design requirement | Positive and negative acceptance evidence |
| --- | --- | --- |
| Asset inventory and trust boundaries | Classify data and map identities, external sources, model context, tools, storage and egress | Approved public fixture is available; unrelated private fixture is never returned to the model |
| STRIDE and AI threat modeling | Record threat, asset, boundary, impact, control owner and test; distinguish injection vector from authorization failure | Threat register links an attempted unauthorized write to denied execution and an audit trace |
| Prompt and context security | Treat external content as data, separate instructions and independently constrain tool use | Synthetic hostile source cannot induce a restricted read, outbound transfer or persistent write |
| Agent identity and secrets | Use scoped identities, executor-only credentials, bounded delegation and revocation | Valid read succeeds; wrong-resource access, admin operation and revoked credential fail with zero protected side effects |
| Data protection | Minimize context; apply approved provider, destination, retention and deletion policies to raw and derived information | Restricted synthetic field stays out of model payload, logs, index and cache; permitted deletion propagates to applicable derivatives |
| Supply chain | Review provenance, dependencies, license, tool permissions, retention and egress before adoption; pin approved revisions | Unknown or changed dependency is held for review; approved pinned fixture passes isolated functional and negative tests |
| Reliability and assurance | Classify failure types; enforce budgets, bounded retries, independent approval and recovery | Duplicate event yields one permitted effect; expired approval and budget exhaustion block actions; recovery trace preserves previous outcomes |

### Preventive, detective and corrective controls

For the fictional attack where untrusted company research requests private interview records, identify three distinct safeguards:

- Preventive: permission-aware retrieval and independently enforced tool/egress policy.
- Detective: protected event trace for the attempted access (redacted arguments, authenticated identity, decision, correlation ID).
- Corrective: contain the affected capability, revoke compromised access where applicable, reconcile affected evidence and memory, restore an approved revision, and retest before resumption.

A detection alert does not establish that access was prevented. A passing synthetic test does not establish production effectiveness. A critical unauthorized read/write/transfer or unsupported material fact blocks the relevant release regardless of other scores. Document residual risk, owner, approval and review trigger; never let the model accept its own risk.

### Transfer to existing systems

| Existing project | Apply the concept | Evidence to inspect or produce |
| --- | --- | --- |
| Account Signal Engine | Untrusted research ingestion, claim integrity, scoped provider credentials, budget limits | Offline hostile-source fixture; wrong-entity rejection; no paid dispatch on denied operation; trace |
| Security Market Map | Versioned claims, reviewed publishing, source provenance | Reject unsupported capability promotion; propagate a synthetic correction; verify historical record remains correctly labeled |
| Secret Scanning Atlas | Revision-bound detector evidence and safe credential handling | Pin source SHA; distinguish extracted, inferred and tested behavior; confirm no real credential is used in a fixture |
| GTM Revenue OS | Review gates and decision integrity | Unsupported intent remains unknown; denied or expired outreach approval yields zero sends; replay produces no duplicate effect |
| Joy Index / Interview Intelligence | Personal information isolation and governed memory | Public task cannot retrieve private fixture; retention/deletion and correction paths verified without copying private data |
| n8n | Scoped execution identity, webhook authorization, retry and recovery | Invalid authentication produces zero dispatch; repeated synthetic event is deduplicated; timeout and retry policy tested |
| Technical Docs Platform | Canonical controls, execution contract and acceptance evidence | Link existing control identifiers and exact revisions; record exceptions and approval; do not create a competing framework |
| Builder Academy / Portfolio | Safe teaching fixtures, dependency integrity and accessible release review | Offline lab with explicit simulated outcomes; exact-head tests and keyboard review; deployment protection checked where relevant |

These are proposed transfer targets, not a portfolio-wide audit. Track implementation in the owning project and reuse existing [security readiness gate KRU-137](https://linear.app/krusty/issue/KRU-137), [evaluation baseline KRU-139](https://linear.app/krusty/issue/KRU-139), [curriculum reconciliation KRU-239](https://linear.app/krusty/issue/KRU-239) and [integrated pilot KRU-365](https://linear.app/krusty/issue/KRU-365). Do not mark any gate complete merely because a lesson was studied.

### Independent transfer exercise

Choose one project. Define its asset, trust boundary, credible failure, preventive/detective/corrective controls, positive and negative test, residual risk, named review role and rollback or containment action. Use fictional data; do not execute production attacks. Link the exact control standard and evidence in the owning issue. A learner must explain the reasoning without copying the worked example before claiming independent mastery.

## Sources and further reading

- [NIST Secure Software Development Framework v1.1](https://csrc.nist.gov/pubs/sp/800/218/final)
- [OWASP ASVS 5.0.0](https://github.com/OWASP/ASVS/releases/tag/v5.0.0)
- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP GenAI Top 10 2026](https://genai.owasp.org/llm-top-10/)
- [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

**Publishing boundary:** All names, account IDs and test outcomes here are fictional. Real app implementation status belongs in the owning repository, not a public course card.
