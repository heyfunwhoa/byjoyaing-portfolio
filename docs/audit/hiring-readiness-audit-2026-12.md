# Hiring-readiness and regression audit, December 2026

**Date:** 2026-12-01
**Reviewed:** branch `feat/ia-navigation-pass` (draft PR #422), which contains homepage PR #420, Work PR #421 and the IA pass, plus the audit fixes listed below.
**Baseline for comparison:** `main` at `86fae80`, as described in [professional-evidence-audit-2026-12.md](professional-evidence-audit-2026-12.md).
**Status:** audit record. Not a merge approval.

## How the site was reviewed

- **Rendered pages, not only source.** A production build (`npm run build` + `next start`) of the branch head was driven with Playwright. Page text was read from the rendered `<main>` element. Screenshots were taken at 1280px desktop and iPhone 13 (390px), in light and dark themes.
- **Vercel preview.** The protected preview was fetched through the Vercel connector and serves the same build: `/experience` returned the new title, H1 and "Where to go next" block. This container cannot open vercel.app directly, so screenshots come from the local production build of the same commit.
- **Scoring.** Scores are 1 (poor) to 5 (strong). For "remaining concerns" and "reasons to leave", a higher score means fewer concerns. Baseline scores are estimated retroactively from the earlier audit's findings; no baseline scoring was done at the time.
- **Limits.** No real hiring manager or recruiter was observed. Scores are expert judgment grounded in the visible content quoted below.

## Audience 1: founder hiring a Founding AE, player-coach or Head of Sales

| Dimension | Before | After | Why (observable content) |
| --- | --- | --- | --- |
| First 30 seconds | 3 | 4 | The hero now states "Senior Enterprise Account Executive with 10+ years in enterprise sales... coach sellers and help build repeatable sales practices" and "Open to ... Founding AE / GTM Lead and Head of Sales roles." Before, the hero had the role and the ambition but no tenure or roles. |
| Identity clarity | 3 | 4 | Home, Work and Experience now say the same thing in plain words. About keeps its approved "Strategist. Leader. Builder." headline, so one page still reads differently. |
| Relevance of experience | 4 | 4 | Founding-stage evidence was always there (early Quantcast Austin team, Das Keyboard channel program, Darktrace greenfield territory). Now it is grouped under "Supporting early GTM development". |
| Quality of evidence | 2 | 3 | Work shows need, career record, who she worked with and leadership relevance for each area, with every line tied to an employer. Still qualitative: no team size, no co-led team, no measured outcomes. |
| Ease of finding | 3 | 4 | The Player-coach section on Work and the "Where you are decides where I start" section in Build the Motion answer the founder's question directly. Both are linked from Home and Work. |
| Remaining concerns | 2 | 3 | The Player-coach section states that the record "does not include direct reports, ownership of a team forecast or hiring a sales team." That is honest but leaves the leadership scope question open. |
| Reasons to leave | 3 | 4 | Before, side projects were easy to mistake for the main proof. Now Work comes first and Side Quests says plainly it is independent. |
| Moves to interview | 3 | 4 | Clear player-coach story plus a concrete stage-based plan. Likely to earn a screening call; the leadership scope will be the first interview question. |

## Audience 2: hiring leader recruiting a Strategic Enterprise AE

| Dimension | Before | After | Why |
| --- | --- | --- | --- |
| First 30 seconds | 3 | 4 | Current title, tenure and complex security selling are in the hero; the first section lists Truffle Security, Darktrace, Rapid7 and Forcepoint with titles and years. |
| Identity clarity | 3 | 4 | The Work H1 "Enterprise selling, coaching and GTM work." and the Enterprise Sales story ("These are hands-on, individual-contributor roles: I own my opportunities.") remove any doubt that she still sells. |
| Relevance of experience | 4 | 5 | Developer-first secrets detection now, plus threat intelligence, cloud, application, network and web security across four security companies since 2018. |
| Quality of evidence | 2 | 3 | The stage-by-stage panel covers account planning, prospecting, discovery, multithreading, evaluation, business case, competitive positioning, closing and expansion, each with an employer. No anonymized deal, attainment or deal-size band. Negotiation and procurement are absent. |
| Ease of finding | 3 | 4 | Enterprise Sales is the first Work card; Experience is in the header. |
| Remaining concerns | 2 | 3 | The evidence shows breadth but no proof of size or win rate. Strategic-AE hiring managers usually ask about these first. |
| Reasons to leave | 3 | 4 | Less risk of reading her as a builder or someone who only wants management; she says she wants to keep selling. |
| Moves to interview | 3 | 4 | Strong fit on domain and motion. An anonymized deal story would make it a 5. |

## Audience 3: recruiter qualifying a cybersecurity sales candidate

| Dimension | Before | After | Why |
| --- | --- | --- | --- |
| First 30 seconds | 3 | 5 | Title, "10+ years", cybersecurity and target roles are in the hero's first two lines. |
| Identity clarity | 3 | 4 | Consistent job title on Home, Work and Experience. |
| Relevance of experience | 4 | 5 | Security vendors a recruiter will recognize, with current secrets-detection focus. |
| Quality of evidence | 3 | 3 | Titles and dates are complete. No metrics, as expected for a public site. |
| Ease of finding | 2 | 5 | Experience was missing from the header; now it is one click from every page and leads with "Employers, titles, dates and responsibilities." |
| Remaining concerns | 3 | 3 | No resume download (owner decision). The contact form and LinkedIn are the path. |
| Reasons to leave | 3 | 4 | The page answers the screening questions without hunting. |
| Moves to interview | 3 | 4 | Enough to schedule a screen. |

## Verification checklist

| Requirement | Result | Evidence |
| --- | --- | --- |
| Hands-on enterprise selling is prominent | Pass | Home section 01, the first Work card, and "individual-contributor roles" in the Enterprise Sales story. |
| Leadership is credible and accurately represented | Pass | The Player-coach section separates held responsibilities, influence, methodology and future responsibilities. A test blocks direct-report, hiring and Head of Sales claims in the evidence data. |
| Job titles and metrics are supported | Pass after fix | Titles match the career record. A rendered-text scan of 40 sitemap pages found dollar and percentage figures only in labeled calculators and synthetic models. The unsupported "shortened new-rep ramp" outcome was removed (see fixes). |
| Professional work and personal builds stay separate | Pass, one open decision | Work links never point at a Side Quest (unit-tested). Experience links only to Work. **Open:** the Account Intelligence side quest presents Rapid7 and Truffle field work, honestly attributed. Moving it needs your decision. |
| Fictional examples are labeled | Pass | Deal Anatomy (11 label lines), Sales Coaching ("Fictional exercise"), Build the Motion ("Illustrative model", "Fictional startup scenario"), and the Field Notes index. |
| No sensitive information introduced | Pass | These PRs add no customer names, amounts or internal documents. Pre-existing items to confirm: the "At Truffle I designed the operating model" line on Product Release Intelligence, and the `/connect/truffle` page. The scan found no "Gainsight" or "Slack" mention outside public product names. |
| Personality and visual identity retained | Pass | Same palette, Geist type, portrait, orbit illustrations, "Curious Builder" headline accent, "Curious by nature" caption and personal interests line on Home. |
| Desktop and mobile layouts | Pass | 32 screenshots: no horizontal overflow on any page. |
| Light and dark mode | Pass | Every capture rendered the requested theme. |
| Logos, graphics and text readable | Pass after fix | No broken images. Fixed a light-mode contrast failure on the Side Quests featured cards. |
| Navigation and links | Pass | Crawl: 51 pages, 458 in-content links, no broken links or missing anchors. Redirects `/approach` and `/ai-academy` still return 308. |
| Interactive components | Pass | Full Playwright site suite: 394 passed, 0 failed. Storybook component suite: 99 passed, 4 failed (environment only, see below). |
| Accessibility | Pass | axe, 0 violations on 10 primary pages at 375/768/1280px in both themes, plus the open mobile menu. |
| Production build | Pass | `npm run build`, `npm run lint` and `npm test` (285/285). |

## Fixes made in this audit

| Issue | Fix | Why it needs no new facts |
| --- | --- | --- |
| The Competitive Intelligence Engine (professional Work) page's return link said "Back to all side quests" and opened the side-quest directory. | Work cases now return to Work ("Back to Work") unless the reader came from the directory. | Navigation only. |
| Experience and Truffle Camp stated that Darktrace onboarding resources "shortened new-rep ramp", with no measure on record. | Reworded to "Built product and industry training and onboarding resources for new reps." Removed "The Darktrace ramp result..." from Truffle Camp. | Removes an unverified outcome, per the brand guide's "if supported" rule. Restore it once you confirm a measure. |
| Truffle Camp's results section was headed "What changed" with no learner outcome. | Result marked `to-test`, so the heading is "Evidence". | Same text, accurate label. |
| Truffle Camp said "a self-serve onboarding resource at Truffle", which is not in the career record. | Now "product training for new hires at Truffle", which is in the record. | Uses existing record wording. |

## Environment-only failures (not regressions)

The Storybook visual suite reports 4 failures, the same 2 tests on desktop and mobile: `button-primary` (8px wider) and `card-default` (about 5% of pixels). Running the same tests on unmodified `main` gives identical differences. They come from this environment's older preinstalled Chromium and font rendering. None of these branches changes `components/ui`, global CSS or Storybook. CI's Visual QA workflow is the authority for those baselines.

The only browser console errors are Vercel Analytics' `/_vercel/insights/script.js` 404, which exists only on Vercel.

## Evidence gaps that need your input

These are not filled in on the site. The private Notion checklist has the full questions.

1. **Leadership scope:** the co-led sales team experience, and what "Lead" (Forcepoint) and "Manager" (Das Keyboard) meant. This is the biggest gap for the founder and Head of Sales reader.
2. **Proof of size:** any attainment, ranking or award you want public, and one anonymized deal (industry, buying group, cycle length band, outcome type). This is the biggest gap for the Strategic AE reader.
3. **Darktrace ramp:** a measure, if you want the outcome back.
4. ~~Account Intelligence placement~~ resolved below.
5. ~~Product Release Intelligence attribution~~ resolved below.
6. ~~`/connect/truffle`~~ resolved below.
7. ~~"10+ years" wording~~ resolved below.
8. **Negotiation, procurement and customer handoff:** examples you are comfortable sharing.

## Readiness assessment

**Technically ready:** build, lint, unit tests, the full site browser suite, accessibility, links, layouts and themes all pass locally, and the preview deploys.

**Not yet ready to merge.** Required before merge:

1. Your content approval of #420, #421 and #422. Every changed content file is still `publicationStatus: review`.
2. GitHub CI on the exact heads. CI skips draft PRs, so mark each PR ready for review after your approval and let CI, including Visual QA, run.
3. Merge in order: #420, then #421, then #422.

The gaps above are not merge blockers: the site makes no claim it cannot support. Filling gaps 1 and 2 is the highest-value next step for interview conversion.

## Owner decisions, 2026-12-01

| Item | Decision | Implementation |
| --- | --- | --- |
| Account Intelligence | Move the employer field work into Work | The Rapid7 and Truffle Security field examples now sit in the GTM Strategy Work story (`#field-examples`). Account Intelligence is an independent signal-feed design with a link back to Work. |
| Product Release Intelligence | Present it as an independent design; remove Truffle, PRD and Gainsight references | "At Truffle I designed..." becomes "I designed the operating model on my own time"; vendor and PRD references are generalized. |
| `/connect/truffle` | Replace with an employer-neutral card to reuse at a new job | New `/connect/work` (noindex), blank until `lib/connect/employer.ts` names a company. `/connect/truffle` and its QR image redirect there. Truffle brand assets removed. |
| Tenure wording | "10+ years in enterprise sales, specialized in cybersecurity" | Hero and meta description name the domains from the career record: application, cloud, data, network and developer security, and threat intelligence. |

## Owner facts confirmed, 2026-12-01 (round 2)

| Item | Owner answer | Published as |
| --- | --- | --- |
| Truffle sales team support | Clarified by Kristen on 2026-12-09. She contributed to hiring, helped onboard teammates and coached peers as an individual contributor. | "Gave input on sales hires and helped onboard teammates across sales, solutions architecture, and customer success." |
| Forcepoint "Lead" | Coaching and 1:1s with AEs, and SDR training | "As team lead, held coaching 1:1s with AEs and helped train SDRs." |
| Das Keyboard "Manager" | Managed distributors and resellers | "Managed distributor and reseller relationships." Partner management, not direct reports. |
| Proof of size | Truffle deal sizes $50K to $600K ARR, average $125K | Experience (Truffle role), Enterprise Sales story outcome, the Closing stage, and the homepage Experience intro (range only). |
| Darktrace ramp | No measure | Stays as "onboarding resources for new reps". |
| Coaching at Truffle | SDRs, newer AEs and solution architects | Experience, People & Leadership story, coaching panel, homepage. |

The Player-coach note now reads: "No direct reports or ownership of a team forecast. Hiring input is not the same as owning hiring decisions." Tests allow only these approved dollar figures and still block attainment, rankings and management claims.

Remaining gaps: attainment or awards (optional), and negotiation, procurement and handoff examples.

## Anonymized deal, 2026-12-01

Owner-supplied and published on Work (Enterprise Sales, `#anonymized-deal`) and in the multithreading and expansion stages: Truffle Security; manufacturing; buying group of application security, product security, R&D and engineering; 3 to 6 months from first meeting to signature; won as a new customer, then expanded. No name, amount, terms or approach narrative added.

## Domains, buyers and the security–engineering bridge, 2026-12-01

Owner-supplied buyers: Rapid7 (CISO, SOC, threat intelligence), Darktrace (CISO, SOC, IT and network), Forcepoint (CISO, IT and network, data protection and compliance). Truffle buyers combine the career record (security, engineering, executive) with the anonymized deal (AppSec, product security, R&D, engineering). Industries: manufacturing, financial services, technology and SaaS.

Published: a "Domains and buyers" summary on Experience; "Translating technical proof into business impact" replaces the thin "Business case and value" stage on Work; a new "Bridging security and engineering" stage; one sentence in About's "How I work" intro.

## Late-stage selling and AI-assisted workflows, 2026-12-01

Owner confirmed:

- Security reviews, procurement and legal, negotiation and customer handoff, at Truffle Security and Forcepoint. Gap 8 above is closed.
- Built a mutual close plan template and a handoff brief.
- Uses AI at Truffle Security for account research and call prep, call notes to recaps and follow-ups, competitive research, and enablement drafts.

Changes:

- Work, Enterprise Sales: three new stage rows (Security review; Procurement, legal and negotiation; Customer handoff), each linking to its step in the close-to-handoff guide. `unpublishedAreas` is now empty.
- Work, GTM Strategy: new "AI-assisted selling workflows" row, credited to Truffle Security.
- Field Notes: new guide, AI in the Sales Cycle (`/field-notes/ai-in-the-sales-cycle`), labeled methodology. Four workflows, each with what AI does, what a person checks and what never goes in, plus team standards. Added to the Field Notes guides, sitemap and tests.
- Close-to-handoff guide: names where the work was done and links back to Work.

No outcomes, figures or customer details were added. Tool names are not published.

2026-12-02: owner added signal prioritization as a fifth AI-assisted workflow (Truffle Security) and confirmed the details: signals watched are security and engineering hiring and tech stack and GitHub changes; AI summarizes signals, ranks accounts and drafts outreach; the owner verifies each signal before acting, weekly. The other four workflows' "what I check" and "never goes in" wording is still awaiting owner confirmation.
