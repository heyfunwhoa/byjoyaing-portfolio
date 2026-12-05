# Information architecture and navigation, December 2026

**Status:** implemented on branch `feat/ia-navigation-pass`, review pending. Builds on the homepage revision (PR #420) and the Work revision (PR #421).
**Supersedes:** the sitemap in [information-architecture.md](information-architecture.md), which is a historical workshop record.
**Canonical rules:** [brand guidelines §5](../brand/brand-guidelines.md#5-information-architecture).

## Hiring journeys this pass optimizes

| Reader | What they need first | Shortest path after this pass |
| --- | --- | --- |
| Founder or Head of Sales evaluating a Founding AE or sales leader | Can she sell, and can she help build the team? | Home → Work (Player-coach section, People & Leadership, GTM) → Field Notes: Build the Motion → Contact |
| Strategic Enterprise AE hiring manager | Hands-on enterprise selling evidence | Home → Work (Enterprise Sales, stage by stage) → Experience → Contact |
| Recruiter qualifying background | Employers, titles, dates, focus | Header → Experience (one click from any page) → Contact |

## Page purposes

| Page | Purpose | Primary next step |
| --- | --- | --- |
| Home | Professional identity and value | Work or Experience (hero actions) |
| About | Personality, background, values, working philosophy | Work, Experience or Contact |
| Experience | Career timeline: employers, titles, dates, responsibilities | Work, Field Notes or Contact ("Where to go next") |
| Work | Verified professional contributions | Experience, Field Notes methods, Contact |
| Field Notes | Methodology, educational resources, illustrative examples | Matching Work story, Contact |
| Side Quests | Independent personal projects | One project, the full directory, Builder Academy |
| Side Quests › All side quests (`/projects`) | Full searchable directory of side quests | A project page |
| Side Quests › Capabilities (`/capabilities`) | Side quests grouped by skill, each with a link to related Work | A project page or Work |
| Builder Academy | Ongoing technical learning | A lesson, then back to Side Quests |
| Contact | Professional contact | Send a message |

## Navigation map: before

```text
Header:  [Kristen Aing → /]  Home · About · Work · Field Notes · Side Quests · Contact
Footer:  About · Work · Experience · Field Notes · Side Quests · Contact

/                          (Home)
/about                     About: Cybersecurity Sales & GTM
/work                      "People. Strategy. Systems."
  ├─ /experience           breadcrumb Home › Work › Experience; header lights Work
  │    └─ Truffle role links to two side quests, unlabeled
  │    └─ "Explore related builds": side-quest list + constellation
  ├─ /capabilities/*       breadcrumb Home › Work › Capabilities; mostly side quests
  └─ /work/competitive-intelligence-engine
/field-notes/*
/side-quests               "Curiosity, put to work."; repeats the GTM system map
  ├─ /projects             "Projects"; same projects, second index, same map
  │    └─ /work/[side-quest]   breadcrumb … › Projects › title
  └─ /builder-academy/*
/contact
```

Problems found:

1. Experience, the page recruiters need most, had no header link and was filed under Work.
2. Experience linked personal projects under an employer role without saying they were independent, and ended with a second side-quest directory.
3. Capabilities was filed under Work but mostly lists side quests.
4. Projects and Side Quests were two indexes of the same items, both with the GTM system map, and "Projects" did not say these were personal builds.
5. Vague labels: Work's H1 ("People. Strategy. Systems."), Experience's H1 and "sales-lead coaching" description, About's title, the "Builds" and "Related field systems" headings.
6. Work ended on a Side Quests link rather than a contact step.

The crawl of the local production build found no broken internal links or missing anchors (51 pages, 465 links in page content). The one flagged URL is a real downloadable worksheet in `public/`.

## Navigation map: after

```text
Header:  [Kristen Aing, home → /]  About · Experience · Work · Field Notes · Side Quests · Contact
Footer:  About · Experience · Work · Field Notes · Side Quests · Builder Academy · Contact

/                          Home: hero actions Explore Work, View Experience
/about                     About: Background, Values & Approach
/experience                Experience: Career Timeline; top-level, no breadcrumb (like other header destinations)
     └─ employer links point to Work only; "Where to go next": Work, Field Notes, Contact
/work                      Work: Enterprise Sales, Coaching & GTM; links to Experience up front
  ├─ #enterprise-sales, #people-leadership, #gtm-strategy, #player-coach
  ├─ /work/competitive-intelligence-engine
  └─ Next steps: Get in touch, Side Quests
/field-notes/*             (unchanged structure)
/side-quests               Side Quests: Projects and Builds
  ├─ /projects             All Side Quests: Project Directory (keeps the GTM system map)
  │    └─ /work/[side-quest]   breadcrumb Home › Side Quests › All side quests › title
  ├─ /capabilities/*       Capabilities: Side Quests by Skill; breadcrumb under Side Quests
  └─ /builder-academy/*
/contact
```

## Changes

| Area | Change | Files |
| --- | --- | --- |
| Header | Experience replaces Home; the name link carries the accessible name "Kristen Aing, home". Still six items. | `lib/site-nav.ts`, `components/site-header.tsx` |
| Active state | `/experience` lights Experience; `/capabilities/*` lights Side Quests | `lib/site-nav.ts` |
| Footer | Same order as the header, plus Builder Academy | `app/layout.tsx` |
| Experience | No breadcrumb, matching the other header destinations; H1 "Enterprise security sales, role by role."; title and description name the employers; employer links point only to Work; side-quest list and constellation replaced by "Where to go next" | `app/experience/page.tsx` |
| Work | Title "Work: Enterprise Sales, Coaching & GTM"; H1 "Enterprise selling, coaching and GTM work."; intro links to Experience; "Related field systems" → "More professional evidence"; ends with Get in touch | `app/work/page.tsx` |
| About | Title "About: Background, Values & Approach"; description states the page's purpose | `app/about/page.tsx`, `content/about/page.json` |
| Side Quests | Title "Side Quests: Projects and Builds"; intro says these are built on her own time, not employer deployments, and links to Work; duplicate GTM system map removed; adds "Browse side quests by skill" | `app/side-quests/page.tsx` |
| Projects | Title "All Side Quests: Project Directory"; H1 "Every side quest, in one directory."; crumb label "All side quests" everywhere | `app/projects/page.tsx`, `lib/collection-trail.ts`, `components/work-case-breadcrumb.tsx`, `components/project-case-navigation.tsx`, `components/featured-side-quest-strip.tsx` |
| Capabilities | Under Side Quests in breadcrumb and nav; title and intro say it groups side quests by skill | `app/capabilities/page.tsx`, `app/capabilities/[slug]/page.tsx` |
| Field Notes | "Sales Coaching & Onboarding" title case | `app/field-notes/sales-coaching/page.tsx` |

## Routes and redirects

No route was renamed or removed, so no redirect is needed. Existing redirects (`/approach`, `/ai-academy/*`, `/builder-guide`) are unchanged. `/resume` stays a 404, per the earlier owner decision to keep resume requests off the site. Projects and Capabilities were kept as routes (ADR 0003) and reparented, not merged into Work.

## Not changed, and why

- About's H1 "Strategist. Leader. Builder." is the approved About hero in the brand guide.
- Side Quests' H1 "Curiosity, put to work." keeps its personality; the eyebrow, title and intro now carry the description.
- Builder Academy stays reached through Side Quests and the footer, not the header, to keep the header at six items.
- The discovery notebook is a standalone HTML page with its own title format and no breadcrumb. It is linked from Field Notes and left as is.
- Account Intelligence and Truffle Camp copy issues from the evidence audit wait for owner answers.
