# Component adoption

## Portfolio navigation and feedback cues (proposed)

Side Quests pairs Lucide file, play and external-link icons with destination-specific actions. Interactive cards jump to the existing guided example disclosure. Academy reuses its path order, named lesson navigation and session review state. The practice mission uses a check for its existing passed-check result. Experience reuses its timeline rail and applies role, company and dates in the same order. Contact keeps its existing live status region and pairs the written result with a success or error icon. All status and action icons are supplementary to visible text.

## Work story cues (proposed)

Work reuses its three Radix disclosure cards and existing Lucide symbols. Each card uses one evidence label. The expanded story uses the existing responsibility text under My role and the existing evidence under What changed. The section remains in the same reading order and uses the existing evidence panel. Card labels wrap on phones, and the keyboard disclosure and return focus use the existing controls. Verification and preview are recorded in the adopting PR.

## Field Notes and the Playbook Library (November 29, 2026, proposed)

The Field Notes hub keeps three guide cards, two reading links and the walkthrough request. Its two collection links lead to one library. The library reuses the shared breadcrumb, sticky section navigation and native outline disclosure. Each of the 15 original records supplies its own title, purpose, steps and public work references. Its fragment link opens the outline directly. Old hub bookmarks forward to the library and expose an ordinary link when scripting is disabled. These changes supersede the earlier compact/full split and the sticky menu on the Field Notes hub.

The guide cards pair existing Lucide outline icons with visible task labels. The library derives collection counts from the playbook records and shows the active section in the shared sticky navigation, including the collapsed mobile menu. Expanded native disclosures use a copper border and present Before, During and After in an ordered vertical sequence.

## Portfolio usability and keyboard access (November 29, 2026, proposed)

- Work keeps the Radix disclosure and its full-card click area. A heading now introduces each story, and a single named button announces its action. Featured Field Notes cards use a heading link with a stretched click area.
- Field Notes and About reuse `OnThisPage`. Below 640px a native disclosure lists the section links. Enter activates the anchor and moves focus to the destination. Escape returns focus to the disclosure. Wider layouts keep the sticky link row. Case studies keep their existing navigation.
- Builder Academy places the tab-panel role on a wrapper around the named lesson article. Contact shows its existing limits and keeps validation feedback next to the field, using the same validation rules as the endpoint.
- The changes use existing portfolio tokens, interactions and dependencies. Browser checks cover responsive layouts, keyboard focus and reduced motion. Native screen-reader speech remains a separate manual check.


## Sales and marketing outlines in Field Notes (November 2026, proposed)

- Owner: portfolio maintainer. Destinations: `/field-notes#sales-playbooks` and `/field-notes#marketing-playbooks`.
- Reuse: the existing Field Notes card grid and native `details`/`summary` pattern, catalog `disclosure`. Keep purpose and connected-project contribution/link visible; expand only supporting outline fields. Both collections reuse the extracted `components/field-notes/playbook-outlines.tsx`. Source names and project destinations resolve through existing registries. No dependency, animation or third-party source added.
- Composition: one column below 768px, two above; expanded cards keep natural document height and source order. Existing tokens and `min-h-11` controls remain. Each summary has a distinct accessible name and explicit focus outline.
- Keyboard: native Enter/Space activation and Tab order. No dialog, focus trap or escape/return-focus contract. No new motion; disclosures also work without client JavaScript. Loading/error/permission states are not applicable to authored public content.
- Status: implemented on the proposed branch, pending publication review. Browser/build evidence and manual-review limits belong in the PR. See [editorial scope and acceptance](../product/marketing-playbook-outlines.md).
- Rollback: revert this focused PR. Existing guides and routes remain independent; the former topic-only list is restored by the revert.

**Status:** Decision record for the celestial editorial pass.  
**Date:** 2026-10-11  
**Branch base:** `main` at `4a491b6`. The editorial redesign is already merged. This pass does not revive `feat/editorial-portfolio-experience`.  
**Typography:** [ADR 0001](../decisions/0001-preserve-geist-typography.md)

No new runtime dependency. Geist Sans and Geist Mono stay loaded through `next/font/google` in `app/layout.tsx`.

## About education credentials and page-entry motion (November 2026, proposed)

- Owner: portfolio maintainer. Destination: `/about#career-progression` (education), plus entry motion on `/about`, `/work`, `/experience`, `/projects`, `/capabilities/[slug]` and `/work/[slug]` case sections.
- Source: shadcn/ui `item` and `badge`, new-york-v4 registry, pinned commit `0e5b2e6` (MIT, Copyright (c) 2023 shadcn). Copied to `components/ui/item.tsx` and `components/ui/badge.tsx` with the license notice in each file. The CLI could not reach the registry from the build sandbox, so files were copied from the pinned GitHub source. `ItemSeparator` dropped (no Separator primitive installed); copper hover fill removed from linked items. No new package.
- Decision: adapt. Public use is scoped to `components/education-credentials.tsx`, recorded in `lib/shadcn-setup.test.ts`. Degrees and certifications render as separate `role="list"` groups; logos sit in a uniform framed tile; status/level words from the editable Keystatic list (In progress, Foundational) become a badge, and every other authored line stays as visible text.
- Composition: one column below 768px, two from 768px. Decorative marks keep `alt=""`; credential text carries the meaning.
- Motion: reuses existing `.rise-in` (staggered via `riseIndex`), `.section-enter` and `.card-lift`. No new keyframes or timing tokens. Applied to About sections and cards, Work related/demo cards, Experience role entries, Projects directory/systems sections, capability related-project cards (with `.card-lift`) and Work case-study sections. Left still on purpose: page heroes, Contact (single hero + form), anything inside a `details` disclosure (AI Academy resources, Experience related systems), Design Lab and `/prototype`. The About orbit already animates its own panel changes. All gated by `prefers-reduced-motion: no-preference`; the global reduce rule removes it.
- Keyboard: no new interactive controls. Card lift on Work cards follows existing hover/focus-within behavior.
- Follow-up in the same PR: `Item` also adopted for `/experience` earlier-career roles (as `li` via `asChild`, existing per-role disclosure kept) and `/capabilities/[slug]` related-project cards (header/content/footer; card title corrected to h3 under the section h2; link gains the existing `.nudge-link` arrow and a screen-reader project name). `.card-lift` added to whole-card links: Side Quests "more" links, About orbit evidence links and case-study previous/next. Design Lab-only cards (`EditorialProjectCard`, `ProjectCard`) left unchanged.
- Visual pass (later PR): sections stop sharing one boxed-card look. Experience earlier-career roles become a divided list with a years column (no `Item`, removed from the scope list). Education degrees render open, without boxes; certifications sit together on one `--surface-sage` panel. Capability project cards stay boxed because they are links: the whole card is clickable via the link's `::after`, with hairline-divided label, body and footer rows and a copper rule on the "I built…" line.
- Rollback: revert the PR. The old inline education list returns from `app/about/page.tsx`.

## Standards already in the site

| Concern        | Rule                                                                                                                                                                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spacing        | Page column is `max-w-5xl` with `px-5` / `sm:px-8`. Section rhythm is `py-12` / `sm:py-16`. Controls that are tapped use `min-h-11` or `min-h-12`.                                           |
| Type           | Geist Sans for display and body. Geist Mono for technical metadata only. Sizes stay on the ADR 0001 table.                                                                                   |
| Focus          | `:focus-visible` is a 2px copper ring with 3px offset (`--ring`). Do not remove it for a custom glow.                                                                                        |
| Motion         | CSS-only and utility-focused. The existing `.section-enter` remains; navigation adds a short mobile menu reveal, active-link underline and sticky-scroll shadow. Nothing moves continuously. |
| Reduced motion | `prefers-reduced-motion: reduce` sets `animation-name: none` and collapses transition duration. New motion has to remain readable when that rule fires.                                      |
| Color          | Ivory, charcoal, copper, sage, mist, clay. Geometry uses the existing sage and warm paper tones.                                                                                             |

## Adopted as ideas, built here

| Source                    | What was taken                                         | What shipped                                                                     |
| ------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Vercel Geist and v0       | Density, a calm grid, and the font already in the repo | No `@vercel/geist` package and no v0 template. Layout stays the editorial cover. |
| Magic UI Orbiting Circles | Concentric rings and a few nodes as a metaphor         | `CelestialFrame` and `GeometricMotif` are static SVG and CSS. They do not orbit. |
| Existing bento            | Work as the large tile                                 | Same three tiles, same DOM order. A copper rule and three nodes mark Work.       |

## Customized

| Piece                       | Change                                                                                                                                                                                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `site-header.tsx`           | Mobile menu still hangs at `absolute top-full` with backdrop, Escape, focus return, inert background and scroll lock. The closed panel uses `hidden lg:flex` to align links and profile icons on desktop. Motion remains CSS-only and honors reduced motion. |
| `experience-timeline.tsx`   | Used on `/experience`. The first two roles stay open with every evidence point and the existing related links. Earlier roles open from a button.                                                                                                             |
| `project-constellation.tsx` | Three existing projects. Each edge has a visible sentence. Revenue OS studies are not on the diagram.                                                                                                                                                        |

## Rejected

| Source                                                       | License checked                                                                                                           | Why it stays out                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Instrument Serif                                             | Font license is not the blocker                                                                                           | [ADR 0001](../decisions/0001-preserve-geist-typography.md) forbids a new family. A prompt that names Instrument Serif does not override that decision.                                                                                                                                  |
| shadcn/ui                                                    | MIT                                                                                                                       | Accessible primitives are useful later. This pass does not need a dialog, form, or Radix dependency. The menu uses `inert` and a button. A later setup installs the primitives without replacing this menu. See the shadcn section of [component-inventory.md](component-inventory.md). |
| Magic UI Orbiting Circles                                    | Free library is MIT. Pro sections are paid.                                                                               | The component animates continuously and pulls in Motion. A spinning ring reads as astronomy and costs paint on every frame. Bento Grid is the later exception: one registry file, no Motion, kept in the lab demo component and not mounted on the shipped design-lab page.             |
| Motion Primitives                                            | MIT (`ibelick/motion-primitives`)                                                                                         | Components depend on the `motion` package. The site already has the one entrance it needs.                                                                                                                                                                                              |
| React Bits                                                   | Do not paste. Public indexes describe an MIT grant plus a Commons Clause rider. Confirm that file before any future copy. | Wholesale import would add a second visual language and a motion dependency.                                                                                                                                                                                                            |
| Aceternity UI                                                | Free components allow end products and forbid redistributing the component itself. Pro has a separate license.            | Effects are marketing-theme motion. Copying them would fight the editorial system.                                                                                                                                                                                                      |
| Continuous orbit, canvas constellations, fade-to-zero scroll | n/a                                                                                                                       | Reduced-motion and offscreen capture both failed when content started at opacity 0. A canvas diagram would hide the text alternative.                                                                                                                                                   |

## If a later pass copies source

Keep the copyright notice the license requires, pin the file in this guide, and do not add the `motion` package unless a reviewed ADR says the entrance CSS is not enough.

## Work overview: grid browsing (2026-10-13, proposed)

- Owner/destination: portfolio maintainer; `/work`.
- Adapt `components/featured-work-carousel.tsx` with a grid mode using the same card markup and public story data. Catalog: `summaries`. Keep carousel mode for the existing Design Lab example.
- Remove the duplicate category navigation cards. Overview links preserve the three category anchors and all existing case destinations.
- Retain `ProfessionalCaseStudy` / `CaseBandSteps` (`disclosure`): contribution and evidence remain visible; execution and reflection expand with native details. Disclosure is presentation, never authorization.
- Grid: one column on phones, two from 768px, three from 1024px. Natural vertical document scrolling, no drag requirement, scroll interception, sticky overlay or new animation. Links retain keyboard focus and 44px action height. Empty data renders an empty list; current curated input is nonempty. Async/error states do not apply.
- No dependency or third-party source added. Revert the Work grid prop and restore category nav to roll back.

### Component references for future depth

