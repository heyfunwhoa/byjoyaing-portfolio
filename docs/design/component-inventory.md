# Component inventory

**Status:** Audit of `components/` on `main` at `e8880b3`, plus proposed page templates. Templates are not built by this note.  
**Date:** 2026-10-11  
**Wireframes:** [page-wireframes.md](page-wireframes.md)  
**Rule:** Reuse a component in this list before adding one. New components need a product reason and no new dependency by default.

## Page templates

Home and Field Notes use `EditorialThemeLabel` for visible People, Strategy and Systems labels. Work cards use the same theme-to-icon mapping with their existing titles. The About atlas directory and the Secret Scanning Atlas case study use `AtlasMark` with the reviewed light and dark SVGs in `public/brand/logos`.

Templates are compositions of the components below. Do not add a template component until two pages need the same structure.

| Template | Used by | Composition | Build note |
| --- | --- | --- | --- |
| T1 Preview | Home | Hero, three responsive role-proof cards, three-tile `EditorialBento`, one side quest, contact close | Sequence is [homepage-simplification.md](homepage-simplification.md) |
| T2 Collection index | Work, Field Notes, Side Quests | Hero with its matching treatment (Work text-first, Field Notes layers, Side Quests branching path), in-page collection links, one lead section, shorter following sections | Work's lead is Enterprise Sales |
| T3 Profile | About | Decorative orbit, origin, in-page section links, philosophy, capability orbit, career/education, toolkit, evidence links, compact interests, contact | Toolkit precedes the travel-led note; interest details use native disclosure with small Lucide symbols |
| T4 Utility | Contact | Headline, illustration, LinkedIn link, `InquiryForm` | An optional "What brings you here?" choice adds editable starter text. Incoming links preselect it. |
| T5 Article | Field Notes guides | Evidence label, title, body, related links | Optional contents only when the guide is long |
| T6 Case study | `/work/[slug]` | `work-story-template` or `build-story-template` by kind | Do not invent a third template |
| T7 Timeline | `/experience` | Role rows from `roles` | Not a primary nav template |
| T8 Directory | `/projects` | Filters plus `projects-directory` | Supporting. Side Quests is the introduction |

Artwork by template: Home retains its existing portrait and is outside this change. Work is text-first. Projects uses connected nodes; Field Notes uses stacked shapes; Side Quests uses a branching path. Experience uses a milestone path and Builder Academy uses an open book. About retains its transparent orbit. Connection cards retain portraits for recognition. Detail pages keep their existing explanatory visuals rather than new decorative header art.

About interest symbols: `app/about/page.tsx` reuses the installed `lucide-react` package for Plane (travel), Headphones (electronic music), Wrench (making and fixing), and Palette (creative exploration). The 20px static outlines use the existing muted token beside visible text inside the native disclosure. One wrapping column at every width, no icon focus stops, and `aria-hidden` / `focusable="false"` keep the symbols decorative. Unknown future interest IDs retain their text without an icon. No new dependency, CMS field, interaction, or motion. Lucide's [ISC license and retained MIT notices](https://lucide.dev/license) stay with the existing package. Scoped implementation; verification and release status are recorded in the adopting PR.

This inventory does not prescribe a rebuild. Names in the "Possible later role" column are the shared pieces the product plan may need. If an existing component already does the job, extend it.

## Editorial shell

