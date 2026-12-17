# Draft Field Note: Finding a secret is not the same as containing it

> **Status: draft for review. Not published.** This file is not a route. Nothing here appears on kristenaing.com until Kristen approves it and a separate change adds the page.
>
> - **Label:** Illustrative model. The scenario is fictional. Never practice this with a live credential.
> - **Editorial record:** `EDIT-CREDENTIAL-001`, kept privately in GTM Revenue OS with the brief, claim ledger, review gates, correction drill and feedback log. This file keeps only the public-safe source list the portfolio's source rule requires.
> - **Owner and reviewer:** Kristen. Review is pending.
> - **Review due:** 2027-06-11, or sooner if a source below publishes a new version.
> - **Revision:** 3 (draft), 2026-12-13. A detection alert is now described as a possible exposure, not a confirmed one, using Kristen's wording. Revision 2, the same day, followed the technical review: detection versus authorized validity checks, three separate roles, failure modes labelled as illustrative, platform-dependent behavior, the limits of the two proofs, and what the Stack Atlas worksheet and page each collect. Earlier revisions are in git history.

**Standfirst:** A scanner finding starts the work. Here is how I'd tell when an exposed credential is actually handled, using a fictional CI/CD example.

---

Picture a deployment credential showing up in a CI/CD job log. The scanner flags it, the development team sees the alert, and someone deletes the log line. It's tempting to call that done. A detection alert indicates a possible credential exposure. It does not, on its own, establish whether the match is a genuine credential or whether it remains valid. Some scanners can also check, where they're authorized to, whether a found credential is still valid. Even then, that result describes the credential at the moment of the check. It doesn't tell you who can turn it off, or what breaks when they do.

Three different responsibilities are easy to blur here:

- **Issuer authority:** who can invalidate or replace the credential.
- **Enforcement:** the service that checks the credential on each request. Sometimes that's the issuer itself, sometimes a separate service that relies on it.
- **Workload ownership:** who runs the systems that use the credential.

In my fictional example, the development team sees the finding, the identity administrator holds issuer authority, and the platform team owns the workload that depends on it. Other organizations split these differently, and one team can hold all three. What I'd want is each one named before an incident, not worked out in the middle of one.

## Two proofs, not one

The distinction I keep coming back to is that revocation and recovery are two separate proofs.

- **Revocation** means the old credential can no longer authenticate. The evidence lives at the issuer.
- **Recovery** means every workload that used the credential now runs normally on a replacement. That includes the scheduled job that won't run until tonight.

What counts as evidence depends on the credential type and the platform. Some credentials can be revoked one at a time; others are invalidated by disabling the identity behind them or by letting them expire, and some platforms invalidate the old value as part of rotation. I'd check what the issuer and the enforcing service actually do rather than assume.

The two proofs are necessary, but they don't close an incident by themselves. Closing it also means reviewing whether the credential was used while it was exposed, removing the exposed copies, and whatever else your own incident process requires.

The [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) lists rotation and revocation as separate stages of a secret's lifecycle. For an exposed key, it puts revocation first, then a new secret, then removing the exposed copy. It also notes that a time limit set in a secrets manager doesn't expire the credential itself unless the target service enforces it or the manager revokes it. A new version sitting in a vault doesn't prove the issuer stopped accepting the old one.

## Where the work stops too early

These are illustrative failure modes, not measured prevalence. I haven't counted how often each one happens; they're the places I'd look first for a response to stall:

- The leaked copy is deleted and the alert is closed while the credential still works.
- A replacement is stored, but the issuer still accepts the old value.
- The main service is updated, but a batch job in another environment still holds the old value.
- The first health check passes before the scheduled jobs have run.
- Missing logs are read as evidence that nothing happened.

That last one matters. Closing the case also means an honest look at whether the credential was used while it was exposed, and how much of that window the logs actually cover. NIST's incident response recommendations, [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final), treat incident response as part of cybersecurity risk management, with the aim of improving detection, response and recovery. A gap in log coverage is a finding to record, not a pass.

## It isn't always a tooling question

Sometimes the gap is ownership or authority to revoke, and the fix is a runbook and a named owner. Sometimes a capability is missing, such as monitoring the places credentials actually leak beyond repositories. And sometimes the current process already produces both proofs, and the right decision is to buy nothing and set a date to check again.

There's also a design question behind the incident. Where a workload can use short-lived identity instead of a stored secret, there's less long-lived value to leak. The [SPIFFE overview](https://spiffe.io/docs/latest/spiffe-about/overview/) describes short-lived identity documents that workloads can use to authenticate in place of a password or API key on platforms that accept them. Whether that's possible depends on the platforms involved, and a short-lived credential can still be exposed while it's valid. It shortens the window rather than removing the need to respond. That's a change to how the system is built, not a step in the response.

## Try it on your own process

I built a free, vendor-neutral guide in Stack Atlas that walks through the same fictional scenario: the risk, the roles, the controls, six lifecycle stages from detection to closure, evaluation criteria and a worksheet you can download. The worksheet runs in your browser: what you type into it isn't sent or saved, and the download is built on your device. Like the rest of the site, the page itself counts visits with privacy-filtered analytics. [Open the exposed machine credentials guide](https://stack.kristenaing.com/use-cases/secrets-detection/decide).

If I were testing my own process tomorrow, I'd run a synthetic exposure with an inert identifier and check whether we could produce both proofs, and who would sign each one.

**A question for you:** which of the two proofs would be harder for your team to produce today, and what's in the way?

---

## Sources (public-safe record)

Checked against the primary source on 2026-12-13. Links and short paraphrases only; nothing is reproduced.

| Source | Publisher | What it is cited for | Checked against |
| --- | --- | --- | --- |
| [Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | OWASP | Rotation and revocation are separate lifecycle stages. Containment of an exposed key lists revocation, rotation, then deletion. A secrets-manager time limit expires only the lease unless the target service enforces it or the manager revokes the credential. | Source file in `OWASP/CheatSheetSeries` at commit `4d7a5dbd3868a5b3155194461b2a421e5ce69d1f`, sections 2.7 and 9.2 |
| [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final), April 2025 | NIST | Incident response belongs inside cybersecurity risk management and aims to improve detection, response and recovery. | Publication page abstract |
| [SPIFFE overview](https://spiffe.io/docs/latest/spiffe-about/overview/) | SPIFFE project (CNCF) | Short-lived identity documents (SVIDs) that workloads can use instead of a password or API key, where the platform accepts them. | Source file in `spiffe/spiffe.io` at commit `67f14a87c1047d67f513e2c322ba304ca0bb4684` |
| [Exposed machine credentials guide](https://stack.kristenaing.com/use-cases/secrets-detection/decide) | Stack Atlas (Kristen's project) | The guide's scope. The worksheet keeps entries in the browser and builds downloads locally, while the page sends path-only analytics like the rest of the site. | Code in `security-market-map` main at `d03326038a21d1ba2764ebe8d96b6ea49b8ce20b`, read on 2026-12-13; live page returned 200 on 2026-12-12. Not yet checked in a live browser. |

**Interpretation, not sourced fact:** the two-proof framing, the illustrative list of places a response stalls, and the three kinds of decision are my editorial reading of these sources, the same reading the Stack Atlas guide uses. Notes on how credential types and platforms differ are general cautions, not claims about any specific product.

**Left out on purpose:** compliance framework requirements. PCI DSS, SOC 2 and ISO/IEC 27001 texts are licensed and were not checked, so this note makes no claim about them.

**Limitations:** the scenario is fictional and no vendor or product was evaluated. Nothing here is a compliance determination.