| Reader task                     | Existing/reference pattern                                           | Decision                                                               |
| ------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Compare professional examples   | Local summary cards; https://ui.shadcn.com/docs/components/card      | Grid proposed on Work                                                  |
| Read optional approach details  | Local CaseBandSteps; https://ui.shadcn.com/docs/components/accordion | Existing native disclosure retained                                    |
| Switch genuinely distinct views | https://ui.shadcn.com/docs/components/tabs                           | Candidate; category anchors currently suffice                          |
| Inspect supporting evidence     | https://ui.shadcn.com/docs/components/sheet                          | Candidate only; public-safe content and focus-return review required   |
| Animate a filtered grid         | https://motion.dev/docs/react-layout-animations                      | Reference only; no Motion installation without the existing ADR review |

These references guide selective composition rather than replacing the portfolio with a template. Verification is recorded in the PR; browser/device review is pending.


## About orbit discovery and interaction (proposed, 2026-10-13)

- Source: existing CapabilityOrbit, OrbitArtwork and public capability data. No new dependency or claims.
- Primary home: `/about#how-i-work`, openly displayed after the introduction and guiding philosophy. Removes the former collapsed duplicate.
- Homepage: a compact link below the existing CelestialFrame portrait. Work: a link back to the approach. Neither page mounts a second interactive orbit. Individual case-study pillar labels are deferred until their mapping is reviewed; no inferred tags added.
- Interaction: existing keyboard-operated pillar tabs and center overview; evidence and truthful employer/independent labels preserved. Short selected-line trace and panel entrance; focus/hover highlight. Rings and labels stay stationary. Reduced-motion removes new animations and transitions.
- Mobile: smaller node labels/padding to retain room around the diagram; panels stack below. Desktop: diagram and evidence side by side. No hover-only information.
- Design Lab retains its existing orbit variants as the motion/reference home. Rollback: revert this scoped change. Browser, zoom and keyboard visual verification remain pending supported infrastructure; automated checks are recorded in the PR.


## Work bento disclosure revision (2026-10-13, proposed follow-up to PR #120)

Supersedes the plain Work grid proposal above after user review: the difference was too subtle. `/work` now uses `WorkExplorer`: one wide charcoal Enterprise Sales card and two supporting category cards, with one expandable evidence story at a time. The three long repeated story sections are replaced, not duplicated below the overview.