| Component | What it does now | Possible later role | Action |
| --- | --- | --- | --- |
| `collection-breadcrumb.tsx` | Home / collection / title. Kind, not the `/work/` prefix, picks Work vs Side Quests. | Case-study and Field Notes trail | Implemented on `/work/[slug]` templates and Field Notes guides. |
| `page-main.tsx` | Page width and padding | Keep | Implemented |
| `site-header.tsx` | Six-item nav, mobile menu, Escape restores focus | Keep | Implemented. Closed panel is `hidden`. Open panel hangs from the header with `top-full`. While open, main, footer, and the skip link are `inert`. `/work/[slug]` is not marked active. |
| `mark.tsx` | `joy.` signature | Keep | Implemented |
| `editorial-section.tsx` | Section framing | Editorial section header | Partial. Prefer this over a new header component. |
| `editorial-bento.tsx` | Three links: Work, Field Notes, Side Quests | Editorial bento | Implemented. Work stays the large tile. Do not wrap every section in a bento. |
| `geometric-motif.tsx` | Decorative orbits and three nodes, `aria-hidden` | Geometric decoration | No public tile uses it now; `scene-art.tsx` replaced it on Home. The About capability card uses it only when the Recraft plate is off. The design lab may preview it. Static. Do not spin it. |
| `scene-art.tsx` | Decorative scene drawings from `public/brand/scene-art`, light and dark SVG pairs. Empty alt. | Scene drawing | Home `EditorialBento` tiles, Home “Let’s connect” (large screens only), and the Experience, Field Notes, Contact and Workshop headers. `onDark` keeps the dark drawing on the midnight Experience tile in both themes. Static. Rings and dots are decoration, not data. |
| `about-house.tsx` | Night house drawing with four toggle-button windows, a front-door link and decorative dogs. Words stay visible below the picture. Reduced motion removes the fade. | Scene drawing, interactive | About, Beyond work (proposed in a draft PR). |
| `orbit-artwork.tsx` | Decorative PNG from `public/brand/orbits`. Empty alt. | Orbit drawing | About uses the transparent file on ivory without a portrait. Transparent artwork also supports charcoal; the charcoal plate is shown in the Design Lab only. Not a control. |
| `orbit-portrait.tsx` | Transparent orbit around the shared portrait | Portrait framing | Retained in the Design Lab. About uses the orbit artwork without a portrait. The homepage keeps `CelestialFrame`. |
| `marginalia.tsx` | One short aside | Annotation | One per section at most. |
| `crop-frame.tsx` | Crop marks around either portrait | Avatar frame | Marks may ease outward. The shared portrait is `/brand/avatar/illustrated-portrait.png`; Home uses `/brand/avatar/home-portrait.webp`. |
| `kicker.tsx` | Small label | Eyebrow | Exists. Editorial pages often use `.editorial-eyebrow` instead. |
| `rail.tsx` | Supporting rail | Section divider or margin note | Exists. Confirm before a new divider. |

## Story and project presentation

| Component | What it does now | Possible later role | Action |
| --- | --- | --- | --- |
| `work-story-template.tsx` | Professional story: context, contribution, decisions, evidence, outcomes, lessons, caveat | Featured story / case study | Implemented for pages that opt in |
| `build-story-template.tsx` | Independent story: stage, problem, architecture, sources, limits | Project preview body | Implemented |
| `materials-invitation.tsx` | Invitation to related material | Keep | Implemented |
| `related-work.tsx` | Build invitation plus related cards | Related stories | Implemented |
| `project-card.tsx`, `project-row.tsx`, `project-previews.tsx` | Directory and homepage previews | Story card, project preview | Implemented. Do not add a second card system. |
| `project-status-pill.tsx`, `status-badge.tsx` | Status display | Project status, evidence label | Partial. Two status widgets exist. A later PR should pick one for public labels rather than add a third. |
| `projects-directory.tsx`, `projects-systems.tsx` | Filterable directory | Category filter | Implemented on `/projects`. Side Quests links here. |
| `case-study-contents.tsx` | Wrapping in-page links for long case studies; anchors can open native disclosure sections | Case-study contents navigation | Implemented on long `/work/*` detail pages. Keep labels matched to real section IDs. |
| `experience-timeline.tsx` | Career timeline, first two roles visible, earlier roles behind a button | Career timeline | Implemented on `/experience`. Visible roles keep every point and their related links. |
| `career-rail.tsx` | All seven roles, oldest to newest, from `roles`. Horizontal from 1024px, a vertical rail below. Line and dots are `aria-hidden`. | Career overview | Implemented on `/about`. `/experience` uses the detailed timeline directly to avoid repeating the same roles. Text only, no links. Static. |
| `editorial/case-band-steps.tsx` | All five professional story fields in source order, with supporting connections after the fields. One column on phone, two from 640px; evidence spans both columns. No nested disclosure. | Case-study layout | Draft PR #359 adapts the existing component inside `ProfessionalCaseStudy`; the outer Work card remains the single expansion. No invented Outcome step. Preview/release verification is pending. |
| `editorial-project-card.tsx` | Directory facts, status pill, one destination. Featured variant for the field practice. | Lab preview | On `/design-lab` only. Does not replace `project-card.tsx`. |
| `project-bento.tsx` | Responsive project gallery and empty state | Lab preview | Not the homepage `EditorialBento`. |
| `project-filter.tsx` | Kind and existing-category filters with `aria-pressed` | Lab preview | URL state stays on `/design-lab`. |

