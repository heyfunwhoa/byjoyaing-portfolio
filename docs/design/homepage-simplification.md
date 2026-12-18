# Homepage simplification

**Status:** Implementation reference, with the hiring-evidence refinement proposed in draft PR #359 / KRU-364. Home and About copy, wayfinding, and page-flow review guidance were merged in [PR #219](https://github.com/heyfunwhoa/byjoyaing-portfolio/pull/219).  
**Updated:** 2026-12-17 (Phase 1 proposal, pending review)
**Source:** `app/page.tsx`, `content/home/page.json`, and `components/editorial-bento.tsx`.  
**Brand:** [canonical brand guidelines](../brand/brand-guidelines.md).

The homepage is an editorial cover. It introduces Kristen Aing, shows selected professional credibility, and helps a reader choose Work, About, Field Notes, Side Quests, or Contact. The destination pages provide the depth.

Positioning stays **Revenue & GTM Leader · Hands-on Operator**. The philosophy is **People first. Problem-driven. Systems-minded.** The signature, Geist typography, existing palette, approved homepage portrait, and primary navigation stay consistent (four items during the December 2026 staged release; Projects is in the footer and Work is merged into Experience).

## 1. Each area has one job

| Area | Its job | Reader question | Next step |
| --- | --- | --- | --- |
| Home | Introduce Kristen and point visitors toward the strongest work | Who is Kristen, and which work should I open first? | Explore Experience. About, Field Notes, Side Quests, or Contact when that is the question. |
| About | Explain background, approach, values, and interests | What shaped the approach, and what matters besides the résumé? | Relevant professional work or writing, then a conversation. |
| Experience | Show professional contributions in selling, coaching and GTM, then employers, titles, dates and responsibilities (absorbed `/work`, Dec 2026) | What has Kristen done in the field, and where? | A story or case study, Field Notes, or Contact. |
| Field Notes | Share practical thinking and useful frameworks | How does she approach a selling or coaching problem? | Practice or coach the same discovery call, read Notes from the field, then browse sales guides and the Playbook Library. Links to Work, Side Quests and Contact close the index. |
| Side Quests | Introduce independent projects and learning experiences | What has she built or studied on her own? | One project, or Builder Academy for the deeper lesson. |
| Project pages | Explain a problem, show the contribution, and offer one useful example | What was hard, what did she do, and what can I try? | The example, then a **Next step** block: the field work behind the build (from the capability mapping in `lib/capabilities.ts`) and Ask about this build (`/contact?reason=project`). |
| Builder Academy | Hold the deeper learning experience, reached through Side Quests | Where do I practice the idea? | A lesson or lab, then back to Side Quests. |
| Contact | Make a conversation easy | How do I reach Kristen? | Send a message through the form or reach out on LinkedIn. Links can pass `?reason=role`, `project` or `connect` (allowlisted in `lib/contact-reasons.ts`), which starts the message; anything else leaves it blank. |

Home and About still differ. Repeat the name, enterprise cybersecurity context, positioning, and philosophy where needed for direct visitors. Home states the philosophy; About explains how it shows up in practice. Keep the expanded education, toolkit, writing excerpts, and personal interests on About. Home leads with the manufacturing win and adopted playbooks. Experience owns the full career timeline.

Visuals support these roles: Home uses the dark editorial hero; About keeps a quieter page-themed introduction. Both reuse the same approved illustrated portrait and static celestial frame, placed beside the headline on phones and beside the introduction on wider screens. They share a visual identity while giving the reader different information.

## 2. Current Home sequence

Revised December 2026 for hiring clarity. A reader should know within 30 seconds that Kristen is an experienced enterprise cybersecurity seller who owns complex opportunities herself, coaches sellers and helps build repeatable sales practices without listing role availability.

1. **Hero:** eyebrow "Enterprise Cybersecurity Sales & GTM Leadership", canonical headline, philosophy line, a body naming title, tenure and what she does, portrait and caption. Explore Experience is the primary action; About me is secondary.
2. **Professional evidence.** Three compact outcome links introduce the anonymized manufacturing win and expansion, SDR promotion after coaching, and playbooks adopted by field teams. Each opens its existing story on Experience. This is a slimmer alternative to the former From the field section removed in PR #500; no case-study content is duplicated.
3. **Beyond the case studies.** The destination bento links to Work, Field Notes and Side Quests.
4. **Independent research & resources.** Stack Atlas and Secret Scanning Atlas are equally visible after professional evidence. During the staged release both show a "Coming soon" tag instead of a link.
5. **A note.** A general professional invitation, one personal detail and links to Contact and About.