- Reuses local `BentoGrid` (Magic UI-derived, existing license/adoption record) and installed Radix `Collapsible`. Custom category cards are needed because the local `BentoCard` is link-only; no external source is copied and no package is added.
- Reference review: [Magic UI Bento](https://magicui.design/docs/components/bento-grid), [shadcn Accordion](https://ui.shadcn.com/docs/components/radix/accordion), [Radix Collapsible](https://www.radix-ui.com/primitives/docs/components/collapsible), [Embla](https://www.embla-carousel.com/). shadcn's [MIT license](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md) was checked. Carousel remains in the lab: it is not the primary way to find professional evidence.
- Phone: stacked cards with evidence immediately after the selected card. Tablet: wide lead card and two supporting cards. Desktop: 2:1:1 bento proportions, selected evidence below the cards at full width. No fixed content heights or sideways scrolling.
- Button controls expose expanded state; close restores focus to its card. Original category fragments open their corresponding story on load/hash change. Only one story opens at a time; all may close.
- CSS hover lift and icon tilt; 240ms expand / 180ms collapse; explicit reduced-motion disables all new animation. No autoplay, continuous movement, hidden-on-hover summaries or new data claims.
- New composition is a scoped public adoption proposal; `shadcn-setup.test.ts` allows only `work-explorer.tsx` to use the bento source outside the lab. Other restrictions remain.
- Build and focused lint pass. Browser interaction coverage added for expansion, switching, focus return, fragment links and overflow. Execution is pending supported browser infrastructure; do not claim visual sign-off.

## Page flow review (2026-10-13, proposed)

Task: help a hiring reader understand the person, inspect professional evidence and choose a next step without switching repeatedly between professional and personal content.

| Route | Reviewed flow and decision |
| --- | --- |
| `/` | Keep positioning → credibility → Work-led destination bento → labeled independent example → conversation. |
| `/about` | Reorder to introduction → philosophy → capability orbit → career and compact education → workflow toolkit → evidence destinations → personal interests → contact. Rename toolkit heading to “From approach to practice.” Keep interests on About; omit their repeated professional-connection captions here. |
| `/work` | Keep introduction → professional evidence → related field systems and career context → labeled Side Quest demonstrations. Keep account intelligence and detector coverage visibly separate from employer work, then move the About approach link after the evidence explorer so it does not precede the page's main task. |
| `/experience` | Keep introduction and compact career overview; move the role timeline before optional independent systems; retain the materials invitation last. |
| `/side-quests` | Introduction → selected experiments → browse by focus → other explorations → directory close. Preserve `#look-closer`, remove the duplicate “legacy project directory” link. |
| `/field-notes` | Keep published guides first, optional outlined topics second, related work/private access/contact last. |
| `/projects` | Keep directory and filters before optional system connections and roadmap. |
| `/capabilities` and its detail template | Keep overview → capability choices; details already lead with professional evidence before related projects. |
| `/contact` | Keep purpose and direct links alongside the form; it stacks naturally on smaller screens. |
| `/private-work` | Keep access boundaries before requesting material. No access-control changes. |
| Field Note and `/work/[slug]` detail templates | Retain introductory context/status → guided body/evidence → related work. This pass does not reorder individual interactive lessons or project-specific case bodies. |

Reuse: existing page sections, `CapabilityOrbit`, `ToolsMap`, `CareerRail`, `ExperienceTimeline`, `FeaturedSideQuestStrip`, `WorkExplorer`, and `ProjectStatusPill`. Catalog families: summaries and disclosure. No new component, dependency, motion or upstream source. Source is this repository; owner is the portfolio maintainer. The two demonstrations use the existing public directory registry and are labeled as Side Quests after professional evidence. Status: proposed until review/merge.

Responsive composition: the same section DOM order on phone, tablet and desktop; existing inner grids, tabs and disclosures retain their responsive rules. Keyboard and screen-reader traversal follow section order; durable anchors stay in place. Reduced-motion behavior is inherited without new animations. No new loading, error or permission states. No new test is necessary for static section movement; use existing type/build, page smoke and interaction checks. Verification and unrun manual checks are recorded in the PR. Roll back by reverting this focused commit.

## Single contact form (2026-10-13, proposed)

Reuse `InquiryForm` at `/contact` for all inquiries. Remove the message/request mode switch, optional company field and required focus selector. Keep Name, Email, Message and one Send action. Approved project query parameters prefill an editable message; the submitted text is exactly what the visitor can review. Preserve `#write` and `#access` anchors, honeypot, elapsed-time signal, no-autocapture attribute and server validation/rate limits. Keep one compact reviewed-sharing notice. Existing responsive field grid and focus/motion behavior remain. No dependencies or email backend changes.

Verification: scoped lint, TypeScript, navigation/request tests; updated browser coverage mocks the mail endpoint to verify project context without sending email. Hosted browser checks remain required before merge. Personal interests stay on About; a short Contact invitation is a recommendation, not implemented here.

## Conference connection page — proposed, October 2026

Owner: portfolio / Kristen Aing. Destination: `/connect`.
Reuse `PageMain`, `BrandAvatar` (Leader) and the existing public-profile registry;
adapt the site's semantic anchor/action styling. No lab primitive import, new
runtime dependency, animation, carousel or modal is needed for one explicit link.
Phone, tablet and desktop use one centered column, max-width 28rem, wrapping copy
and a minimum 48px main action. Native anchor keyboard behavior and global focus
styles apply. The page is static; loading, form, error and permission states are
not applicable. Private material remains outside this journey.

The QR contains only `https://www.byjoyaing.com/connect`; query parameters cannot
choose the LinkedIn destination. Scanning grants no access and verifies no identity.
The visitor sends a request on LinkedIn; Kristen reviews it there. LinkedIn/app
sign-in behavior remains outside this site's control. No contact download or
connection action happens automatically.

`/connect` suppresses PostHog initialization on direct entry and events after
client navigation. Its response disallows framing, forms, object embeds and
cross-origin script connections; the outbound link suppresses referrer sharing.
This is a scoped CSP, not a complete site-wide script policy. Hosting access logs
may still exist; do not claim anonymous or zero-data hosting. Existing site footer
and navigation remain. No private access/authentication logic is changed.

QR assets: `public/connect/qr.svg`, `qr.png`, `conference-card.png`. Regeneration:
`scripts/qr/generate-connect.py` uses offline ReportLab and Pillow, not a QR SaaS.
Maintain four-module white margin; no logo overlays. Print the visible domain and
inspect physical cards for replacement stickers. Protect domain, GitHub, hosting
and LinkedIn accounts with MFA; account settings were not audited or changed.

Verification: production build, lint/typecheck and unit tests; independent ZXing
QR decode of both PNG assets, plus visual review of the card. Browser installation
returned corrupt archives, so viewport, keyboard, mobile app handoff, real-device
scan and 200% zoom remain manual release checks. Automated browser coverage is in
`tests/site/connect.spec.ts` but must run in a working browser environment. Do not
print/distribute until the route is deployed and a real-phone scan is verified.
Rollback: revert this focused PR and retire any distributed QR assets if needed.

## Context navigation (2026-10-13, proposed)

- Task: orient a reader arriving directly at a nested lesson, lab, case or capability and offer predictable parent links.
- Reuse/adapt `components/collection-breadcrumb.tsx`; add the small `AcademyBreadcrumb` composition. No dependency, URL migration, browser-history button, fetch, animation or new client directive.
- Destinations: all 12 current Academy lesson/lab routes across `/builder-academy` and `/builder-academy`, capability details and the storytelling guide. Existing Work/Side Quest and Field Notes trails retain their collection-aware behavior. The Design Lab Navigation section demonstrates the deeper Academy trail.
- Parent pages: `/builder-academy` is the Academy home; `/builder-academy/playground` is the practice hub. `journeys`, `devops`, `dependencies` and `/builder-academy` have no index page, so do not manufacture links to them. Exercise progress is not page hierarchy; keep step indicators separate. Planned lessons receive no Next links.
- Phone/tablet/desktop: same compact, wrapping list; long labels may wrap, no horizontal rail or sticky overlay. Actual links have a minimum 44px height, with existing focus styles, semantic nav/ordered list, decorative separators and one non-linked current-page label. No motion means reduced-motion remains unchanged. Async/error/loading states are not applicable to static navigation.
- Workbench availability is not deployment evidence. Automated build and browser evidence belongs in the PR; real-device and manual 200% zoom review remain separate. Revert call-site additions and the Academy wrapper to roll back.
- Owner: portfolio maintainer. Future lesson integration should reuse this composition; use explicit known parents, never split a URL into guessed links. Top-level About/Contact pages do not need a redundant breadcrumb. Filter persistence and previous/next lesson sequencing are separate work.


## Academy navigation foundation — 2026-10-13

Reuse the existing Academy card, native disclosure, track selector and lesson selector in `components/ai-academy/academy.tsx`; adapt the existing learning-path buttons into ordered steps and previous/next navigation. Keep `AcademyBreadcrumb` and its shared collection trail unchanged. Resource cards remain server-rendered in `app/builder-academy/page.tsx`. No new dependency, animation or parallel badge system: availability uses plain text because existing project-status badges have different semantics.

The primary task is choosing an appropriate entry point, reading a lesson and reaching its existing practice. Phone/tablet use the existing lesson select; desktop retains the sidebar. Path steps stack on phones and use two columns from the small breakpoint. The lesson heading receives focus on navigation; buttons have accessible names and a minimum 44px height. Native disclosures preserve keyboard behavior. Existing global reduced-motion behavior applies, with no added motion.

Verification: metadata integrity and navigation browser regression tests added for desktop/tablet/mobile, keyboard activation, focused headings, separate reviewed/check state, independent builder entry and planned resources. Local lint, unit tests and production build pass. Browser installation locally is blocked by truncated download archives; PR CI must verify browser behavior before merge. Manual zoom/reflow and real-device checks are not claimed. Mission extension points and remaining scope are recorded in `docs/academy/MISSION-HANDOFF.md`.


## Academy check results — lab prototype (2026-10-13)

- Owner: portfolio maintainer. Destination: local `/design-lab`, `components/design-lab/learning-checks-preview.tsx`. Status: proposed lab prototype; no public Academy adoption.
- Task: inspect unanswered, mixed/retry and passed feedback before integrating a learner-facing result summary.
- Adapt existing `components/academy/follow-one-click.tsx` semantic radio/disclosure patterns; reuse `lib/academy/click-mission.ts` questions, IDs and `recordAnswer` scoring. Catalog families: forms and disclosure. No parallel scoring, credential or course registry.
- Fictional preview attempts remain in component memory. No storage, network, code execution or reading acknowledgment mutation. Correct-check totals remain separate from reading reviewed status.
- Existing card/border/muted/accent tokens. One wrapping column at phone/tablet/desktop sizes; native radio arrow keys and disclosures, unique group name, polite result announcement, 44px labels/actions. No motion; reduced motion unchanged. Empty/unattempted, retry and success are explicit. Loading, denied and server-error states do not apply.
- No imported third-party code, package, version or attribution obligation added. Hirael/Seam remain reference candidates, not installed libraries.
- Verification: isolated TypeScript, esbuild and React/JSDOM interaction checks passed for all three states, keyboard radio movement, reading-state separation and unchanged saved progress. Full repository checks, 375/768/1280px browser review and 200% zoom remain pending; browser installation returned corrupt archives.
- Production Design Lab 404 gate is retained. Roll back by removing the preview import/mount and file. Do not mount it publicly as real learner progress.

## Page hierarchy adjustments — KRU-150 (proposed)

- Owner: portfolio maintainer. Destinations: `/projects` (`components/projects-directory.tsx`), `/side-quests` (`app/side-quests/page.tsx`), `/builder-academy` (`components/ai-academy/academy.tsx`), `/about` (`app/about/page.tsx`), `/experience` (`app/experience/page.tsx`), and long `/work/*` case-study routes. Status: proposed until review and merge.
- Task: let readers find a project by topic or stage, keep featured independent work ahead of the long tail, and choose a learning path once with enough context to start confidently.
- Reuse existing `ProjectsDirectory` filter controls, public project registry/status labels, learning-path data, tokenized card styles, and native HTML disclosure. Adapt the local filter group to wrap and add a labeled search; keep the six learning paths in an optional disclosure so lesson readers can start directly, and add a jump link to the lesson catalog; put only supporting Side Quest items behind a disclosure. Add one small shared `CaseStudyContents` component because multiple long case pages need the same responsive anchor navigation and disclosure-fragment behavior. No dependency, animation, or imported primitive.
- Use existing brand surface tokens by context: sage groups project controls, mist marks supporting research explorations, and clay appears only inside the expanded personal-interest disclosure. These are existing palette roles, not new brand colors; copper remains for actions and links.
- On `/experience`, remove the expandable `CareerRail` overview because the detailed role-by-role timeline immediately repeats its seven roles. On long case studies, reuse the existing breadcrumb, project kind, status, title, summary, and role/stage facts, then add shared `CaseStudyContents` links to real section IDs. Native disclosure sections already open on fragment navigation; the common contents row wraps on small screens and keeps links keyboard accessible.
- Phone: stacked project selectors/search and one-column path/Side Quest cards. The learning-path disclosure preserves the full descriptions without pushing the lesson catalog below six cards. A keyboard-accessible anchor jumps directly to the lesson tabs. Academy sections use a roving tab stop with Left/Right and Home/End keys, `aria-selected`, and a labeled tab panel. Tablet: existing grid breakpoints; desktop: wrapped filter buttons and three-column learning-path cards. Native inputs, buttons, and `details/summary` preserve keyboard access and visible focus; no motion is added. Search has a polite result count and clear action; the no-match message remains explicit. Loading, network, error, and permission states do not apply to these local collections.
- Verification: `git diff --check` only. Automated tests/build, browser interaction, 375/768/1280px layout, keyboard, and 200% zoom checks remain pending and must be reviewed before merge. Revert the focused page/component changes to roll back.

## Homepage proof-card layout — KRU-150 (proposed)

- Owner: portfolio maintainer. Destination: `/` (`app/page.tsx` and `components/editorial-bento.tsx`). Status: proposed until review/merge.
- Task: help hiring readers scan current and earlier experience, then open the most relevant public evidence directly.
- Adapt the existing Work card/border treatment and `roles` data into three role-proof cards for Truffle Security, Rapid7, and Forcepoint. Link each card to an existing Work section or the Experience timeline. Keep the established three-destination `EditorialBento` and make its descriptions more specific. Remove a third hero link that duplicates the About action. No new component, dependency, animation, or palette is needed.
- Phone uses one stacked column; from 640px it uses two columns with the last card centered at half width; from 1024px it uses three equal columns. Cards use semantic articles/headings, visible 44px links, and the source order Truffle Security, Rapid7, Forcepoint. Cards remain separately clickable only through their explicit links.
- Verification: source review and `git diff --check` only. Local browser, 375/768/1280px viewport, keyboard/focus, and 200% zoom review remain pending. Revert the credibility-grid markup and copy changes to roll back.

## About page section navigation — KRU-150 (proposed)

- Owner: portfolio maintainer. Destination: `/about` (`app/about/page.tsx`). Status: proposed until review/merge.
- Task: help readers jump to the philosophy, working approach, career and education, or tools sections on the long About page.
- Adapt the existing text-link and wrapping-navigation pattern; keep it in normal document flow directly below the orbit hero. Use existing section IDs or add scroll-aware IDs. No sticky behavior, client state, new component, dependency, color, or animation.
- Phone and tablet links wrap; desktop keeps one compact row. Native anchors have descriptive names, 44px minimum height, visible focus, and `scroll-mt-24` destinations. No loading or error states apply.
- Verification: source review and `git diff --check` only. Browser, keyboard, 375/768/1280px viewport, and 200% zoom checks remain pending. Revert the nav and the two section IDs to roll back.

## Case-study and card polish · 2026-10-30

Status: implemented in draft PR #218, not merged. Owner: portfolio maintainer.

- Task: identify a project's destination and personal contribution in /projects, and scan evidence in the shared ProfessionalCaseStudy on /work.
- Reuse/adapt: existing ProjectsDirectory cards and editorial/CaseBandSteps, with the existing sage, ivory and copper tokens. Shadcnblocks case-study/card compositions and Emerald card affordances were references, not source imports. Neither library was installed; no paid block or upstream source copied, no new dependency.
- Cards retain current status, summaries and destinations. The footer names the case study, role has a visible label, hover and keyboard focus both accent the border. Preview/tools stays a native disclosure with a 44px summary target.
- Case-study evidence gets a separate sage surface and long-text wrapping. All five existing fields remain; optional story depth uses the existing native disclosure with a 44px target. No invented outcome, demo destination or screenshot.
- Existing one/two/three-column directory breakpoints retained; evidence spans both columns on wider screens. Reduced motion disables the card transition. No loading or network state added; existing search/no-match recovery retained.
- Delivery tier 1: presentation and accessibility refinement of existing components, not a new template system. No new issue.
- Verification: three isolated React static-render tests passed using synthetic directory data and mocked unrelated components/navigation. They check destination/role, no-match recovery, visible evidence and preservation of all story fields. CaseBandSteps also passed isolated strict TypeScript. These are not browser tests or a full app build. Existing previous-head PR checks do not certify this revision.
- Pending: fresh repository CI and browser review at 375/768/1280px, keyboard native disclosure/focus, contrast, 200% zoom and screen reader.
- Rollback: revert this refinement's two component commits and this record.

## Site-build explanation: proposed adoption, October 29, 2026

Owner: portfolio maintainer. Source/destination: existing components/tools-map.tsx, mounted by About. Adapt the existing native build disclosure and preserve siteHowBuilt and compact mode. Catalog family: disclosure. Four plain-text technology badges and three explanation groups keep the build understandable; no new badge component or status vocabulary. ShieldCN is a grouping reference; Magic UI Pro remains a layout reference only. No third-party source, asset, remote request or dependency added.

Phone/tablet/desktop: existing one/two-column container; badges and links wrap without fixed heights. Native summary and anchors remain keyboard-operable, with global focus styles and 44px summary/link targets. Text stays visible when motion is disabled because no animation is added. Static content has no loading/error/permission state. Public copy claims neither email delivery nor paid-product adoption.

Verification: source reviewed against package.json, toolkit registry and About call site. Full CI and manual viewport/zoom/keyboard checks pending. PR #218 changes parent About layout and PR #223 appends to this adoption document; preserve both at merge. Rollback removes this scoped disclosure expansion and adoption note.

## Projects directory scroll stability · 2026-10-30

Reused ProjectsDirectory, the existing wrapping filter groups, mobile native selects, and native preview disclosures. Filter/search edits now replace browser history through Next's native-history integration instead of starting server navigation. The URL is the shared filter source and retains existing unrelated query parameters and fragments. Removed the query-dependent component key so retained cards keep their disclosure state. Clear filters remains mounted and uses aria-disabled with a guarded handler when inactive, preserving focus and layout after clearing.

No dependency or motion added. Browser regression coverage includes focus/scroll stability, retained disclosures, no filter-triggered route requests, overflow, typed search spaces, reload, browser back, and clearing. Desktop/tablet/mobile use the existing site-test projects.

## Visible build cards: proposed refinement, October 29, 2026

Source/destination: components/tools-map.tsx in the existing About toolkit; owner: portfolio maintainer. Reuse decision: adapt the just-merged PR #222 content into a visible summary and three native definition-list cards. ShieldCN badge grouping and Magic UI feature-card composition are references; all code is original and uses existing tokens. No paid source, asset, dependency, motion or new component family.

Option A retains the entire explanation inside a disclosure; option B exposes the four tool labels and three roles, keeping the longer siteHowBuilt boundary note in a native disclosure. Choose B so readers can understand the stack without opening a panel. Compact mode remains unchanged.

Phone: one card column with wrapping labels/links. Tablet/desktop: three equal role cards at md and above. Natural heights, min-width zero, no hover-only content or autoplay. Definition terms/descriptions preserve reading order; summary and links retain focus styles and 44px targets. The AI disclosure stays separate. Static content has no new data/loading/error states.

Verification: source review confirms preserved toolkit, siteHowBuilt, compact mode and destinations. CI and actual browser/zoom/keyboard review pending. This is a tier 1 presentation refinement, not a new product journey. PRs #218 and #223 also append adoption notes; reconcile those notes without overwriting. Rollback restores the prior disclosure layout.

## Cnippet and Stealth selective adaptation — proposed, October 30, 2026

Owner: portfolio maintainer. Extend PR #224 rather than create a competing About draft.
- Cnippet reference: https://ui.cnippet.dev/ui/data/accordion (bordered and in-card examples). Adapt native ToolsMap details with bordered surfaces, open-state copper border, preserved summary markers, 44px targets and visible keyboard focus. Essential build cards remain visible; AI detail remains separate.
- Stealth references: https://www.stealth.pm/ui/async-button and https://www.stealth.pm/ui/empty-state. Adapt InquiryForm's existing status handling: stable full-width action, pending announcement, focusable aria-disabled button with synchronous submission guard, durable outcome panel and direct email recovery on failure. HTTP non-success remains an error; failed drafts are retained. No new send workflow or email configuration change.
- Empty/no-match recovery is already covered by ProjectsDirectory in draft PR #218, including Clear filters and its recorded interaction check. ToolkitExplorer has fixed workflow tabs, not search; do not introduce an irrelevant no-results view.
- Error-summary reference https://www.stealth.pm/ui/error-summary is deferred: the three-field contact form retains native validation. Longer forms may justify summary-to-field focus later.
- Both sources publish MIT licensing. This change uses original local code and patterns only; no upstream source/assets copied, no Base UI, Motion or NumberFlow installation. Existing Radix configuration, tokens and validation/backend remain.
- Phone/tablet/desktop: wrapping native disclosures, existing one/two-column field grid and full-width 44px submit. No new animation or hidden initial content; motion-reduce disables button transition. Persistent live region announces progress/outcome; native summary handles keyboard expansion. Server configuration errors remain visible and are not interpreted as success.
- Delivery tier 1: isolated refinement of existing UI states and styling, no new integration or product journey; no new Linear issue.
- Verification: source reviewed; synthetic browser tests added for pending focus, duplicate-submit suppression, HTTP failure, retry success and network failure. Every mail request is intercepted and tests skip remote production runs. Full CI and actual viewport/zoom/screen-reader checks are pending. Local dependencies/installed Next docs unavailable; official current Next server/client documentation reviewed instead. No merge or production verification.
- Rollback: revert the scoped ToolsMap/InquiryForm changes and contact-feedback test. Preserve append-only adoption notes from other open drafts when merging.
- Contact update (2026-11-29). InquiryForm now offers a labeled LinkedIn link before submission and after a delivery error. The footer uses the existing social links.

## Systems Engineering illustrations · 2026-10-30

Owner: portfolio maintainer. Status: draft implementation, not merged or deployed.
Destination: /builder-academy/systems, components/academy/systems-illustrations.tsx.

- Task: give readers three concrete visual entry points before the existing planned module outlines. Reuse the page's figure/card conventions, responsive grid and canonical ivory/charcoal/copper/sage tokens. No new interaction or template system.
- References: https://devl.dev/illustrations/webhook-relay, https://devl.dev/illustrations/server-rack and https://devl.dev/illustrations/shield-lock. Their pages identify MIT licensing and Motion dependencies. Webhook registry source was inspected at https://devl.dev/r/webhook-relay.json; downloaded JSON SHA-256 29fd06f44e8266853bf5e242874182345efe07bc3b0dedf438b1b3672875a8ac. The web reader could not retrieve the registry but a subsequent HTTP download succeeded.
- Decision: original, static SVG interpretations of these concepts, not imports or copies of devl code/assets. No Motion, Base UI, registry installation or additional package. No upstream source copied, so no copied-code license notice is introduced.
- Webhook scene explains source/relay/receivers, bounded retries and duplicate-event handling; receipt does not establish downstream completion. Server scene is explicitly a metaphor for API/worker/database roles. Access scene distinguishes authentication from authorization and states that enforcement belongs on the server.
- Illustrations are explicitly examples, not telemetry, security results, a scanner or working infrastructure. Planned modules/labs retain their existing labels and content.
- Phone: all figures stack; SVGs scale to the container. Tablet: webhook image/caption sit side by side. Desktop: webhook spans the row, with infrastructure/access cards below. No fixed text heights or fixed-width SVGs.
- Decorative SVGs are aria-hidden and non-focusable; all meaning is in visible HTML captions. No hover-only information, timers, autoplay, animation, motion package, network request, persistence or controls. Reduced motion therefore shows the same complete content. Loading/error/permission states are N/A.
- Delivery tier 1: isolated illustrative presentation addition, not a new Academy lesson journey. No new Linear issue.
- Verification: isolated strict TypeScript, Vite/Tailwind component build, and static React render check passed (three figures/SVGs and visible explanatory/scope text). Full repository CI and actual route browser review pending, including 375/768/1280px, 200% zoom, contrast and screen-reader reading order.
- Rollback: remove the page import/mount and component. No data migration. Preserve independent append-only adoption notes from other drafts.

## Interactive systems examples · KRU-168 · 2026-10-30

This supersedes the static-only scope above for the two selected examples. Status: implemented in PR #225, not merged. User explicitly approved this narrow extension; the other planned labs remain planned. Delivery tier 2, baseline tier A. Tracking: KRU-168

- Existing WebhookScene and access illustration are reused inside the same component. New pure fixture logic lives in lib/academy/systems-demo.ts. No third-party source copied, additional package, real webhook, auth check, model call, timer or persistent state.
- Explicit advance controls teach initial failure, backoff, successful retry and repeated delivery of demo-001. Business actions stay at one across duplicates. Reset restores all counters. The middle receiver changes from a waiting symbol to a check; the illustration remains decorative and the complete state is visible in text.
- Native radio group distinguishes simulated 401, 403 and 200 outcomes. Every explanation states the relevant identity/record-permission scope. No real permissions change. Page reload resets both examples.
- Existing verified routes /builder-academy/journeys/follow-one-click and /builder-academy/programming provide next learning steps. No new catalog or private source publication.
- Buttons and radio-label targets are at least 44px; status regions announce changes. Focus stays on the activated control; radio keys are native. No animation, autoplay, delays or hover-only content. Existing responsive layout retained.
- Verified locally: four node tests for transitions, repeated duplicate suppression, initial fixture immutability and distinct access outcomes; isolated strict TypeScript and Vite/Tailwind component build. Added tests/site/systems-illustrations.spec.ts for real-route keyboard, reset, repeated duplicates, access choices, links and overflow at 375/768/1280px.
- Browser execution remains pending: local Chromium installation failed with a corrupt/empty archive. Prior static head 2bc24ebb5547cc324c27abb182e28e9631dbaa6d passed CI, Security scans, Semgrep and bounded Visual QA; those results do not certify this new interaction.
- Full current-head CI and manual zoom/contrast/screen-reader review required before release. Rollback this interaction commit to retain the prior static figures.


## Explanatory systems graphics · KRU-168 · October 29, 2026

Extends PR #225 after user approval. Adapt the existing systems component, state helper, semantic lists and card tokens; no third-party source, new package or motion. Destination remains /builder-academy/systems. The webhook gains an ordered delivery timeline with explicit Upcoming/Current step/Completed text and aria-current. The access illustration becomes a branching HTML decision diagram reflecting the existing radio choice, with a textual Selected outcome marker. Infrastructure becomes a labeled API → worker → database example, explicitly one possible flow. No new app or simulated production telemetry.

Phone: vertically stacked steps and decision branches. Tablet: access branches may sit side by side; at narrower desktop card widths they stack again. No fixed text heights, canvas or SVG text. Native controls and polite status regions retain keyboard behavior; diagram updates add no live regions or motion. Extend existing route tests to assert timeline and selected branch states at all existing widths. Prior commit dcf39d4 passed full CI (206 browser tests passed, one skipped) and manual interaction review; new-commit checks pending. Manual zoom, contrast and screen-reader review remain separate outstanding checks. Rollback this graphics commit to restore prior illustrations and controls.


## Projects header orbit · 2026-10-30

At the owner's request, replace the Projects builder portrait with the existing orbit-study-01.svg through OrbitStudyIllustration. Add a projects variant to that shared component; retain the existing 8rem mobile / 12rem desktop container and Builder / Side Quests caption. This is decorative supporting artwork, not a visualization of live data. Empty alt and aria-hidden, intrinsic square sizing, no focus target or animation. No new asset, dependency, interaction or content claim. Tier 1 isolated presentation change; no new tracking issue. CI and preview review are recorded in the PR. Rollback restores the BrandAvatar import and mount on /projects.


## Distinct collection header illustrations · 2026-10-30

Supersedes the Projects orbit selection above after owner review. Projects uses three connected nodes for systems; Field Notes uses stacked geometric planes for accumulated ideas; Side Quests uses a branching path for exploration. Original repository-native SVGs in public/brand/page-art, using existing charcoal/copper/sage/clay tokens, transparent backgrounds and a shared 1024-square canvas. No third-party art, new dependency, animation, diagram semantics or live-data claim. The joy. site mark and About orbit are unchanged.

Adapt the existing OrbitStudyIllustration wrapper and retain its exported name for compatibility. Existing page containers handle phone/tablet/desktop scaling. Decorative empty alt, aria-hidden and no focus target. Update existing SVG safety checks for the new sources. Tier 1 static presentation refinement to PR #227; no new interaction or tracking issue. Preview and CI evidence in the PR. Rollback restores the wrapper's prior artwork sources.


## Remaining page artwork review · October 29, 2026

Source review covered non-home page routes and the relevant Academy, connection-card and case-study wrappers. Main page excluded. Experience and Builder Academy were the remaining general headers repeating BrandAvatar: replace those mounts with milestone-path and open-book variants of the existing decorative wrapper. Original static SVGs; existing palette, intrinsic dimensions, responsive containers and captions retained. No data claim: the path is a career metaphor, not dates or performance; the book is learning decoration. Empty alt, aria-hidden, no focus target, motion, dependency or network integration. Tier 1 presentation refinement, no new tracking issue.

Keep About's orbit, text-first Work/Contact/Capabilities/Private Work, personal connection-card portraits, and explanatory diagrams in Academy lessons and case studies. Do not add competing decorative visuals to task-focused pages. This was a source audit, not a full visual/accessibility audit of every route. Updated inventory to reflect current treatments; extended existing SVG safety coverage. Built Experience/Academy preview and CI evidence are recorded in the PR; manual device/zoom checks remain separate. Rollback restores the two BrandAvatar mounts and removes the two source mappings.

## Supporting-page breadcrumbs (2026-10-30)

Tier 1 completion of the existing context-navigation pattern; no new routes, hierarchy subsystem or dependency. Reuse CollectionBreadcrumb on Projects (Side Quests), Experience and Capabilities (Work), Builder Academy (Side Quests), the public research brief (Side Quests), Builder Guide (Home), and the private-work information page (Field Notes, matching its prior return link). Extend Academy and capability detail trails with the same collection parents. Existing case/Field Note trails remain. Primary navigation destinations and standalone connection cards do not need duplicate trails; redirects, editor, prototype and gated Design Lab are excluded.

Same wrapping ordered list at phone/tablet/desktop, native keyboard links with 44px targets, existing focus/token styles, one non-linked current-page label and decorative separators. No motion, loading logic or authorization change. Research failure view retains a way out. Added browser coverage for direct entries, filtered Projects, parent keyboard navigation and no duplicate trails. CI and preview checks pending. Rollback: revert these call-site additions and parent extensions. Owner: portfolio maintainer.

## Directory return context and lesson sequence verification

Extend PR #230 with a bounded navigation refinement: ProjectsDirectory includes only category, stage and search in case-study links. WorkCaseBreadcrumb composes a separate contextual return link under Suspense. The real collection hierarchy remains stable. A reload or new tab retains the context; direct case entry shows no stale return. The target is always /projects#directory with encoded filter values, never a supplied redirect URL. No storage, network service or dependency.

The Academy already provides Previous/Next within its learning-path sequence and moves focus to the selected lesson heading. Retain it; add a keyboard round-trip check instead of inventing a sequence across unrelated standalone labs. Keep wrapping breadcrumbs on small screens because all parents remain usable without opening a menu. Existing subtle link nudge respects reduced motion.

Verification: new production-browser cases cover return after reload, encoded search, fixed local destination, no stale direct-entry context and lesson keyboard navigation. Fresh CI pending. Phone/tablet/desktop use the same native link, 44px target and global focus styles. Rollback removes the new return component and directory query context. Tier 1 refinement of existing navigation; no new tracking issue.

## Simplified case navigation (supersedes separate return link above)
Adapt the shared breadcrumb into Home / Projects / title for directory cases. Projects is the single top-level return action, preserving encoded category, stage and search only when from=projects. Direct entry returns to the full directory. Remove the duplicate contextual back link. Retain collection trails for non-directory cases.

Reuse the existing related-work footer for Previous/Next in directory result order. Share the exact directory matching function; preserve filters in both directions and reloads. Hide the sequence for direct entry, one/no matching result, an unmatched current case and absent endpoints. No wraparound. Phone links stack; tablet/desktop use two columns with wrapping labels, native keyboard links, 44px targets and existing focus styles. No extra motion or dependency. Academy retains its existing sequence.

This is a bounded refinement in PR #230. Browser coverage checks contextual breadcrumb reload/return, direct-entry/local destinations and filtered previous/next keyboard round trips across desktop/tablet/mobile. Manual zoom and screen-reader checks remain unclaimed. Rollback restores the previous return component and removes sequence/filter helper changes.

## Frontend lesson pilot — adapt existing components (KRU-176 / KRU-177)

- Pattern/source: `components/ai-academy/guided-programming-lesson.tsx`, `components/ai-academy/cms-lab.tsx`, and the native controls in `components/ai-academy/academy.tsx`. Catalog entry remains `frontend-building-blocks` in `lib/ai-academy.ts`.
- Destination: one call site in `components/ai-academy/academy.tsx` for that slug, rendered by `components/ai-academy/frontend-lesson.tsx`. Content lives in `lib/academy/frontend-lesson.ts`. No Keystatic record added.
- Decision: adapt. A pinned Fumadocs UI 16.17.9 trial was built on an uncommitted route and then removed. `Steps` only supplies `fd-steps` markup. Choice feedback, reset, local notes and lesson selection stayed native. Measured evidence is in [the frontend pilot note](../academy/FRONTEND-PILOT.md).
- Dependency: none added. The trial's lockfile entries were not kept.
- Tokens: existing border, card, accent and focus styles. No motion.
- Phone, tablet and desktop: one reading column inside the existing lesson panel. The catalog sidebar remains from `lg`. Section links wrap, including their labels. The example source scrolls inside its box. Choices stack. Targets use at least 44px.
- Keyboard and states: in-page links, buttons, labeled radios, visible focus, polite feedback, explicit reset, optional rubric disclosure. No loading or network state. Correct choices do not mark the lesson reviewed.
- Status: implemented for this lesson, pending review. Not a general renderer and not shipped.
- Rollback: remove the conditional mount and the two new lesson files. The catalog record stays.

## visx visualization candidates · October 29, 2026

Status: proposed catalog and brand guidance only. Owner: portfolio maintainer. No chart component, runtime package, public route or consuming-repo code is added.

- Source: https://visx.airbnb.tech/gallery and https://github.com/airbnb/visx/tree/master/packages/visx-demo/src/pages. Official source inventory confirms horizontal bars/stacks, heatmaps, trees, brush and XY chart examples. Upstream is MIT; no upstream code or assets copied in this change.
- Destination: existing lib/component-options.ts catalog and section 11 of docs/brand/brand-system-v1.md. Reuse existing catalog filtering/card/table rendering; add four Candidate entries, not another component registry.
- Decision: adapt the structures as recommendations. Existing local primitives and semantic tables remain first choice. No visx dependency or shared package is introduced.
- Read portfolio brand guide, workbench reuse contract, inventory, lab and adoption records. Consumer README audit: Atlas extracts pinned source facts and does not run live credential checks; Market Map is evidence-linked and permits unknowns; Account Signal is a seller desk; Revenue OS is a deterministic synthetic planner. These README observations are not verification of every consumer UI.
- Portfolio PR #223 already proposes feedback theme bars. Reuse/review that work before any new bar implementation. Other existing portfolio UX drafts are not modified.
- Candidate IDs: visx-comparison, visx-coverage, visx-trend and visx-hierarchy. Destination mapping and data prerequisites are in the catalog and brand guide. No consumer rollout is claimed or committed by this note.
- Responsive, keyboard, reduced-motion and data-state requirements are specified in the brand guide. Existing lab controls are unchanged. New chart browser/contrast/screen-reader testing is not applicable until implementation; this does not certify the current lab.
- Delivery tier 1: bounded catalog/editorial addition without new interaction, integration, architecture or brand fundamentals. No new Linear issue. Actual consumer implementations must inspect local instructions, current source and open work and apply their delivery governance.
- Verification: targeted catalog tests run locally; full app build, complete test suite and browser review not run. CI must be reviewed on the PR. Rollback removes the four candidate records and these guidance additions, preserving independent adoption notes.

## External UI pattern candidates · 2026-10-30

- Caliper Scene Story is a reference for chapter-based learning and onboarding. Rebuild the pattern with native scroll, clear chapter navigation, complete text without illustrations, and responsive stacking. Do not copy the Pro source.
- Prestige’s illustration examples are a reference for labeled workflow stages and decision paths. Use project-authored SVG/CSS and keep explanations readable in the page. The Academy Systems page already uses original illustrations and synthetic, local interactions.
- Candidate entries are tracked in the existing workbench catalog, not installed components. Cross-project suggestions are starting points only; each repo needs a local source and open-work review before implementation.

## About work and writing emphasis (proposed, 2026-10-30)

- Destination and owner: `/about`, portfolio maintainer. Approved copy connects content marketing to buyer insight, clear messaging, practical resources, and enterprise selling. Existing professional and independent evidence labels remain in place.
- Reuse: the current About section flow, `CapabilityOrbit`, `ToolsMap`, native disclosures, and text-link rows. Two compact illustrative guide links reuse titles and use-when copy from `fieldNoteBodies`; no new content schema, component library, dependency, or animation is added. Professional Work remains before the independent experiments destination.
- Presentation: existing site-build technology chips and explanatory cards move inside the existing Build notes disclosure. The shorter summary stays visible. Orbit-only hero art and compact personal interests with Lucide symbols are preserved.
- Responsive and access behavior: guide rows wrap in one column; the three broader destinations stack on phones and use three columns from 640px. Native links and summaries retain visible focus and at least 44px action height. Document and keyboard order match; reduced-motion behavior is inherited. These static, validated records have no new loading, error, or permission states.
- Verification: retain the About viewport, motion, and keyboard matrix from PR #231, updating its closing-link expectation for the approved CTA. Current CI and preview evidence belong in PR #219. Manual browser zoom, assistive-technology, and real-device review must be recorded separately. Status remains proposed pending human review; rollback is the scoped About copy and presentation diff.

## About brand alignment and school marks (proposed, 2026-10-30)

- Owner/destination: portfolio maintainer, `/about` education. Reuse the existing semantic education list and the local SVG/`next/image` approach from `ToolkitLogoGrid`; adapt the presentation for complete university wordmarks, without its tool states or external links. No new component, schema, library, motion, or integration.
- Assets: complete official UT Austin and current WGU university marks. Local source files and provenance are in `public/logos/education/`. Original colors and proportions remain within the marks; they do not become joy. palette tokens. The visible institution, degree, and in-progress wording remain unchanged. Name matching uses the institution text, not editable list position; unmatched learning entries remain text only.
- Composition: two school columns from 640px, stacked on phones; unmatched credentials span the row. After owner review, use compact 128px UT and 104px WGU widths in 48px-high wrappers, with 4px below each mark and 12px between rows. Retain horizontal clear space, intrinsic proportions, and readable credential text. Empty alt and an aria-hidden wrapper prevent repeated school announcements. No new keyboard targets, motion, loading interaction, or authorization state.
- Brand sync: both brand documents now use the same Strategist definition as the capability data; the canonical guide locates content marketing within revenue/GTM practice and records the current About flow. The avatar guide and implementation reference agree with the orbit-only About and current collection artwork.
- Verification: inspect actual rendered logo loading, proportions, readable adjacent text, and the existing About viewport/motion matrix. Exact commit CI and preview evidence are recorded in PR #219; actual zoom, real devices, and screen readers remain separate reviews. Proposed pending human review. Rollback removes the two marks and restores the existing text-only education list.

## Home and About as connected pages (proposed, 2026-10-30)

- Reader task: Home establishes identity and professional credibility, then routes to relevant evidence. About explains background, values, working approach and learning, with optional personal context near the end. Shared identity/philosophy is intentional; the deeper supporting content differs.
- Keep the established section order and visual distinction: Home's dark hero/portrait and concise proof cards; About's quieter orbit, expanded approach, education, tools, writing and personal disclosure. Shorten Home's body to its existing opening sentence and replace the cryptic independent-project aside with plain scope language.
- Reuse About's existing on-page link pattern for Work & writing and give the section a durable anchor, named heading and scroll offset. Flex wrapping, native links and existing focus styles apply at all widths; no new motion, route, component or interaction dependency.
- Synchronize the current five-part Home sequence in the canonical guide and homepage design note. AGENTS and the PR template now require reviewing page purpose, entry/next destinations, appropriate repetition, reading order and calls to action together.
- Verification: compare the rendered Home/About openings and click Home → About → writing evidence, plus the primary Home → Work path. Exact commit CI/preview evidence belongs in PR #219. Real-device, screen-reader and actual zoom review remain separate. Rollback restores the small copy/anchor changes; preserve the page-flow review rule unless the user changes that preference.

## AWS practitioner certification badges (proposed, 2026-10-30)

- Owner/destination: portfolio maintainer, `/about` education. Extend the existing name-matched local-image pattern for AWS Certified Cloud Practitioner and AWS Certified AI Practitioner. Split the existing combined credential line into two editable education entries; keep the current string-array schema and school sizing.
- Assets: original official 600px RGBA PNGs from AWS-issued Credly badge pages, replacing the opaque marketing exports at the owner's request. True alpha transparency lets the page surface show around each badge; source bytes are unchanged, without cropping, recoloring, redrawing, or CSS blending. Source links, checksums, AWS mark ownership, and display boundaries are in `public/badges/README.md`. No new package, account integration, personal verification URL, issue/expiry date, or Early Adopter designation.
- Composition: each badge image sits beside readable 14px credential text beneath the schools. The existing grid gives the badges two columns from 640px and stacked rows on phones. Each education sentence stays on its own line. The Texas entry reads Bachelor of Science in Advertising, then Business Foundations, then the university. Preserve source transparency and clear space. The certifications remain identified as Foundational.
- Accessibility/state: empty alt text and an aria-hidden image wrapper avoid repeated announcements; the visible credential names carry the meaning. No new links, focus targets, motion, or asynchronous interaction. Other learning entries retain their text fallback.
- Verification: downloaded source files have RGBA mode, alpha range 0–255, and transparent outer corners. Existing About editorial validation plus current-head CI and the About viewport/motion matrix cover the page. Inspect actual badge loading, transparent edges against the page surface, dimensions, adjacent text, and overflow in the preview. Manual device/zoom/screen-reader checks remain separate. Tier 1 scoped presentation refinement; no new tracking issue. Rollback removes the two badge mappings/assets and restores the prior combined credential line.


## Competitive Intelligence case: mobile workflow stage selector (2026-11-03)

- **Owner / destination:** `byjoyaing-portfolio`, `/work/competitive-intelligence-engine#workflow`, existing `components/competitive-intelligence-workflow.tsx`.
- **Task:** Five horizontal stage tabs become truncated on iPhone; the third tab is cut off, hiding later stages. The nested competitive brief has the same narrow-screen risk.
- **Reuse:** Adapt the repository's existing native-selector-on-mobile pattern (Projects filters) without adding a new dependency or changing the simulated workflow data.
- **Phone (< 1024px):** One full-width labeled select shows the numbered current workflow step and permits direct access to all five steps. The desktop tablist is hidden at these widths. For brief subsections, use the same labeled select below 1024px. Preserve stage state, panels and privacy boundaries.
- **Desktop:** Keep the existing vertical tab navigation and keyboard Arrow/Home/End behavior at 1024px and above. Brief tabs stay horizontal from 1024px.
- **Accessibility / status:** Native selects provide keyboard, screen-reader and touch semantics with minimum 48px height. Existing tabpanel relationship and all source/evidence labels remain. No new motion, data persistence or network actions.
- **Verification:** `tests/site/competitive-workflow-mobile.spec.ts` covers 320/375/640px stage selection, nested brief selection and page-width overflow, plus desktop keyboard navigation. Exact-head CI, real-device observation, 200% zoom and screen-reader checks must be recorded before merge.
- **Rollback:** Revert this PR's workflow and test change. No database or public route changes.

### Architecture expansion follow-up (same case-study review)

The owner also reported that expanding Architecture looked cramped on desktop. The previous responsive composition put four dense stage cards in one horizontal row from the `lg` breakpoint, plus redundant arrow graphics. This gave the stages insufficient width to read.

- **Decision:** Reuse semantic ordered-list and card patterns already in the portfolio. Keep the existing four stages, all nodes, their status badges, descriptions, and planned-vs-built distinction. Replace the arrows with visible `01–04` stage numbers.
- **Phone/tablet/standard laptop:** One readable column. **Wide desktop (1280px and up):** Two-column, two-row layout with source order preserved, not four narrow columns.
- **Accessibility:** Logical DOM order, semantic `ol`, visible headings, non-interactive cards, no hidden essential content or motion. The parent Architecture disclosure keeps native keyboard operation.
- **Verification:** The browser spec checks 320, 375, 768 and 1280px, ordered headings, responsive placement and page overflow. Manual 200% zoom, real-device readability and screen-reader checks remain release gates.
- **Rollback:** Revert the architecture component along with this draft PR. No route, data or dependency changes.

## Academy curriculum organization (2026-10-30, KRU-174)

Proposed data-only reuse of the existing Academy navigation foundation. Source/destination: `components/ai-academy/academy.tsx` and `app/builder-academy/page.tsx` for path data. This section does not remove the Frontend lesson mount recorded above, and it does not remove the breadcrumb sections from main. Existing native path disclosure, responsive path cards, lesson selector, focused headings, prerequisite buttons and resource cards consume nine paths and corrected availability metadata. Owner: portfolio maintainer. No dependencies, new tokens, animation or external source imports.

Phone retains stacked cards/select controls, tablet the existing two-column breakpoints and desktop the existing three-column chooser/sidebar. All path steps remain skippable. Reduced-motion behavior is inherited; no new loading, network or permission state. New browser coverage checks the recovery lesson and related Systems destination; prerequisite/coverage tests guard the data contract. The keyboard sequence test already on main stays. Manual keyboard, 200% zoom, screen reader and real-device checks were not run for this organization. Revert the path and recovery files to roll back; publication is not claimed.

### Academy navigation components (2026-11-08, KRU-178 / PR #238)

- **Task:** Reach a useful lesson, understand its place in the path, and move from reading into practice. This replaces the unbounded desktop catalog and resource-first page order. Side Quests remains the entry and all existing routes remain intact.
- **Source / decision:** Adapt the existing native path disclosure, catalog selector and prerequisite/sequence controls. `LearningPathPicker` adds a direct recommended-path action. `LessonLibrary` adapts the directory search/empty-recovery pattern, with a bounded desktop list and a native mobile/tablet selector. `LessonOutline` adapts the in-page contents pattern to Read / Practice / Check. Installed Lucide outline icons are decorative and paired with text; no new package or token is introduced. These are Academy components, not new global page templates.
- **Composition:** Recommended entry and optional path chooser → Academy sections → selected path or searchable catalog beside the lesson → supporting resources. The lesson has a short outline, preparation, explanation, practice, answer check, self-review, references and next lesson. Existing five subject tracks and nine goal paths are unchanged.
- **Responsive / accessibility:** On phones and tablets, the library stacks above the lesson and uses a labeled native selector. Desktop has a sticky sidebar with bounded scrollable lesson/path lists; focused buttons remain scrollable into view. Search announces a result count, preserves the open lesson and answer, and offers a focus-restoring clear action. Lesson selection focuses the heading. Native section anchors focus their targets and offset the sticky header. Answers have 48px minimum rows. Path position is reading order, not completion. No animation added; existing reduced-motion behavior remains.
- **States / boundaries:** Empty search, selected lesson, path switching, reviewed/unreviewed and correct/retry answer feedback. No network loading state, persisted progress, new curriculum, auth activation, or automatic completion. The review control remains independent of answers and practice.
- **Verification:** `tests/site/academy-navigation.spec.ts` covers search, empty recovery, retained answers, refresh reset, keyboard section links, recommended-path progression, responsive selectors/targets/overflow and resource order. Existing Academy foundation, Frontend and editorial browser tests remain. Exact-head CI and observed preview results belong in the PR and KRU-178; this source note does not claim they passed. Real screen-reader, device and learner acceptance remain separate.
- **Overlap / rollback:** Reconciled main through `4ff1167225ac12c75e13335b73b7815cbfef7aa8`. PR #267's separate IaC lab import/mount stays unmerged and must be rebased onto this Academy owner; no lab content was changed here. PR #234's learner-account work stays inactive. Revert this navigation slice to restore the prior Academy composition without changing lessons or paths. No brand-foundation change or Notion brand update is needed.

### Academy lesson library by topic (2026-11-29, KRU-382 / PR #387; proposed)

- **Task:** Find a lesson by subject, see what to read first, and reach the matching practice without scrolling past 39 rows. Supersedes the track filter, bounded desktop list, mobile/tablet lesson selector and bottom "Explore guides, labs and planned modules" section recorded above. Routes and lab pages are unchanged. The slot below the workspace now holds only "Practice AI economics and evidence decisions" from #398, kept as merged.
- **Source / decision:** Adapt the bordered native disclosure from `components/tools-map.tsx` for one row per topic (`lib/academy/topics.ts`). Row status at the end of each lesson follows the [GOV.UK Task list](https://design-system.service.gov.uk/components/task-list/) layout (MIT); its completion gating is not adopted, because lessons never lock. [GOV.UK Accordion](https://design-system.service.gov.uk/components/accordion/) guidance was consulted: no nested accordions; its remembered-open behavior is not adopted yet. Cues use the existing shadcn Badge (MIT), registered in `lib/shadcn-setup.test.ts`. Lucide `ChevronDown` replaces the global summary marker so the arrow sits beside the title. No new dependency or token.
- **Composition:** Search → status line → one disclosure per topic (title, lesson count, minutes, session review count) → lesson rows (level · minutes, Start here on the first lesson, Hands-on practice when lesson guidance links practice, After: when a prerequisite sits in another topic, Reviewed at the end) → Practice links for that topic's labs. Up next appears beside the review button once a lesson is marked reviewed. Topic order follows declared prerequisites; AI basics comes second.
- **Responsive / accessibility:** The same disclosure list is used at every width. Summaries are native `<summary>` elements with 44px targets and the existing focus outline. Lab links use the lab title as their accessible name; availability and format sit outside the link. Search opens every matching topic and hides the rest; the clear action restores focus to search. Up next sits in a polite live region. No animation beyond the chevron rotation; global reduced-motion rules apply.
- **States / boundaries:** Default (open lesson's topic expanded), reader-toggled topics, search with results, empty search, reviewed/unreviewed. Progress stays session-only; no persisted progress, account or completion gating.
- **Verification:** `lib/academy/topics.test.ts` (every lesson and non-planned lab in exactly one topic; no lesson before its prerequisite). Site specs academy-navigation, academy-foundation, follow-one-click, frontend-lesson, keystatic-pilot and portfolio pass against `next dev`; screenshots at 1280px and 375px in the PR. Production build, 768px, 200% zoom, screen reader and real-device checks not yet run.
- **Rollback:** Revert PR #387. No brand-foundation change.

### Academy featured paths and path progress (2026-11-29, KRU-385 / PR #388; proposed)

- **Task:** Pick one of four cross-topic paths without reading nine cards, and see progress while inside a path. All nine paths remain; the reconciled catalog and the KRU-75 Keystatic walkthrough are unchanged apart from one extra click.
- **Source / decision:** `featuredPathIds` in `lib/academy/learning-paths.ts` selects Start here, Skills and agents, Research and Enterprise evaluation, shown two-up. The other five appear behind a **Show 5 more paths** button (`aria-expanded`, `aria-controls`) instead of a disclosure nested inside the path disclosure, following [GOV.UK Accordion](https://design-system.service.gov.uk/components/accordion/) guidance (MIT). The selected-path panel adds a segment bar adapted from the [USWDS Step indicator](https://designsystem.digital.gov/components/step-indicator/) (public domain): reviewed lessons fill, the open lesson is outlined; the bar is `aria-hidden` because the step list carries the same state, with Reviewed text described on each step. No dependency or token.
- **Responsive / accessibility:** Featured cards stack on phones and pair from the small breakpoint. The show/hide button and steps keep 44px targets and the existing focus outline. "Reviewed" reflects the self-reported session review, not quiz or practice results.
- **Verification:** `lib/academy/topics.test.ts` checks featured ids exist and include the recommended path. Site specs that start a non-featured path open **Show 5 more paths** first; 63 pass against `next dev`. `tests/editor/keystatic.spec.ts` updated, not run. Production build, zoom and real-device checks not yet run.
- **Rollback:** Revert PR #388; #387 is unaffected.

## Page jobs (2026-11-07)

- **Owner / destination:** portfolio maintainer. Home, Work, Field Notes, Side Quests, `/builder-academy`, and project pages at `/work/[slug]` plus `FieldAssetCase`.
- **Task:** Each area does one job. Side Quests introduces independent projects and the way into Builder Academy. Project pages explain the problem, the contribution, and one example before status.
- **Reuse:** Existing `PageMain`, bento tiles, collection links, `SampleRecordView`, and `CaseStudyContents`. `ProjectStoryLead` groups three existing fields. No new dependency, motion, or navigation item.
- **Phone / tablet / desktop:** Sections stack in source order. The Academy link and contents links keep a 44px target and the existing underline focus style. Side Quests stays current in the header on `/builder-academy` and `/builder-academy`.
- **States:** A project without a saved sample uses the existing field note or smallest-version sentence. Academy lessons stay on their current routes.
- **Verification:** `lib/page-jobs.test.ts` and the Side Quests active-state assertions in `lib/site-nav.test.ts`. Browser checks belong with the pull request. Manual zoom, real devices, and screen readers remain separate.
- **Rollback:** Remove the Academy section, restore the previous openers, and stop rendering `ProjectStoryLead`.

## Game-like workflow prototypes (November 6, 2026)

Local Design Lab only: reuse BentoGrid/Card/ProjectStatusPill and catalog data for exploration, installed React Flow 12.12.0 for an optional learning-path graph, and native controls for practice checks. New MissionWorkspace models four fictional self-reviewed deliverables; editing clears review. No package changes, public mounts or changed canonical lesson records. See [gameful-adoption.md](gameful-adoption.md) for source decisions, responsive/motion behavior, verification requirements and rollback. KRU-150 owns portfolio adoption; KRU-147 owns the GTM consumer. Status: implemented prototype, pending acceptance.

## Purpose-led project cards (November 7, 2026)

- **Source:** existing directory articles, `FeaturedSideQuestStrip`, native `details`, and `DisclosureSection`. No new dependency or motion.
- **Destination:** `/side-quests`, `/projects`, and the shared case-study cards those pages link to. Design Lab cards stay on `ProjectStatusPill`.
- **Decision:** Reuse the card and disclosure. Lead with the problem, intended value, and contribution. Keep the recorded stage inside “How it works.” One GTM Revenue OS group links the three existing revenue write-ups. One Builder Academy link reuses `/builder-academy`.
- **Responsive and access:** One column on a phone, the revenue workflows sit three across from 768px. Actions keep a 44px target, visible focus, and keyboard activation. Reduced motion is unchanged. Empty search stays the existing directory message.
- **Verification:** `lib/project-presentation.test.ts` and `tests/site/project-presentation.spec.ts`. Manual 200% zoom and screen-reader review remain separate from an automated zoom proxy.
- **Rollback:** Revert this presentation slice. Routes stay the same.

### Project story follow-up (November 8, 2026, PR #288)

- Reuse `ProjectStoryLead`, `CaseStudyContents`, and `DisclosureSection` in the generic project route and `FieldAssetCase`. Keep problem, contribution, and example visible; render recorded stage once inside How it works. Remove the repeated field-asset hero contribution and the duplicate proposed-software paragraph from the disclosure. Field evidence and proposed-software context remain visible beside the example.
- Preserve `#where-it-stands` as a nested section. The existing disclosure opens for direct links and refreshes at that fragment. Contents navigation offers one How it works destination instead of separate links to the same supporting context.
- All widths retain source order and existing tokens. Native Enter/Space operation, visible focus, and reduced-motion behavior stay with the existing disclosure; no dependency, state store, API, or shared component behavior changes.
- Verification lives in the updated page-jobs guard and the existing project-presentation browser suite: both templates at 375/768/1280, single contribution/status text, reading order, contents links, keyboard disclosure, legacy fragment and refresh. Results and manual review limits are recorded against the final PR head.
- KRU-150 remains the existing reference; no new issue or competing implementation. This follow-up does not change brand fundamentals or require a Notion brand-summary update. Rollback restores the two template sections and their prior guard without changing routes or underlying project facts.


## Frontend Academy enrichment, PR #238 (2026-11-08)

Owner-requested pilot for the existing Frontend lesson only. Reuse `components/academy/mission-layout.tsx` in embedded mode; adopt local `ui/tabs` only through `components/ai-academy/frontend-example.tsx` and `ui/sheet` only through `components/ai-academy/frontend-glossary.tsx`. These exact imports are allowlisted in `lib/shadcn-setup.test.ts`; the public-adoption guard stays intact elsewhere. Existing Radix primitives and brand tokens provide behavior and appearance, with no new package or theme.

The user moves through Understand / See / Try / Explain, switches one example between words, rendered card and code, and opens a glossary without losing lesson state. Tabs use the installed Radix `data-state` contract for selected styling. Code scroll is contained; modal definitions scroll independently; close and step controls are at least 44px. The drawer uses a single trigger for focus restoration, a visible title, focus containment and Escape. No added animation, autoplay or quiz gate. Current step and answer status do not claim mastery or review.

See [Frontend pilot](../academy/FRONTEND-PILOT.md) for ownership, responsive behavior, verification requirements and rollback. Browser evidence belongs to the exact PR head; manual screen-reader, physical-device and learner acceptance remain explicit owner-review work. This scoped adoption is not approval for every Academy lesson or any Design Lab engine.

## Project discovery comparison (November 8, 2026)

- **Source:** `lib/component-options.ts` families `summaries`, `context`, and `process-illustrations`; existing lessons in `lib/component-lessons.ts`; `FeaturedSideQuestStrip`; `ProjectsDirectory`; `ProjectsSystems`; `ProjectEvidence`. No new registry family or dependency.
- **Lab destination:** `components/design-lab/project-discovery-comparison.tsx`, mounted on `/design-lab` and in the component-lesson explorer. Status: lab prototype.
- **Public destination:** Home keeps one Side Quest and adds the existing problem, contribution, and intended value. Side Quests keeps the sage scroll-snap strip, now with those facts, lifecycle text, an approved sample when one exists, category filters, and previous/next. `/projects` keeps the searchable directory and shows stage, technologies, and an approved sample on the card. Work stays on `WorkExplorer`.
- **Decision:** Reuse the public records. Do not invent screenshots. The Embla carousel stays a lab lesson so Side Quests does not copy the Work carousel.
- **Phone / tablet / desktop:** Strip cards are one across on a phone, two from 640px, three from 1024px. Directory cards stack, then two columns, then three. Controls stay at least 44px. The lab width select caps the example at 375 and 768px.
- **Keyboard and motion:** Pressed filters, labeled previous/next, disabled ends, no autoplay. The sheet uses the installed dialog focus trap. Reduced motion uses an instant scroll and a zero-duration carousel. Empty filters explain how to reset or open the directory.
- **Verification:** `lib/component-lessons.test.ts`, `lib/featured-work.test.ts`, `tests/visual/project-discovery.spec.ts`, and `tests/site/project-presentation.spec.ts`. Viewport, zoom, and screen-reader results belong in the PR. Lab availability is not approval to replace the directory.
- **Rollback:** Remove the comparison section and the seven lessons, and restore the previous strip and directory card markup. Routes stay the same.

## Case-study evidence storytelling comparison (November 9, 2026)

- **Status:** Design Lab teaching specimen, not adopted on public case-study routes. Roadmap #322.
- **Source:** existing `ProjectEvidence`, `ProjectPreview`, `directoryProjects`, `getProject`, canonical case-study pages, and current brand tokens. No new package, registry family, images, or invented claims.
- **Implementation:** `components/design-lab/case-study-evidence-comparison.tsx`, Storybook specimen and bounded visual/browser test. Compare story-first vs evidence-first layouts with two existing examples: Secret Scanning Atlas and Account Intelligence.
- **Boundary:** Atlas shows a fixed illustrative table, not live scanning or proof of vendor gaps. Account Intelligence uses a fictional browser walkthrough with no live sources or outbound sending. Do not conflate this portfolio example with a separately deployed Account Signal Engine.
- **Responsive / accessibility:** Normal document reading order, native pressed buttons, visible titles and sample captions, no autoplay, no added animation. Verify focus, 375/768/1280 widths, 200% zoom, reduced-motion settings, and real screen-reader use before adoption.
- **Decision gate:** After evidence and UX approval, pilot only one case study at a time. Keep the existing public contents links and source attributions; prefer existing approved figures over synthetic product screenshots. Rollback by removing the single Lab mount and specimen.

## Atlas evidence reading guide (November 9, 2026)

- **Scope and source:** First public case-study pilot from the evidence-storytelling Design Lab comparison (#327). Reuse the existing `AtlasCase`, `CoverageExplorer`, `CaseStudyContents`, source attribution anchors, and brand tokens. No new dependency or screenshot assets.
- **Reader task:** Before using the table, distinguish what the fixed sample actually contains from what it cannot prove. The compact guide identifies three sources and five credential types, explicitly excludes live detection, complete coverage, vendor gaps and monitoring, and links to the pre-existing cell definitions and attribution.
- **Behavior:** Native links and document reading order, no autoplay or motion. Guide stacks on narrow screens and uses a three-column definition list at wider widths; no page-wide overflow expected.
- **Acceptance:** Production build, lint, tests and site Playwright, 375/768/1280/200% zoom and keyboard/real screen reader review. No approval is implied by CI alone.
- **Rollback:** Revert the guide-only change inside `components/atlas-case.tsx`; existing table, route, source links and contents remain unchanged.

## Account Intelligence reading guide (November 9, 2026)

- **Scope:** Companion public case-study pilot to the Secret Scanning Atlas evidence guide, using existing Account Intelligence page content. No new screenshots, metrics, libraries, registry entries or external connections.
- **Reader task:** Separate the fictional on-page walkthrough from proposed production architecture and unmeasured business outcomes before a visitor explores the page.
- **Adoption:** A native three-part definition list below the introductory project example, with existing fragment links to the workflow, architecture and success-measures sections. No additional motion or application state; reuse ivory/sage/copper tokens and the existing contents navigation.
- **Evidence boundaries:** Demo is browser-only and fictional; source integrations, database, CRM and sequencer are planned, not connected; usage and pipeline outcomes are proposed measures, not results.
- **Acceptance:** Verify lint, tests, production build, site Playwright, 375/768/1280 and 200% zoom, keyboard focus and real screen-reader behavior. Public adoption is limited to this case-study reading guide; future interactive galleries require their own approval.
- **Rollback:** Remove the guide markup without affecting the original workflow, architecture, metrics, case-study anchors, or links.

## Competitive Intelligence Engine case-study UX follow-up (2026-11-03)

**Source:** `components/competitive-intelligence-case.tsx`, `components/competitive-intelligence-workflow.tsx`, and the existing reusable `PortfolioExample` disclosure. **Destination:** `/work/competitive-intelligence-engine`. Reuses the established disclosure, responsive tabs/select, session-only state and summary-card patterns, with no additional dependencies.

**Reader task:** Understand a source-backed competitive conversation without mistaking fictional approval controls for real product functionality.

- Put the primary five-step workflow ahead of the optional four-step learning exercise. The optional exercise now clearly explains that it is instructional and independent of the five-step workflow.
- Add a non-persistent session takeaway under the five-step panel that shows the selected provider, current local review flags, a suggested discovery question, outstanding verification gaps, and the count of notes approved within this demo only.
- Name the active workflow and brief tab panels independently of desktop-only hidden tab labels so assistive technology can identify them at narrow widths.
- Use minimum 44px controls for category filters, review/history, submission and local approval actions. Retain keyboard Arrow/Home/End operation on desktop and native select operation on phones/tablets.
- Privacy: all user entry remains in React in-memory state, no backend, localStorage, analytics payload, or persistence. Submission, review and approval do not produce real field guidance. Refresh resets session state.
- Responsive behavior: preserves existing 320/375/640/768px selector and 1280px desktop tabs. Summary follows active content in both layouts. Reduced motion unchanged. No new animations.
- Verify in `tests/site/competitive-workflow-mobile.spec.ts`: reader order, stage/brief accessible names, 44px review control, local review transitions, provider switching, reset on reload, and page-level overflow. Manual screen-reader and 200% zoom remain required before merge.
- Rollback: revert the focused PR, no migrations or external data.

## Feedback overview and theme comparison · 2026-10-29

Owner: portfolio maintainer. Status: draft implementation, not merged or deployed.
Destination: existing `CustomerFeedbackWorkflow` inside `CustomerFeedbackCase` at
`/work/customer-feedback-intelligence`.

- Task: understand the fictional workflow before entering it and compare theme volume without treating it as urgency or a product commitment.
- Adapted references: [Magic UI Bento Grid](https://magicui.design/docs/components/bento-grid) for the asymmetric overview; [Mantine stats](https://ui.mantine.dev/category/stats/) for number/label/explanation hierarchy; [Tremor BarList](https://www.tremor.so/docs/visualizations/barlist) for horizontal category comparison.
- Reuse decision: extend the existing local workflow, frames and synthetic fixtures. These are layout-pattern adaptations, not imports or installations of those libraries. No third-party source copied; no new package, motion dependency or license notice required. Existing workbench families: summaries and measurement.
- The workflow overview uses one wide explanatory card plus two compact fixture counts, derived from existing arrays. Counts are explicitly fictional. Theme bars use existing sample signal counts, with a common maximum across all themes. The comparison stays labeled as all themes when the detailed card filter changes.
- Text labels and counts carry every value; bars are decorative to assistive technology. No hover-only information, animation, live feed, model call, persistence or send action added.
- Phone: stacked overview and wrapping copy. Tablet: two-column overview. Desktop: four-column layout with the explanatory card spanning two columns. Existing tab controls and keyboard handling are retained.
- Delivery tier 1: isolated presentation refinement of an existing demo; no new journey, data interface or dependency. No new Linear issue.
- Verification: strict isolated TypeScript passes; isolated Vite/Tailwind component build passes; two synthetic React-render tests pass for derived/fictional counts, theme labels and interpretation caveats. This is not a full Next.js application build or repository lockfile validation.
- Added `tests/site/customer-feedback-summary.spec.ts` for 375/768/1280px, stable comparison under filtering, keyboard navigation and visibility with reduced motion. Browser execution blocked: Playwright Chromium executable is absent. Full repository CI, real route, 200% zoom, contrast and screen-reader verification remain pending.
- No overlap with open PR #218's workflow source; that PR also appends to this adoption document, so reconcile append-only documentation changes before merge. Rollback: revert the workflow, browser test and this entry.

Follow-up: theme bars now act as 44px review buttons opening the existing decision view. The selected theme and its supporting feedback stay linked through the existing openTheme function. Both theme review and inbox record selection request focus on the destination panel; arrow-key tab navigation retains its existing focus behavior. The common bar maximum is computed once. Three isolated tests now pass, including invoking the real theme handler with mocked DOM focus to verify destination and selected theme; this is not browser focus verification. Strict isolated TypeScript and component build pass. The browser test now covers drill-down focus; execution remains pending.

## Hiring evidence reading path (PR #359, KRU-364; proposed)

- Audience/task: a hiring reader evaluating enterprise selling, early GTM ownership and leadership direction should reach the contribution, decisions and evidence with one Work-card expansion.
- Reuse/adapt: retain `WorkExplorer` and its existing Radix disclosure, hashes, close/focus-return logic and shared `ProfessionalCaseStudy`. Adapt `editorial/case-band-steps.tsx` to render all five fields and connections without its nested native disclosure. Keep evidence labels, field order and privacy boundaries.
- Composition: phone uses one story column; tablet/desktop use two columns from the existing `sm` breakpoint, with evidence spanning both. No new motion, dependency, global navigation or state. Essential prose does not require a second activation. Outer close/switch/focus behavior stays with the existing component.
- Home reuses the current three role-proof cards, an ordinary career link and a labeled Field Notes aside. The latter is an illustrative sales-motion approach, not employer execution evidence. Quantcast and Das Keyboard wording comes from the public career record.
- Field Notes reuses its existing card grid and Link components: Build the Motion, Enterprise Deal and Multithreading first; remaining published reading follows under a separate heading; all existing playbook sections and anchors remain.
- Contact reuses the existing form, calendar and email actions. No submission or delivery behavior changes.
- Verification: updated existing source guards and browser expectations; record actual executed checks in PR #359. Full current-checkout build, responsive browser, keyboard, zoom and reduced-motion checks remain pending until executed. This entry describes proposed code, not a shipped adoption.
- Rollback: revert the focused refinement commit. Owner review precedes merge and production release.


## Storybook accessibility pilot (KRU-367; under review)

- Task: inspect accessibility results for existing shared interactions and fail the existing visual job when a named pilot state reports a violation.
- Reuse: actual SiteHeader, InquiryForm and WorkExplorer mounted by components/accessibility.stories.tsx; existing Storybook, framework navigation stubs, Playwright projects and Visual QA job. No new public component family or test framework.
- Dependencies: version-matched @storybook/addon-a11y 10.6.8 for the panel; @axe-core/playwright 4.14.1 for explicit CI assertions. Source and rights review: storybook-accessibility.md.
- Behavior: fullscreen story wrappers exercise actual phone/desktop media queries. Phone menu checks keyboard opening, Escape and focus return; each Work disclosure checks expansion and focus return. Form error feedback is simulated with a local intercepted response.
- State: proposed, not shipped. No new production route, telemetry, email delivery or claim of WCAG conformance. Actual commands/results and unresolved manual review belong in the PR.
- Rollback: revert the scoped addon configuration, development dependencies, story/test and guide changes. Existing application interactions and the prior visual suite remain independently owned.

## Homepage hiring decision and featured lesson preview

The homepage adapts the Build the Motion guide’s ordered phases into a static sequence and highlights the first hiring decision. Both pages use `lib/field-notes/sales-motion.ts`. The homepage link continues to the full Field Note. The stages stack on phones and sit side by side from the small breakpoint.

A Key’s Day uses the existing `ProjectEvidence` and `ProjectPreview` slots. The preview paraphrases the public case study’s fictional Detect and Verify steps in selectable text. It needs no image download, external lesson access or interaction. Builder Academy uses the existing lesson anchor with a decorative down arrow. The source material, verification results and release state are recorded in the implementation PR.

## Field Notes discovery and coaching

The discovery notebook pairs a numbered contents list with keyboard-operable tabs and a ruled writing area. A native disclosure holds the index on phones. The accepted Field Notes notebook uses its original local stylesheet and embedded-font licenses. The coaching page uses the portfolio breadcrumb, page shell, editorial headings and native disclosure. Both entries use the same fictional buyer. The coaching handoff opens a separate tab and uses a fixed public address. Call text stays in the open document until the visitor copies or downloads it.

## Field Notes index and Playbook Library

The index starts with the seller’s notebook and the manager’s coaching exercise for the same fictional call. The two actions share one panel on phones and wider screens. Notes from the field follows immediately, with linked titles and short summaries. Sales guides use compact rows, including the fictional GitHub case. One link opens the Playbook Library for sales and marketing outlines and planning calculators. Professional work and contact links close the index.

Adapted the Field Notes portion of PR #386 for the current notebook and coaching routes. The index uses the collection illustration, existing color tokens, a paired mobile-first panel and native links. The library uses the existing section menu and native disclosures. Each outline has a shareable fragment. Legacy fragments on the index forward to the library and expose ordinary links without JavaScript. The calculator inputs and calculations are unchanged.

## Workshop automotive landing · KRU-397 (proposed)

Reuse `PageMain`, `CollectionBreadcrumb` and the existing editorial card treatment for the Workshop entry and the automotive reading page. Adapt the existing Field Notes `OnThisPage` pattern for populated automotive sections and place `WorkshopExplorer` on the automotive route. The parent card uses the same car artwork as a decorative illustration. The explorer connects each numbered hotspot to a simplified component outline and a plain-language explanation. Labeled buttons provide the same selection by touch and keyboard. The reading order borrows the purpose, context and decision structure of a guide. It includes no repair procedures. The body stays in one reading column with a two-column system explainer on wide screens and stacked content on phones. Mobile section navigation uses the existing keyboard-accessible disclosure. The theme tokens and reduced-motion behavior come from the existing components. There are no remote loading or authenticated states.

### Workshop car artwork provenance

The shared car body uses [Innerscene’s original SUV side elevation](https://www.innerscene.com/tools/library/drawings/suv-side-cad-block-571d5198) under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The source DXF was checked on December 2, 2026. SHA-256: `1047605d05d036d8d5a23184e3a69079acea2597faf1d7c0556915e88e946d88`. Its five polylines and four circles were converted to SVG geometry, scaled into the existing view box and colored with theme tokens. The source depicts a generic exterior. The four educational overlays are original approximations and do not establish a vehicle layout or service procedure.

## Capabilities, Field Notes and Connect icons (shipped in #449)

- **Source:** installed `lucide-react` (static outline, `aria-hidden`, `focusable="false"`, beside visible text, as on About) and the existing Keyline `ArrowUpRight`. Motion reuses the existing `.nudge-link` class and `group` hover/focus. No new dependency.
- **Destinations:** `components/capability-icon.tsx` on `/capabilities` cards and capability detail headers; status icons and external-link arrows in `components/editorial/source-and-evidence-panel.tsx`; outline icon in `components/field-notes/playbook-outlines.tsx`; arrow nudge in `components/field-notes/next-step.tsx`; QR and download icons plus arrow nudge in `components/connection-card.tsx`.
- **Decision:** adapt. The icons help readers scan the capability index and see each evidence block's purpose. "Illustrative model" uses the same flask as the sample-data marker. Source links now announce "(opens in a new tab)". No LinkedIn logo, because Lucide ships no brand marks.
- **Motion:** arrow nudges only (`.nudge-link`, already off under reduced motion).
- **Verified (dev server, Chromium):** screenshots of `/capabilities` (1280px), `/capabilities/revenue-strategy` (375px), `/field-notes/ai-in-the-sales-cycle` (1280px), `/field-notes/playbooks` (1280px) and `/connect` with the QR panel open (375px), with no horizontal overflow or page errors. Not yet checked: 768px, 200% zoom, screen reader, and the Playwright site suite.
- **Rollback:** revert the PR.

## Revenue side quest icons and motion (shipped in #448)

- **Source:** installed `lucide-react`, reused as in the About interest symbols (static outline beside visible text, `aria-hidden`, `focusable="false"`). Motion copies the existing `.card-lift` timing and the `rise-in` scroll-timeline pattern in `app/globals.css`. No new dependency.
- **Destinations:** category filter chips in `components/projects-directory.tsx`; workflow tiles in `components/gtm-revenue-system.tsx` (`/projects` and the three GTM Revenue OS profiles); new `components/sample-data-note.tsx` for synthetic figures on directory cards and the Revenue OS box.
- **Decision:** adapt. Icons help readers scan categories and workflows; the label always carries the meaning. The sample-data label replaces repeated "fixture" prose with one consistent marker.
- **Motion:** a 1px accent line between Revenue OS tiles draws once (420ms, scroll-linked where `animation-timeline: view()` is supported). It's a decorative pseudo-element, shown only at 768px and up, and present without animation under reduced motion. The card arrow uses the existing `.nudge-link` class, which is already off under reduced motion.
- **Responsive:** tiles stack with no connector below 768px. Chips wrap as before; the mobile selector has no icons.
- **Verified (dev server, Chromium):** 375px and 1280px screenshots of `/projects?category=revenue` and `/work/revenue-planning-simulator`, with no horizontal overflow or page errors, and a reduced-motion render. Not yet checked: 768px, 200% zoom, screen reader, and the Playwright site suite (`next build` can't fetch Google Fonts in the agent sandbox).
- **Rollback:** revert the PR.

### December 9, 2026 · Portfolio concision and Academy entry (KRU-413)

The Home destination cards, Work examples, categorized About tools and Projects directory reuse their existing components. The GTM Revenue OS feature follows the filter results. Academy reuses the lesson catalog, path picker and lesson panel. The catalog opens first on every screen size. A lesson link, path selection or same-tab resume action opens the existing reading view. Keyboard selection focuses the lesson heading or the requested section. Returning to the catalog focuses search. Verification and release status belong in the implementation PR.


## Leadership evidence refinement — KRU-364 (Phase 1 proposal)

- Maintainer: portfolio owner. Home `/`, Experience `/experience`, About `/about`. Reuse the existing editorial link/card treatment in `app/page.tsx`, the existing `WorkExplorer` disclosure with `BentoGrid` and Radix, and `LeadershipLevels`. `lib/work/short-stories.ts` owns one shared highlight record for each existing story and its anchor. No new component family, external source, dependency, tracking, or interaction.
- Task: hiring readers can scan three real outcomes and open the original Experience story rather than encounter duplicated studies. Actual work is distinct from illustrative Field Notes and proposed future operating responsibilities. Preserve PR #500’s streamlined layout and KRU-434’s single Experience timeline.
- Phone and tablet: compact proof links and peer Work cards stack in reading order through 1023px; opened story remains next to its trigger. The approved Home portrait is hidden below 640px and placed beside the copy from 640px, not in a second hero row. About's decorative orbit originally hid below 768px in this release; the subsequent About mobile fix restores it beside the phone heading, with the existing desktop placement unchanged; Experience art is hidden below 1024px. Heroes have tighter vertical spacing and balanced headings/paragraph wrapping. At 1024px and above, three equal-weight Work cards share typography, color, padding, and aligned outcomes/actions; three Home evidence links share label, outcome and arrow baselines. This supersedes the earlier lead-card hierarchy for the three peer hiring outcomes only. Existing responsive disclosure, keyboard focus return and native link actions are retained. No new animation, loading/empty/error state or brand change.
- Status: proposed until review/merge. Verify native site tests, all three deep links, focus, reduced motion and viewport reflow. Manual zoom, real-device and screen-reader acceptance remain separate. Rollback: revert the focused PR, leaving date correction and existing route redirects intact.


## Home and About mobile reading continuity (owner-approved follow-up in PR #507)

- Reuse `PageMain`, `BrandAvatar`, `CelestialFrame`, `OnThisPage` and existing responsive styles on `/` and `/about`. The existing owner-approved `/brand/avatar/home-portrait.webp` is shared by both heroes through one source definition. Both render one meaningful portrait beside the headline on phones with body and actions at full reading width; wider layouts retain a larger framed illustration beside the introduction. About's frame follows the site theme while Home retains its dark editorial surface. No new asset, dependency, portrait variant or content claim.
- On phones, normal document scrolling stays native; disable both pages' scroll-linked section entrances, fixed background and scroll-triggered header height changes. Keep the sticky section menu on About, native disclosures, keyboard links and focus behavior. Desktop motion and other routes remain unchanged.
- Verification: existing Home/About image/theme/viewport checks require a loaded approved portrait at every width, and mobile touch regression exercises both routes, both scroll directions and menu recovery. Real iOS Safari and manual zoom remain separate acceptance gates. Rollback: revert this scoped follow-up. This supersedes the earlier hidden-mobile-portrait and orbit-only About treatment.