## Identity and image

| Component | What it does now | Action |
| --- | --- | --- |
| `brand-avatar.tsx` | Shared portrait is the default; Home passes `/brand/avatar/home-portrait.webp` explicitly. | Keep. Do not point at `/avatar-leader.webp` until that file is approved and committed. Collection index orbit studies are handled by `orbit-study-illustration.tsx`. |
| `celestial-frame.tsx` | Static orbit and nodes around the homepage portrait | Public use is the homepage hero. The design lab may preview it. `aria-hidden` geometry. No spin, no face motion. |
| `project-constellation.tsx` | Three linked projects plus a sentence for each edge | Public use is `/experience`. The design lab previews the same component. Not a live integration diagram. |
| `capability-orbit.tsx` | Enterprise selling at the center opens a short About panel; Strategist, Leader, and Builder are ARIA tabs with arrow, Home, and End keys. The selling panel offers a same-tab deeper dive to `/work#enterprise-sales`. Pillar panels show evidence tagged employer or independent, plus links. | Public use is `/about`. Each role is drawn as something on a deal table seen from above (`lib/deal-table-art.ts`): account map, coaching notes, tool in progress. CSS color and reveal transitions only, collapsed by reduced motion. No Motion package. Only Builder may link to Side Quests. |
| `crop-frame.tsx` | Corner crop frame | Keep |
| `tool-mark.tsx` | Small tool mark | Keep where already used |

## Case-specific and learning UI

These are page-local systems, not the editorial design system. Do not generalize them into site chrome.

`account-intelligence-case.tsx`, `account-intelligence-workflow.tsx`, `competitive-intelligence-case.tsx`, `competitive-intelligence-workflow.tsx`, `customer-feedback-case.tsx`, `customer-feedback-workflow.tsx`, `atlas-case.tsx`, `coverage.tsx`, `coverage-explorer.tsx`, `field-asset-case.tsx`, `sample-record.tsx`, `use-case-browser.tsx`, `tools-map.tsx`, `toolkit-logo-grid.tsx`, `field-notes/deal-journey.tsx`, `field-notes/stakeholder-playground.tsx`, `builder-guide.tsx`, `credential-risk-explorer.tsx`, `identity-journey-lab.tsx`, and `ai-academy/*`.

## Not built, and not approved to build yet

Academy navigation refinement in PR #238: `LearningPathPicker`, `LessonLibrary`, and `LessonOutline` are scoped compositions of the existing native disclosure, selector, search/empty-state, and in-page contents patterns. They share the existing lesson/path data and installed Lucide icons. See the November 8 KRU-178 record in [component-adoption.md](component-adoption.md) for responsive behavior, state boundaries, checks and rollback. Branch implementation is not a release claim.

| Requested name | Nearest existing piece | Decision for now |
| --- | --- | --- |
| EditorialHero | Homepage hero in `app/page.tsx` | Leave on the page until a second page needs it |
| ArticleLayout | Field note pages are custom | Specify before extracting |
| SourceFootnotes | Not a shared component | Add only with a real note |
| EvidenceLabel | Status pill plus prose caveats | Prefer the existing pill plus a sentence |
| CareerTimeline | `experience-timeline.tsx` | Reuse |

## Dependency rule

Tailwind v4, Next.js, and React are the UI stack. Do not add an animation package for editorial layout. The shadcn carousel primitive depends on `embla-carousel-react`. That package is installed with the primitive and is not used on a page. See the shadcn section below.

## shadcn/ui primitives

**Status:** Installed, not adopted on public pages.  
**Date:** 2026-10-11  
**Config:** `components.json` (`style: radix-nova`, Tailwind v4, CSS variables).  
**Base:** Radix, through the `radix-ui` package. Base UI was not selected.