Every professional statement on Home comes from the published career record, Work stories or owner-supplied `lib/work/anonymized-deal.ts`. Claims the audit marks "requires confirmation" (for example the Darktrace ramp outcome) are not used on Home. There is no separate competitive field-practice section on Home. The full career history belongs on Experience, and practical guide detail belongs in Field Notes.

## 3. Entry and destination map

| Entry on Home | Destination and purpose |
| --- | --- |
| Explore Experience | `/experience`: professional stories, operating approach and career timeline |
| About Me | `/about`: background, working approach and personal context |
| About me | `/about` for background and approach |
| Selected work links | Relevant story on Experience (`/experience#enterprise-sales`, `#people-leadership`, `#gtm-strategy`) |
| Field Notes tile | `/field-notes`: practical guides and frameworks |
| Side Quests tile | `/side-quests`: independent projects, then Builder Academy for the deeper learning experience |
| Secret Scanning Atlas sample | `/work/detector-coverage-atlas`: the existing case-study route, labeled as an independent project |
| Get in touch | `/contact`: the conversation and contact options |

On About, the on-page links follow the section order and include **Work & writing**. **The atlases** (`/about#atlases`) is where the atlas sites' "by Kristen Aing" credits land: what each atlas is, then Professional experience and Side Quests. During the staged release the atlases show "Coming soon" with no links. The capability and career sections offer professional evidence paths. The writing section links to two illustrative guides and the Field Notes index. About opens with Kristen’s enterprise cybersecurity, coaching and GTM background, then explains how advertising shaped her approach and the broader sales and team ownership she wants next. Experience groups buyers and security domains under each employer in one timeline. The compact personal section comes near the end, followed by Start a conversation.

The three Home tiles use a destination label and one descriptive link. Experience opens with commercial context and three outcome-led stories, followed by the existing player-coach section (illustrative exercises and explicitly proposed operating responsibilities), then the timeline (the only per-employer list). Projects puts directory filters and results before the GTM Revenue OS feature. Builder Academy opens on the catalog and shows the full lesson when a learner starts, resumes or follows a lesson link.

Visitors can enter on any page. Preserve clear onward and return paths without requiring everyone to follow the same tour.

## 4. Review pages in context

For every portfolio page review:

1. State the reader question, expected entry point and useful next step.
2. Compare the opening and depth with Home, About and the relevant destination pages.
3. Keep necessary identity and navigation repetition. Add supporting detail that belongs to this page.
4. Check the order of context, professional evidence, optional independent work, supporting tools and personal material.
5. Keep actions tied to the content they help the reader inspect. Check both onward and return links.
6. Review the actual rendered reading order, wrapping, headings, keyboard focus and responsive navigation.
7. Update the documented sequence when an approved flow changes. Record the exact preview and verification limits in the PR.

The canonical brand guide owns positioning and evidence rules. This note explains the Home/About composition and review practice; it does not create a competing brand definition.

## 5. Responsive composition and reuse

Home keeps the same DOM order on phone, tablet and desktop. Hero actions stack below 420px and sit together when space permits. The portrait and text remain within their existing responsive containers.

The three evidence links stack on phones and sit side by side from 768px. Experience keeps its decorative orbit artwork on tablet and desktop, omitting it below 768px to bring professional evidence closer to the opening. The bento keeps Experience before Field Notes and Side Quests. About's on-page links wrap naturally; all destinations remain native links with existing target sizes, focus treatment and scroll offsets.

Reuse `PageMain`, `BrandAvatar`, `CelestialFrame`, `EditorialBento`, `Marginalia`, existing role/project data and site tokens. The page-flow refinement adds no dependency, global navigation item, motion or new interaction system.

Use the existing CI and production-browser checks. Verify actual links and the changed content in preview. Viewport reflow checks do not establish manual browser zoom, real-device or screen-reader coverage; record those separately.

Historical migration decisions remain in Git history. Current source and the reviewed PR establish implementation state; an old branch name or design note does not establish that a change is pending or shipped.

