# Professional evidence audit, December 2026

**Date:** 2026-12-01
**Baseline:** `main` at `86fae80` (Merge PR #406, `content/remove-limacharlie-examples`)
**Status:** findings and proposed plan only. No production-facing content, route, component or style was changed.
**Target roles:** Strategic Enterprise Account Executive, Founding AE / GTM Lead, Head of Sales.

This audit builds on the earlier records in this folder. It does not replace them. In particular it reuses:

- the labels in [README.md](README.md) (Verified, Judgment, Hypothesis, Needs approval),
- the reader journeys in [content-positioning-audit.md](content-positioning-audit.md),
- the open IDs in [backlog.md](backlog.md) (AUD-xx),
- the audience rule in [brand guidelines §2](../brand/brand-guidelines.md#2-audience-and-tasks): Founding AE and Head of Sales are audience roles, not titles already held.

New work items here use the prefix **PEA** (professional evidence audit) so they do not collide with AUD IDs.

## How this audit was done

- Read the source of each public page in `app/`, the career record in `lib/portfolio.ts` (`roles`, `bio`, `avatar`, `projects`), the sales layer in `lib/sales.ts`, story content in `content/work/stories/*.json`, home and About content in `content/home/page.json` and `content/about/page.json`, Field Notes content in `content/field-notes/` and `lib/field-notes/`, classification in `lib/portfolio-kind.ts`, navigation in `lib/site-nav.ts` and the footer in `app/layout.tsx`.
- Searched the repository for leadership, metric and outcome language (ramp, quota, largest, co-led, manager, Head of Sales, %, $).

**Limits.** The live site at kristenaing.com was not fetched and no browser session was run, so rendered layout, scroll depth and mobile discoverability are judgments from source. No employer, customer or private repository was consulted. "Verified" below means "present in the repository career record", which is owner-supplied. It does not mean independently attested by an employer.

## Classification key

| Class | Meaning in this audit |
| --- | --- |
| **Verified professional experience** | Stated in the owner-supplied career record (`lib/portfolio.ts` `roles`) and repeated consistently elsewhere. |
| **Professional methodology** | How Kristen says she works or would work. First person, forward-looking or general. Not a claim about a specific past result. |
| **Illustrative example** | Labeled fictional, synthetic or illustrative scenario. Must never read as a real deal. |
| **Independent personal project** | Built or designed on her own time. Classified `side-quest` in `lib/portfolio-kind.ts`. |
| **Requires my confirmation** | Claim, wording or ownership that is stronger than, different from, or missing from the career record, or that may touch employer-sensitive material. |

---

## 1. Inventory by page

### Homepage (`app/page.tsx`, `content/home/page.json`)

| Item | Classification | Note |
| --- | --- | --- |
| Hero: "Revenue & GTM Leader. Curious Builder." plus body naming enterprise cybersecurity sales, GTM playbooks and seller coaching | Verified professional experience (identity) + methodology (stated ambition to build a sales org) | Matches brand guide. Ambition is framed as what she wants next, which is correct. |
| Credibility cards: Truffle Security, Rapid7, Forcepoint with role titles and first career point | Verified professional experience | Titles match `roles`. |
| Truffle card detail: "Created discovery templates and co-wrote setup guides with solution architects." | **Requires my confirmation** | Career record says Truffle sales team *adopted* her discovery, ICP, competitive and POC *resources* and she co-wrote setup guides. "Discovery templates" is the Forcepoint wording ("Co-created discovery templates"). Pick one accurate verb and noun per company. |
| Rapid7 card: "Wrote threat-intelligence playbooks the portfolio team used." | Verified professional experience | Consistent everywhere. |
| Forcepoint card: "Closed strategic web-security opportunities and supported broader field execution." | Verified professional experience | Consistent. |
| Quantcast and Das Keyboard sentence | Verified professional experience | Strong Founding AE evidence, currently a small muted paragraph. |
| "How I'd build a motion at your stage" aside, labeled "Field Notes · Illustrative model" | Professional methodology | Correctly labeled. Good Head of Sales and Founding AE signal. |
| Editorial bento | Mixed routing | Routes to Work, Field Notes and Side Quests. No new claims found. |
| "03 / A side quest": Secret Scanning Atlas with "A personal build, not employer work." | Independent personal project | Correctly labeled. |
| Closing CTA: "own complex enterprise deals and help build the sales motion" | Methodology / positioning | Good. Speaks to all three roles. |
| Metadata title "Cybersecurity Sales & GTM Leadership" | Positioning | Fine. Note `publicationStatus: "review"`, `reviewDue: 2026-12-07`. Owner review is still open. |

### About (`app/about/page.tsx`, `content/about/page.json`)

| Item | Classification | Note |
| --- | --- | --- |
| Headline "Strategist. Leader. Builder." | Positioning | A fourth headline framing (see section 8). |
| Lead paragraph 1: Senior Enterprise AE, owns complex opportunities, coaches sellers | Verified professional experience | Consistent. |
| Lead paragraph 2: Rapid7 playbooks, Quantcast playbook, advertising background | Verified professional experience | Consistent. |
| Lead paragraph 3: wants broader GTM and team ownership | Professional methodology (ambition) | Correctly framed as next step. |
| Principles and leadership approach ("I lead through the work...") | Professional methodology | No overclaim. Does not mention direct management, which is correct. |
| Education: UT Austin BS Advertising, WGU MBA IT Management, two AWS foundational certifications | Verified (owner-supplied) | Not independently checked. |
| Career progression rail | Verified professional experience | Derived from `roles`. |
| Beyond work, interests, values | Personal | Appropriate on About. Keep out of Work. |

### Experience (`app/experience/page.tsx`, `components/experience-timeline.tsx`, `lib/portfolio.ts` `roles`)

| Item | Classification | Note |
| --- | --- | --- |
| Seven roles, 2014 to present, titles and categories | Verified professional experience | The single best recruiter asset on the site. |
| Truffle: full-cycle sales, product training for new hires, coached newer sellers, helped onboard across sales, SA and CS, team adopted resources, field feedback to Product and Marketing | Verified professional experience | Consistent with Work. |
| Darktrace: greenfield territory, coach for newer sellers | Verified professional experience | Greenfield is strong Founding AE evidence and is not surfaced on Home. |
| Darktrace: "training and onboarding resources that **shortened new-rep ramp**" | **Requires my confirmation** | This is an outcome claim. No source, baseline or measure is recorded. The November 25 note in [content-positioning-audit.md](content-positioning-audit.md) says "no measured ramp improvement is added". The phrase is repeated in the Work story and in `lib/sales.ts` ("The Darktrace ramp result"). |
| Rapid7: "Enterprise Account Executive, Strategic", "significant threat-intelligence opportunities" | Verified professional experience | Qualitative by design. |
| Forcepoint: "Senior Account Executive, Lead", "field lead for discovery and account strategy" | Verified + **Requires my confirmation** | What "Lead" meant (team lead, pod lead, informal) is not defined anywhere. This matters a lot for the Head of Sales reader. |
| Das Keyboard (Metadot): "Manager, Global Accounts & Channel", helped stand up a global channel program | Verified + **Requires my confirmation** | "Manager" title. Does it include direct reports or partner management only? |
| Quantcast: early member of Austin team, co-created GTM playbook | Verified professional experience | Strong Founding AE evidence. |
| Websense: built ramp resources, moved into strategic territory | Verified professional experience | |
| Related links under Truffle Security: "Sales-to-product loop" (`/work/customer-feedback-intelligence`), "Release questions" (`/work/product-release-intelligence`), "Competitive briefs" | **Requires my confirmation** / mislabeled | The first two are **side quests** (designed workflows), but they are listed under the employer role with no Side Quest label. A reader can take them as Truffle deliverables. The Das Keyboard link does carry a disclaimer ("Partner design, not the Metadot program"); the Truffle links do not. |
| "Explore related builds" disclosure, with "These links are portfolio evidence. They are not employer deployments." | Independent personal project | Correctly labeled, but the motion-to-project table pairs "Onboarding and mentoring" with Truffle Camp and "Enterprise account strategy" with Account Intelligence, which invites the same confusion. |
| Metadata description "sales-lead coaching" | **Requires my confirmation** | Ambiguous. Could read as coaching sales leads (prospects) or as a sales-lead role. |

### Work index (`app/work/page.tsx`, `content/work/stories/*.json`, `lib/public-stories.ts`)

| Item | Classification | Note |
| --- | --- | --- |
| Enterprise Sales story: "Owning complex enterprise cybersecurity opportunities" | Verified professional experience + methodology (execution section) | Strong for Strategic AE. Says "across four security companies"; the record has five (Websense). No anonymized deal shape (segment, cycle length, buying group size, deal size band). |
| Enterprise Sales story: stakeholder map example | Illustrative example | Comes from Field Notes; labeled in the evidence line. |
| People & Leadership story: "Turning field knowledge into resources teammates use" | Verified professional experience, with three items needing confirmation | (a) "shortened new-rep ramp" (see above). (b) Execution says discovery templates and co-written setup guides "At Forcepoint, Darktrace and Truffle Security"; the record supports Forcepoint (both) and Truffle (setup guides, adopted discovery resources) but not Darktrace. (c) "I coach SDRs" is narrower than the record's "coached newer sellers". The evidence line correctly states "peer coaching and enablement alongside an individual quota, not direct management". |
| GTM Strategy story: "Building GTM motions: playbooks, channels and field feedback" | Verified professional experience | Strongest Founding AE / GTM Lead story. Consistent with the record. |
| "Related field systems" card: Competitive Intelligence Engine, labeled "Professional practice" | Mixed: verified practice + design | See Work case studies below. |
| "Builds" link to Side Quests | Routing | Correct separation. |

### Work case studies (`app/work/[slug]/page.tsx`, `lib/portfolio.ts` `projects`, `lib/sales.ts`)

`/work/[slug]` serves both collections (ADR 0003). `ProjectKindLabel` now renders the kind on the detail page, which resolves most of AUD-03.

| Slug | Registry kind | Status | Classification | Note |
| --- | --- | --- | --- | --- |
| `competitive-intelligence-engine` | work | field | Verified practice + design + **Requires my confirmation** | The professional part is real: briefs and battlecards across Forcepoint, Rapid7 and Truffle. The workflow, system and data model (snapshots, change detection, scheduled source checks, alerts) is a design, not something deployed at an employer. The problem line "Objection handling lives in Slack. Every deal reinvented the brief." describes employer conditions and should be confirmed or softened. |
| `account-intelligence` | side-quest | designed | **Requires my confirmation** (classification conflict) | `lib/portfolio.ts` describes a personal design (companion to Channel Territory Mapping, no public repo). The `lib/sales.ts` entry for the same slug describes Rapid7 playbooks and Truffle discovery resources and sets `result.kind: "measured"` ("Team use is documented in my career account"). The page therefore mixes employer work into a Side Quest. This looks like a leftover from the November 22 owner correction and PR #406. |
| `truffle-camp` | side-quest | prototype | Independent personal project + **Requires my confirmation** | Name uses the employer brand. `myRole` lists "a self-serve onboarding resource at Truffle", which is not in the career record. `result.kind` is `"measured"` so the section renders as "What changed", although no learner outcome exists. It also repeats the Darktrace ramp result. |
| `product-release-intelligence` | side-quest | designed | Independent personal project + **Requires my confirmation** | Evidence text mentions "The PRD's six questions" and "Gainsight is the future CS context layer". If that PRD or tooling plan belongs to an employer, it should not be public. If it is Kristen's own PRD, say so. |
| `customer-feedback-intelligence` | side-quest | designed | Independent personal project | Evidence cites "Sales–product feedback loops at Truffle" as motivation. Acceptable as context if worded as "the problem I saw", not "what I built there". |
| `gtm-campaign-lab`, `security-signal-intelligence`, `partner-gtm-engine` | side-quest | exploring / designed | Independent personal project | Each cites employer context (Truffle, Quantcast, Rapid7, Darktrace, Metadot) as motivation. `partner-gtm-engine` already states it is not the Metadot program. Apply the same pattern to the others. |
| `detector-coverage-atlas`, `a-keys-day` | side-quest | prototype | Independent personal project | Clearly labeled, live, source-linked. Good technical-fluency evidence for a secrets-detection seller. |
| `revenue-planning-simulator`, `revenue-intelligence`, `gtm-operating-plan` | side-quest | prototype | Illustrative example (synthetic data) inside an independent project | Fictional company and figures are labeled. Keep. |
| `product-prioritization-simulator` | side-quest | exploring | Independent personal project | Low relevance to the three target roles. |

### Field Notes (`app/field-notes/**`, `content/field-notes/**`, `lib/field-notes/**`)

| Item | Classification | Note |
| --- | --- | --- |
| How I'd Build a Motion at Your Stage | Professional methodology + illustrative example ("Fictional startup scenario") | Best existing Head of Sales and Founding AE artifact. Hiring triggers (AE, SE, outbound) are concrete. Labeled correctly. |
| Strategic Enterprise Deal Anatomy | Illustrative example | "Synthetic method and buying journey; no live customer deal." Correct. |
| Multithreading & Stakeholder Mapping | Illustrative example + methodology | Labeled illustrative. |
| Sales coaching (Juniper Ferry call, manager's 1:1) | Illustrative example | Labeled fictional. Shows coaching method, which supports Head of Sales. It is not evidence of managing anyone. |
| Discovery notebook | Illustrative example | Labeled fictional. |
| Sales and marketing playbooks collections | Illustrative example + methodology | Every example labeled fictional. |
| Developer Workstation point of view | Professional methodology (market perspective) | Cites public incidents. No employer material found. |
| "From Technical Evaluation to Buying Decision" (GitHub) | Illustrative example | Labeled fictional. |

### Side Quests (`app/side-quests/page.tsx`) and Projects (`app/projects/page.tsx`)

| Item | Classification | Note |
| --- | --- | --- |
| Side Quests index, Security Market Map and Technical Documentation Foundation GitHub links | Independent personal project | Index states "Projects are not employer deployments." Correct. |
| `/projects` directory | Independent personal project | Second index of the same projects with different framing ("From market intelligence to customer execution"). Duplicates Side Quests. |
| `/capabilities` and five `/capabilities/[slug]` pages | Mixed | Each has a boundary statement. Navigation highlights these as **Work**, but they mostly list side quests. |

### Builder Academy (`app/builder-academy/**`)

| Item | Classification | Note |
| --- | --- | --- |
| Lessons, labs, playgrounds | Independent personal project (learning) | Large surface, highlighted under Side Quests. Little direct value for the three roles. |
| Enterprise contracts and sales cycle lesson; security review lab ("As Head of Sales...") | Professional methodology inside a learning project | Relevant to Head of Sales thinking (deal desk, escalation, security packets), but hard for a recruiter to find. |

### Contact (`app/contact/page.tsx`)

| Item | Classification | Note |
| --- | --- | --- |
| "Looking for someone to own complex enterprise deals and help build the sales motion?" US-based, open to remote, inquiry form | Positioning | Good. Matches Home closing CTA. |
| `?example=` request flow for reviewed work examples | Routing | Good way to offer private deal detail without publishing it. |
| `/connect/truffle` ("Connect with Kristen at Truffle Security") | **Requires my confirmation** | Employer-branded contact card on a job-search site. Not in the indexable or noindex lists. Confirm it is intended, approved and not linked from the main journeys. |

### Navigation and footer (`lib/site-nav.ts`, `app/layout.tsx`)

| Item | Note |
| --- | --- |
| Primary nav: Home, About, Work, Field Notes, Side Quests, Contact | Clear. Work comes before Side Quests, as the brand guide requires. |
| Experience | Not in the header. Reachable from footer, Work and About. AUD-06 is done for the footer. |
| Footer tagline "Revenue & GTM Leader · Curious Builder · 2026" | Consistent. |
| Active-state mapping | `/capabilities` lights Work; `/projects`, `/account-signal` and `/builder-academy/*` light Side Quests. |

---

## 2. Findings by category

### 2.1 Verified professional experience already present

All of these come from `lib/portfolio.ts` `roles` and are repeated consistently on Home, About, Experience and Work:

1. Seven roles, 2014 to present, five of them in cybersecurity (Websense, Forcepoint, Rapid7, Darktrace, Truffle Security). This supports the "10+ years" statement, but the site never says it.
2. Current role: Senior Enterprise AE, Truffle Security, full-cycle developer-first secrets detection to security, engineering and executive buyers.
3. Strategic accounts at Rapid7, including significant threat-intelligence opportunities.
4. New-logo and expansion business at Forcepoint across the Mid-Atlantic and Southeast; closed strategic web-security opportunities.
5. Greenfield territory at Darktrace.
6. Early member of Quantcast's Austin sales team; co-created a GTM playbook.
7. Helped stand up a global channel program with executive leadership at Das Keyboard, including national distributors.
8. Threat-intelligence playbooks used by Rapid7's portfolio team.
9. Truffle sales team adopted her discovery, ICP, competitive and POC resources; co-wrote setup guides with solution architects; field feedback to Product and Marketing.
10. Product training for new hires at Darktrace and Truffle; ramp resources at Websense.
11. Coaching newer sellers (Darktrace, Truffle); onboarding teammates across sales, SA and CS (Truffle).

### 2.2 Enterprise sales execution evidence

Present and qualitative: full-cycle ownership, multi-stakeholder buying groups, technical evaluation with SAs, new logo, expansion, greenfield, strategic accounts. Customer names and amounts are deliberately withheld.

**Missing:** any anonymized shape of a real deal (industry, buying group, cycle length, competitive situation, deal size band), any attainment or ranking signal, and any example of a deal Kristen saved, multithreaded or expanded. The Enterprise Deal Anatomy guide fills the method gap but is fictional by design.

### 2.3 Leadership, coaching and team-building evidence

Present: peer coaching of newer sellers, product and industry training, onboarding across functions, resources the team adopted. The Work story correctly says this is not direct management.

**Not present:** the co-led sales team experience you described. Nothing in the repository mentions co-leading a team, running a team meeting or forecast call, interviewing or hiring, or setting quotas or territories. The titles "Senior Account Executive, Lead" (Forcepoint) and "Manager, Global Accounts & Channel" (Das Keyboard) hint at it but are not explained.

### 2.4 GTM strategy and sales process contributions

Present: Quantcast playbook, Das Keyboard channel program, Rapid7 threat-intel playbooks, Truffle ICP, competitive and POC resources, field-to-Product feedback. Methodology: Build the Motion plan, MEDDPICC review rhythm, hiring triggers.

**Not present:** a real example of a process Kristen changed and what happened next (for example, a POC criteria template that changed how evaluations were scoped).

### 2.5 Illustrative or fictional examples

All Field Notes scenarios (Juniper Ferry, Cedar Gauge, fictional startup, deal anatomy, playbook examples), the synthetic revenue models and the stakeholder map. Labeling is consistent and visible. No case was found where a fictional example is presented as a real deal.

### 2.6 Independent personal projects

Secret Scanning Atlas, A Key's Day, Truffle Camp, Security Market Map, Technical Documentation Foundation, the gtm-revenue-os family, Partner GTM Engine, Account Intelligence, the designed and exploring workflows, and Builder Academy. Separation is mostly sound. Exceptions are listed in 2.7.

### 2.7 Unsupported claims, unclear ownership or missing evidence

| # | Claim or issue | Where | Why it matters |
| --- | --- | --- | --- |
| U1 | "shortened new-rep ramp" / "Darktrace ramp result" | `lib/portfolio.ts:270`, `content/work/stories/team-enablement.json` (contribution and evidence), `lib/sales.ts` truffle-camp `maturityDetail` | Outcome claim with no measure. A Head of Sales interviewer will ask "by how much, measured how?" |
| U2 | Discovery templates and setup guides attributed to Darktrace | `team-enablement.json` execution | Not in the career record. |
| U3 | Truffle "Created discovery templates" | Home credibility card | Record says the team adopted her discovery resources. Verb and noun differ from the record. |
| U4 | "I coach SDRs" | `team-enablement.json` contribution | Record says "newer sellers". Earlier audits mention SDRs moving into closing roles; that fact is no longer published. Confirm which is accurate. |
| U5 | Account Intelligence page shows employer work as a measured result | `lib/sales.ts` `account-intelligence` entry vs `lib/portfolio.ts` record and `side-quest` kind | Blends employer work into a personal project. |
| U6 | Truffle Camp result marked "measured" and renders "What changed" | `lib/sales.ts` truffle-camp | No learner outcome exists. Should be `to-test`. |
| U7 | "self-serve onboarding resource at Truffle" | `lib/sales.ts` truffle-camp `myRole` | Not in the career record. |
| U8 | Competitive Intelligence Engine mixes field practice and a software design under one "Professional practice" label | `lib/portfolio.ts` project; Work "Related field systems" card | Reader may assume the pipeline was deployed at an employer. |
| U9 | "Objection handling lives in Slack. Every deal reinvented the brief." | Competitive Intelligence Engine `problem.without` | Characterizes employer operations. |
| U10 | "The PRD's six questions", "Gainsight is the future CS context layer" | product-release-intelligence `evidence` | May describe employer planning. |
| U11 | Truffle role links to two side quests without a label | `app/experience/page.tsx` `related` | Personal projects read as employer deliverables. |
| U12 | Meaning of "Lead" (Forcepoint) and "Manager" (Das Keyboard) | `roles` | Core evidence for Head of Sales; currently undefined. |
| U13 | Co-led sales teams | Not in repository | The strongest Head of Sales fact you mentioned is absent. |

### 2.8 Duplicate or inconsistent positioning across pages

| Page | Headline | Supporting line |
| --- | --- | --- |
| Home | Revenue & GTM Leader. Curious Builder. | Enterprise cybersecurity · Revenue & GTM |
| About | Strategist. Leader. Builder. | About · Background & approach |
| Work | People. Strategy. Systems. | Work / Professional experience |
| Experience | Selling technical security, and teaching the story. | Leader / Experience |
| `avatar.line` (lib) | Enterprise cybersecurity sales, built into repeatable GTM systems. | |
| `bio` (lib) | "I sell enterprise cybersecurity across application security, cloud..." | |

Other inconsistencies:

- "four security companies" (Enterprise story) vs five security employers in `roles`.
- Meta descriptions use three framings: "seller coaching" (Home), "coach to fellow sellers" (About), "sales-lead coaching" (Experience).
- `targetRolesPrimary` in `lib/portfolio.ts` lists "Enterprise sales, GTM systems, Competitive strategy, Partner and channel motions". It does not name the three target roles and reads as an older, systems-first positioning.
- `strengths` uses "Field friction → operating system" and "Evidence over theater". These read more like builder positioning than sales leadership. Neither `strengths` nor `targetRolesPrimary` is imported by any page or component at `86fae80`, so they are not public. They are stale data that a future edit could resurface.
- Several overlapping indexes: Side Quests, `/projects`, `/capabilities`, and the "Explore related builds" block on Experience all list the same projects with different framing.

These are not contradictions in fact. They are four different first impressions. A recruiter who lands on About or Experience from search does not get the same one-line identity as Home.

### 2.9 Content that is hard for hiring leaders or recruiters to find

1. **Experience is not in the header.** It is the most recruiter-relevant page.
2. **Founding AE evidence is scattered.** Darktrace greenfield (Experience only), Quantcast early team and Das Keyboard channel program (one muted paragraph on Home, GTM story on Work). No single place says "I have built from zero".
3. **Head of Sales evidence is mostly methodology.** Build the Motion is well linked. The sales-cycle and security-review lessons that show deal-desk and process thinking are buried in Builder Academy.
4. **"10+ years" and "secrets detection specialist" are never stated plainly.** A recruiter scanning for tenure and domain has to infer both from dates.
5. **Work stories are collapsed** inside `WorkExplorer`. Strongest evidence may sit behind a click (judgment; not verified in a browser).
6. **No role-based entry point.** Nothing says "Hiring a strategic AE? Start here. Hiring a first sales leader? Start here." The brand guide (§6, "Audience paths and navigation migration") already anticipates this.

---

## 3. Professional evidence matrix

Strength: **Strong** (directly supports the role), **Supporting** (relevant but indirect), **Weak** (tangential), **Gap** (the role needs it and the site does not have it). Classes use the key above.

| Evidence | Class | Location | Strategic Enterprise AE | Founding AE / GTM Lead | Head of Sales |
| --- | --- | --- | --- | --- | --- |
| Full-cycle enterprise selling at Truffle, Darktrace, Rapid7, Forcepoint | Verified | Experience, Work (Enterprise Sales), Home | Strong | Strong | Supporting |
| Strategic accounts and threat-intel opportunities at Rapid7 | Verified | Experience, Work, Home | Strong | Supporting | Supporting |
| New logo and expansion, Forcepoint | Verified | Experience, Work | Strong | Supporting | Weak |
| Greenfield territory, Darktrace | Verified | Experience, Work | Supporting | Strong | Weak |
| Early Quantcast Austin team, co-created GTM playbook | Verified | Experience, Work (GTM), Home, About | Weak | Strong | Supporting |
| Global channel program, Das Keyboard | Verified | Experience, Work (GTM), Home | Weak | Strong | Supporting |
| Rapid7 threat-intel playbooks used by the portfolio team | Verified | Experience, Work, Home, About | Supporting | Strong | Supporting |
| Truffle team adopted discovery, ICP, competitive, POC resources | Verified | Experience, Work | Supporting | Strong | Strong |
| Co-wrote setup guides with SAs | Verified | Experience, Work | Supporting | Supporting | Supporting |
| Field feedback to Product and Marketing | Verified | Experience, Work (GTM) | Weak | Strong | Supporting |
| Product and industry training for new hires; onboarding across sales, SA, CS | Verified | Experience, Work (People) | Weak | Supporting | Strong |
| Peer coaching of newer sellers | Verified | Experience, Work (People), About | Weak | Supporting | Strong |
| Darktrace ramp reduction | Requires confirmation | Experience, Work, Truffle Camp | Weak | Supporting | Strong if measured, risky if not |
| "Lead" title at Forcepoint | Requires confirmation | Experience | Supporting | Supporting | Strong if it was team leadership |
| "Manager" title at Das Keyboard | Requires confirmation | Experience | Weak | Supporting | Strong if it included people or partner management |
| Co-led sales teams | Requires confirmation (absent) | None | Weak | Supporting | **Gap** |
| Competitive briefs and battlecards (field part) | Verified practice | Work case study | Strong | Strong | Supporting |
| Competitive engine pipeline (design part) | Independent design | Same page | Weak | Supporting | Weak |
| Build the Motion plan, hiring triggers, MEDDPICC rhythm | Methodology + illustrative | Field Notes, Home aside | Weak | Strong | Strong |
| Enterprise Deal Anatomy, Multithreading | Illustrative + methodology | Field Notes, Work link | Strong (method) | Supporting | Supporting |
| Sales coaching exercise | Illustrative + methodology | Field Notes | Weak | Supporting | Strong (method) |
| Sales and marketing playbooks | Illustrative + methodology | Field Notes | Supporting | Strong | Supporting |
| Enterprise contracts and security review lessons | Methodology in a learning project | Builder Academy | Supporting | Supporting | Supporting (hidden) |
| Secret Scanning Atlas, A Key's Day | Independent personal project | Side Quests, Home | Supporting (domain fluency) | Supporting | Weak |
| Truffle Camp | Independent personal project | Side Quests | Weak | Supporting | Supporting |
| Synthetic revenue planning and pipeline models | Illustrative inside personal project | Side Quests | Weak | Supporting | Supporting |
| Anonymized real deal example | Gap | None | **Gap** | **Gap** | Supporting |
| Quota attainment, rankings or awards | Gap (only if you choose to share) | None | **Gap** | Supporting | Supporting |
| Hiring, interviewing or forecasting ownership | Gap | None | Weak | Supporting | **Gap** |
| Direct management | Not claimed (correct) | Work evidence line disclaims it | n/a | n/a | **Gap**, state honestly |

**Reading the matrix.** The site is strongest for **Founding AE / GTM Lead**: it has real build-from-early-stage evidence plus a credible operating plan. It is solid but qualitative for **Strategic Enterprise AE**: execution is described, but no anonymized deal shows it. It is weakest for **Head of Sales**: almost all evidence is peer coaching plus methodology, and the one fact that would move it most (co-led teams) is missing.

---

## 4. Page recommendations

| Page | Decision | What and why |
| --- | --- | --- |
| Home | **Revise (light)** | Keep hero, identity and section order. Fix the Truffle card wording (U3). Add tenure and current specialization in plain words. Give Founding AE evidence (greenfield, early team, channel program) more weight than one muted paragraph. Consider a short role-based "start here" row. |
| About | **Retain, align headline** | Content is accurate. Decide whether "Strategist. Leader. Builder." stays or the page leads with the canonical identity. |
| Experience | **Revise and promote** | Fix U11 (label side-quest links under Truffle, or remove them). Define "Lead" and "Manager" once confirmed. Add co-led team scope if confirmed. Consider header placement (needs nav decision). Fix "sales-lead coaching". |
| Work index | **Revise** | Resolve U1, U2, U4. Change "four" to match the record. Make sure the three stories are visible without extra clicks on desktop and mobile. Split the Competitive Intelligence card into field practice vs design (U8). |
| Work: Competitive Intelligence Engine | **Reposition** | Lead with the verified field practice. Move the pipeline design into a clearly labeled "Independent design" section, or move it to Side Quests with a link back. Soften or confirm U9. |
| Side Quest: Account Intelligence | **Reposition** | Pick one: (a) keep it a personal design and remove the Rapid7/Truffle "measured" content, or (b) move that field content into the GTM Strategy Work story where it already exists. Option (b) avoids duplication. |
| Side Quest: Truffle Camp | **Revise** | Set result to `to-test`. Remove the ramp result reference unless confirmed. Confirm the self-serve onboarding resource. Confirm the name is acceptable to use. |
| Side Quest: Product Release Intelligence | **Revise after confirmation** | Remove or attribute the PRD and Gainsight references (U10). |
| Other side quests citing employer context | **Retain, standardize wording** | Use the `partner-gtm-engine` pattern: "The problem I saw at X. This is my own design, not X's program." |
| Field Notes | **Retain** | Labeling is good. Build the Motion is the best Head of Sales asset; keep it linked from Home and Work. |
| Side Quests | **Retain** | Keep separate from Work. |
| Projects (`/projects`) | **Consolidate (proposal)** | Duplicates Side Quests. Keep the route (ADR 0003) but consider making it a thin directory that points to Side Quests, or have Side Quests own the directory. Needs a decision; ADR 0003 must hold. |
| Capabilities | **Consolidate or reposition (proposal)** | Mostly side quests but highlighted as Work. Either light Side Quests for these routes or limit capability pages to professional evidence with side quests as a clearly labeled secondary list. |
| Builder Academy | **Retain, de-emphasize for this audience** | Keep under Side Quests. Surface the two sales-cycle lessons from a Field Notes or Work link as "methodology", with their learning-project label. |
| Contact | **Retain** | Copy fits all three roles. Confirm `/connect/truffle` (see questions). |
| Navigation and footer | **Retain, one decision** | Decide whether Experience joins the header. Footer already has it. |

---

## 5. Prioritized implementation plan

No item below has been implemented. Each needs your confirmation on the linked question before copy changes. Delivery tiers follow `AGENTS.md`. Most items are Tier 0 (editorial) or Tier 1. PEA-09 and PEA-10 are information architecture and are Tier 2 (Linear issue required).

### P1: correct accuracy and ownership (before any new positioning)

| ID | Change | Files | Depends on | Acceptance |
| --- | --- | --- | --- | --- |
| PEA-01 | Resolve the Darktrace ramp claim: keep with a source, reword to "built onboarding resources for new reps", or remove. Apply in all three places. | `lib/portfolio.ts`, `content/work/stories/team-enablement.json`, `lib/sales.ts` | Q1 | One wording, identical across Experience, Work and Truffle Camp. No outcome without a recorded measure. |
| PEA-02 | Align resource ownership per company (discovery templates vs resources; setup guides; Darktrace attribution) and the SDR wording. | `team-enablement.json`, `app/page.tsx` (Truffle card), `lib/portfolio.ts` if the record changes | Q2, Q3 | Every company-level claim on Home and Work matches `roles`. |
| PEA-03 | Remove the employer-work "measured" content from the Account Intelligence side quest, or move it to the GTM Strategy story. | `lib/sales.ts` | Q6 | Side Quest pages contain no employer deliverable presented as a result. |
| PEA-04 | Set Truffle Camp `result.kind` to `to-test`; confirm or remove the self-serve onboarding resource and ramp reference. | `lib/sales.ts` | Q1, Q7 | Section heading reads "Evidence", not "What changed". |
| PEA-05 | Label or remove side-quest links under the Truffle Security role on Experience. Apply the same label to the "Explore related builds" pairings. | `app/experience/page.tsx` | None | Every link from an employer role to a side quest says it is independent work. |
| PEA-06 | Split Competitive Intelligence Engine into verified field practice and independent design; confirm or soften the Slack line. | `lib/portfolio.ts`, `lib/sales.ts`, Work card copy | Q8 | Field and design parts are visibly separate. |
| PEA-07 | Remove or attribute PRD and Gainsight references in Product Release Intelligence. | `lib/portfolio.ts` | Q9 | No possible employer planning detail in public text. |

### P2: strengthen evidence for the three roles (only with confirmed facts)

| ID | Change | Files | Depends on | Acceptance |
| --- | --- | --- | --- | --- |
| PEA-08 | Add confirmed leadership scope: what "Lead" and "Manager" meant, and the co-led team experience (company, years, team size, what you owned). Keep the "not direct management" line accurate. | `lib/portfolio.ts` `roles`, `team-enablement.json`, About lead | Q4, Q5 | Head of Sales reader can find team leadership scope on Experience and Work. Coaching, co-leading and management are clearly distinguished. |
| PEA-09 | Surface Founding AE evidence together: greenfield, early Austin team, channel program, Build the Motion. Reuse the GTM story and Home credibility section; no new component. | `app/page.tsx`, `gtm` story | PEA-01 to 03 | A Founding AE reader finds all four facts from Home in one click. |
| PEA-10 | Add one anonymized real deal pattern per your approval (industry, buying group, cycle length band, what you did, outcome you are allowed to state). Use the existing `ProfessionalCaseStudy` fields. Label it as a real, anonymized example, distinct from Field Notes fiction. | `enterprise-selling.json` or a new story slot | Q10 | Approved by you; no customer name, amount or confidential detail. |
| PEA-11 | State tenure and current specialization plainly ("10+ years in enterprise security sales, currently secrets detection"). | `content/home/page.json`, `content/about/page.json`, metadata | Q11 | Same wording on Home, About and Experience meta. |
| PEA-12 | Remove the unused `targetRolesPrimary` and `strengths` exports (not rendered today), or update them to the three target roles if a page will use them. | `lib/portfolio.ts` | None | No stale positioning data left in the career record. Lint, tests and build pass. |

### P3: consistency and discoverability

| ID | Change | Files | Depends on | Acceptance |
| --- | --- | --- | --- | --- |
| PEA-13 | Align page headlines and meta descriptions to the canonical identity. Fix "four security companies" and "sales-lead coaching". | `content/about/page.json`, `app/experience/page.tsx`, `app/work/page.tsx` metadata, `enterprise-selling.json` | Q12 | One identity line recognizable on every entry page. |
| PEA-14 | Decide Experience placement in the header. | `lib/site-nav.ts`, nav tests | Q13 | Header and footer agree with the decision; mobile menu verified. |
| PEA-15 | Add role-based entry links ("Hiring a strategic AE", "Hiring a founding AE", "Hiring a sales leader") using existing link styles, per brand guide §6 audience paths. | `app/page.tsx` or `app/work/page.tsx` | PEA-08 to 10 | Each path reaches its strongest evidence in two clicks. |
| PEA-16 | Consolidation proposal for `/projects` and `/capabilities` (keep routes per ADR 0003). | ADR update if accepted | Q14 | Written decision; no broken legacy links. |
| PEA-17 | Link the sales-cycle and security-review lessons from Field Notes as labeled methodology. | `app/field-notes/page.tsx` | None | Lessons keep their learning-project label. |

**Suggested order.** PEA-01 to PEA-07 in one focused editorial PR once you answer Q1 to Q3 and Q6 to Q9. Then PEA-08 and PEA-11 (facts only you can supply). Then PEA-09, PEA-13, PEA-12. PEA-10, PEA-14 to PEA-16 need separate decisions. Every PR keeps existing tokens, components, dark mode and accessibility checks, and completes the PR template's brand-reference check.

---

## 6. Questions requiring your confirmation

1. **Darktrace ramp.** Do you have a measure (for example, time to first meeting or first deal before and after)? If not, may we reword to "built onboarding resources for new reps" with no outcome?
2. **Discovery templates vs resources.** At Truffle, did you create discovery templates, or discovery resources the team adopted? At Darktrace, did you create discovery templates or co-write setup guides?
3. **SDRs.** At Truffle, do you coach SDRs specifically, newer AEs, or both? Is the earlier "two SDRs moved into closing roles" fact accurate and shareable?
4. **Co-led sales teams.** Which company or companies, which years, team size, and what you owned (pipeline reviews, forecast calls, hiring input, onboarding plan, territory planning)? Was it a formal or informal role?
5. **Titles.** What did "Lead" mean at Forcepoint and "Manager" at Das Keyboard? Any direct reports, or partner management only?
6. **Account Intelligence.** Keep it as a personal design (remove the Rapid7 and Truffle content) or move that content into the GTM Strategy Work story?
7. **Truffle Camp.** Is the "self-serve onboarding resource at Truffle" a real employer deliverable? Are you comfortable using the employer's name in a personal project title?
8. **Competitive Intelligence Engine.** Is "Objection handling lives in Slack. Every deal reinvented the brief." an accurate and shareable description of past teams?
9. **Product Release Intelligence.** Is "the PRD" your own document? Does the Gainsight reference describe an employer's plans?
10. **Anonymized deal example.** Would you approve one anonymized real deal? If so, which facts may be public (industry, buying group roles, cycle length band, competitive situation, outcome type)?
11. **Tenure and focus.** May the site say "10+ years in enterprise security sales" and "currently focused on secrets detection" in plain words? Any attainment, ranking or award you want public?
12. **Headlines.** Should About, Work and Experience keep their own headlines, or lead with "Revenue & GTM Leader. Curious Builder."?
13. **Experience in the header.** Add it to primary navigation, or keep it reachable from Work and the footer?
14. **Projects and Capabilities.** Open to consolidating these into Side Quests and Work (routes kept), or keep them as separate indexes?
15. **`/connect/truffle`.** Is this employer-branded contact page intended to stay public on this site, and has your employer approved its use?

## 7. Brand-reference check

This document changes no positioning, purpose, values, voice or visual shorthand. It is an audit record. Brand reconciliation in the internal reference: not applicable. If PEA-08, PEA-11 or PEA-13 later change positioning wording, update `docs/brand/brand-guidelines.md` in that PR.