`npx shadcn@latest init` rewrote `app/globals.css` to a neutral preset, a circular `--font-sans: var(--font-sans)`, a radius scale, and a base layer that painted the body with a flat background. Those edits were reverted. Ivory, charcoal, copper, sage, mist, and clay stay as they were. Geist Sans and Geist Mono stay on `next/font/google`. The radius scale was not adopted, because it would resize every existing `rounded-*` corner. There is no dark theme.

`--muted` remains the secondary text color `#4A504B`. shadcn's muted fill is sage (`bg-surface-sage`) inside the new primitives only. Primary maps to copper. Destructive maps to charcoal, because the brand guide has no error red. Focus stays the existing unlayered copper outline. Button, tab, accordion, dialog, and carousel controls use at least `min-h-11`. Enter and exit fades were removed so a later use does not start at opacity 0. `tw-animate-css` is not a dependency. Accordion height animation remains, and `prefers-reduced-motion` still clears animation names.

`TooltipProvider` wraps the root layout so a tooltip can be added later. It does not change page copy, navigation, or layout.

### Installed

| Primitive | File | Why it is here | Not a replacement for |
| --- | --- | --- | --- |
| Card | `components/ui/card.tsx` | Shared surface for a later composition | `project-card.tsx`, `editorial-bento.tsx` |
| Tabs | `components/ui/tabs.tsx` | Keyboard-selectable sections | In-page collection links |
| Tooltip | `components/ui/tooltip.tsx` | Short label on hover and focus | The CSS brand tooltip in the header |
| Hover Card | `components/ui/hover-card.tsx` | Preview on pointer and keyboard | Case-study pages |
| Avatar | `components/ui/avatar.tsx` | Generic image with a fallback | `brand-avatar.tsx`. The portrait stays `/brand/avatar/illustrated-portrait.png` |
| Sheet | `components/ui/sheet.tsx` | Focus-trapped side panel | The header menu |
| Dialog | `components/ui/dialog.tsx` | Focus-trapped modal | No public modal exists |
| Accordion | `components/ui/accordion.tsx` | Disclosure with a heading button | `experience-timeline.tsx` |
| Carousel | `components/ui/carousel.tsx` | One slide group with previous and next buttons | Editorial layout. Not used |
| Button | `components/ui/button.tsx` | Required by Dialog, Sheet, and Carousel | Page links and the header button |

### Custom components that stay

The editorial shell, story templates, status pills, brand avatar, celestial frame, and case-specific learning UI in the tables above are unchanged. Public pages do not import `components/ui`. Do not point a public page at `components/ui` until a reviewed change names the page and the primitive. The shipped `/design-lab` page is the editorial workshop and does not import these primitives.

### Recommended later, not installed

| Piece | Source | Why it waits |
| --- | --- | --- |
| Case-study breadcrumb | Official shadcn breadcrumb, or a small local component | Home / Work or Side Quests / title, using `kind`. Specify before building. |
| One status widget | Existing `StatusBadge` or `ProjectStatusPill` | Two widgets already exist. Do not add shadcn Badge as a third. |
| Separator | Official shadcn separator | `.editorial-rule` already draws the divider. |
| Community registries | [Directory](https://ui.shadcn.com/docs/directory) | `@keyline` and `@magicui` are both configured. `@magicui` is Bento Grid only. |

### Magic UI and Lifeline

**Status:** Installed for the lab. Public pages do not import them. The primitive preview is not mounted on the shipped `/design-lab` page.
**Date:** 2026-10-11

| Piece | Where it lives | How it was added | Where it renders |
| --- | --- | --- | --- |
| Bento Grid | `components/ui/bento-grid.tsx` | `npx shadcn@latest add @magicui/bento-grid`. The existing button was not overwritten. `@radix-ui/react-icons` is the registry dependency. | `components/design-lab/demos.tsx` only |
| Lifeline | `components/lifeline/` and `lib/lifeline-data.ts` | `npx shadcn@latest add https://evilrabbit.com/r/lifeline.json`. No `app/lifeline/page.tsx`. | `components/design-lab/demos.tsx` only, `mode="embed"` |

`defineLifeline` fills every year from a birth year. The prototype does not call it. Markers come from the published `roles` list. The sticky column reads Co. and Year. `birthYear` is `0` and is not displayed, because every marker sets `age` to a company abbreviation. `experience-timeline.tsx` is unchanged.

`components/lifeline` is the copied registry. ESLint turns off the React hook rules that this upstream code does not satisfy, and only in that folder. The `geist` package was removed after install. The timeline uses `--font-geist-sans` from `next/font/google`. `next-themes` stays because the fireworks provider imports `useTheme`. The lab does not mount `ThemeProvider`, so the document theme is unchanged, and the prototype includes no fireworks effect. Reduced motion sets marker and label opacity to 1 and clears the rail scale, so a cleared animation cannot leave the timeline invisible.

React Bits is not installed. It is not required for this prototype.

### Community registries reviewed

The directory listed 434 registries on 2026-10-11 (350 healthy, 44 degraded, 38 unavailable, 2 observing). `@keyline` stays from main. `@magicui` is configured for Bento Grid only.

| Registry | Directory status | Review | Decision |
| --- | --- | --- | --- |
| `@magicui` | Healthy, 250 items | Orbiting Circles and the Motion-based set stay out. Bento Grid has no `motion` dependency. | Bento Grid only, inside the lab demo component. |
| `@motion-primitives` | Healthy, 33 items | `text-effect` depends on `motion` and includes fade presets. | Do not install. |
| `@aceternity` | Degraded, score 84 | Motion for React, marketing effects. | Do not install. |
| `@animate-ui` | Healthy, 580 items | Animated primitives. A second motion system. | Do not install. |
| `@cult-ui` | Healthy, score 89 | Framer Motion. | Do not install. |
| `@react-bits` | Healthy, 860 items | Animated set. Confirm the Commons Clause rider on the file before any future copy. | Do not install. |
| `@diceui` | Healthy, 246 items | Sample item depends on `@base-ui/react`. This project uses Radix. | Do not install. |
| `@ai-elements` | Degraded, score 94 | Chat and message UI. This site has no assistant surface. | Do not install. |
| `@kibo-ui` | Healthy, 41 items | Composable extras. The index URL returned an error during this review, so the files were not read. | Do not install until a named component is reviewed. |
| `@keyline` | Healthy, MIT icons | Stroke icons shipped on main in #57 and live in `components/icons`. Local change (December 2026): default stroke is 1.8, not the registry's 2, to match the brand guide's icon vocabulary. Re-apply after any registry update. | Keep the registry. Do not add more Keyline components here. |
| `@logoforge` | Healthy | Logo artwork. Trademarks stay with their owners. Registry registration is a separate pull request. | Do not install logo components. |
| `@spectrumui` | Healthy, 315 items | Another visual language, with its own motion. The MCP server is a separate pull request. | Do not install components. |
| Block and theme registries (`@shadcnblocks`, `@shadcn-studio`, and similar) | Mixed, several degraded | Full pages and themes would restyle the editorial site. | Do not install. |

### Scoped stakeholder-map adoption pilot

`/field-notes/multithreading` uses Button and Card adoption through `components/stakeholder-map/stakeholder-node.tsx` and `stakeholder-detail.tsx`. The desktop relationship graph adapts the MIT-licensed `@xyflow/react` 12.12.0 package; phone/tablet retain grouped native buttons. The map composition also appears in local Design Lab and Storybook. This is scoped to the named map; other public primitive or graph-library imports still require their own review. See [stakeholder-map-library.md](stakeholder-map-library.md).


## About workflow toolkit · PR #112

`components/toolkit-explorer.tsx` is a scoped adoption of existing `ui/tabs`, `ui/button`, and Radix Collapsible from the installed `radix-ui` package. No new dependencies or global UI exemption. The adoption allowlist in `lib/shadcn-setup.test.ts` names this wrapper only.

Five workflow summaries lead into a short example, a related Work or learning link, and expandable categories of supporting tools such as pipeline review, partner mapping and call coaching. Revenue execution opens first. Tool labels distinguish field experience, this site’s stack, personal workflows and learning. Existing tools and usage notes are preserved; multi-purpose tools appear under a primary purpose.

Tabs provide arrow-key navigation; disclosures use an explicit button and expanded state. Panel entry (180ms), expansion (220ms), collapse (160ms), and chevron rotation honor reduced motion. Nothing auto-advances. Existing legacy anchors remain available.

Local build/typecheck, lint and unit/content checks are recorded in the PR. Browser responsive, keyboard, screen-reader and motion verification remain outstanding; this note does not claim a live release.


### Mobile adaptation

Below 640px, one labeled native selector replaces the five summary tabs. A visible position indicator and full workflow heading preserve orientation. Short option labels fit narrow screens; the selector uses 16px text and a 48px minimum height. Desktop tabs and mobile selection share state without duplicating the workflow panel. The mobile approach steps use a compact numbered list; tools remain collapsed and open into a readable single-column grid. Main example text and product links use 16px on phones. No autoplay, hover-only details, sticky overlays or sideways page scrolling is introduced by this design.

Implementation checks do not prove rendered usability. Verify 320/375/390/430px, portrait/landscape, 200% zoom, native selection, focus, screen-reader labels and reduced motion before calling mobile QA complete.


### Proposed Work bento adoption — follow-up to PR #120

`components/work-explorer.tsx` consumes the local `BentoGrid` and installed Radix Collapsible on `/work`, replacing the overview carousel and repeated story sections. This supersedes the historical lab-only bento statement for this single destination when merged. `BentoCard` and Lifeline remain under their existing restrictions. See component-adoption.md for references, motion, responsive behavior and pending browser validation.

### Context navigation extension (proposed, 2026-10-13)

`CollectionBreadcrumb` remains the shared public pattern. `AcademyBreadcrumb` composes it for lessons and Playground labs; capability details and the storytelling guide now adopt the same pattern. See the context-navigation record in [component-adoption.md](component-adoption.md). This is branch implementation, not a claim of deployment.

### Guided request mission (draft on merged Academy foundation #130)

`components/academy/mission-layout.tsx` composes local Understand / See / Try / Explain steps with heading focus and unlocked reading. `follow-one-click.tsx` provides the fictional request walkthrough, feedback and activity-scoped resume. Storybook: Academy / Follow one click / Pilot. Mounted at `/builder-academy/journeys/follow-one-click` in this branch, discovered through the shared resource/practice metadata; not yet a deployed-feature claim. Reuses `AcademyBreadcrumb`, native disclosures and existing tokens; adds no dependencies. See [pilot ownership and progress contract](follow-one-click-pilot.md).

## Game-like compositions (November 6, 2026; local prototype)

`GamefulWorkbench` in `/design-lab` composes the existing BentoGrid/Card/status patterns and directory, plus the installed React Flow and existing lesson/path catalogs. It adds a portable synthetic MissionWorkspace with explicit self-review and invalidation on edit. Public pages are unchanged; production still returns 404 for Design Lab. See [gameful-adoption.md](gameful-adoption.md) for all eight source decisions, remaining engine/asset candidates, state behavior and rollback.

### Branching practice, quiz and hex-map pilots (draft)

`DiscoveryPilot` lazy-loads the InkJS conversation; `LearningChallenge` uses react-quiz-component's headless hook and a native HTML/CSS hex selector with equivalent labeled path controls. The unmaintained react-hexgrid dependency was removed; see [dependency review](gameful-dependency-review-2026-11-07.md). Local GamefulWorkbench only; GTM OS #116 owns the discovery consumer. See gameful-adoption.md for pinned versions, dependency rationale, license notices, boundaries, tests and rollback. Not approved public components.


### Frontend lesson enrichment (PR #238 preview)

`FrontendLesson` composes embedded `MissionLayout` (Understand / See / Try / Explain), `FrontendExample` (local Radix Tabs) and `FrontendGlossary` (local Radix Sheet). One existing lesson, existing content, no dependency or curriculum expansion. Exact public import exceptions are scoped to the two new wrappers. [Adoption and verification](../academy/FRONTEND-PILOT.md) include state retention, contained scroll, keyboard and modal behavior. Owner/learner acceptance remains open; this entry does not claim production release.
