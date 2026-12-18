# joy. Brand System v1

**Status:** Proposed implementation standard for review.  
**Owner:** byjoyaing-portfolio.  
**Scope:** Public personal brand and reusable visual language for the portfolio and independently built products.  
**Does not do:** force every product to share identical UI, replace product-specific UX, publish the private Joy Index, or claim unheld roles.

This document extends the canonical [brand guidelines](brand-guidelines.md). When they conflict, the brand guidelines win until both are updated in one reviewed change.

## 1. Brand architecture

### Parent identity

- **Signature:** `joy.`
- **Name:** Kristen Aing
- **Professional positioning:** **Revenue & GTM Leader · Curious Builder**
- **Brand expression:** *Curious by nature. Builder by instinct.*
- **Guiding philosophy:** **People first. Problem-driven. Systems-minded.**
- **Purpose:** Help people see what’s possible and give them the clarity, confidence, and tools to move forward.
- **Practical promise:** Make complex work clearer and reduce unnecessary friction so people can build, buy, and adopt security with confidence. Apply the evidence and message-use rules in the canonical [brand guidelines](brand-guidelines.md).
- **Learning practice:** **Learn → Build → Iterate**

### Three operating modes

These are modes of operating, not separate job titles or sub-brands.

1. **Strategist:** understand buyers and markets, identify useful patterns, and turn that insight into clear messaging and practical resources.
2. **Leader** — align people, decisions and execution; coach and develop others.
3. **Builder** — turn ideas into useful experiments, tools and repeatable systems.

### Content themes

**People · Strategy · Systems** remain the durable content lenses. Content marketing follows the supporting-capability and evidence rules in the canonical [brand guidelines](brand-guidelines.md).

### Product-family model

Use a **branded-house** relationship:

- `joy. / Portfolio`
- `joy. / Builder Academy`
- `joy. / stack atlas` (repo: security-market-map)
- `joy. / Account Signal Engine`
- `joy. / GTM Revenue OS`
- `joy. / secret scanning atlas`
- `joy. / partner atlas` (repo: channel-territory-mapping)

The parent identity supplies recognizable DNA. The atlases share kristenaing.com's base colors and carry one accent each; see [Atlas family](brand-guidelines.md#atlas-family).

## 2. Shared visual grammar

The primary non-person visual system is abstract connected geometry. Use these motifs consistently:

| Motif | Meaning | Preferred use |
| --- | --- | --- |
| **Node** | person, idea, account, source, evidence or decision | maps, diagrams, navigation accents |
| **Line** | relationship or flow | connections that are also explained in text |
| **Orbit** | exploration and perspective | editorial framing; never continuously spinning |
| **Path** | progress, sequence or choice | journeys, learning, execution |
| **Module** | system or reusable building block | Builder, workflows, architecture |
| **Spark** | discovery or insight | small emphasis only |

Rules:

- Geometry supports meaning; it never substitutes for labels or evidence.
- Favor thin rules, restrained nodes, asymmetric editorial composition and generous negative space.
- Avoid literal planets, star fields, sci-fi interfaces, decorative network clutter, stock SaaS diagrams and gratuitous 3D.
- Bronze is an accent, not a canvas.
- A product may alter composition or a secondary accent, but shared motifs should remain recognizable.

## 3. Foundation palette

The color tokens live in one place: the **Colors** table in the canonical [brand guidelines](brand-guidelines.md#colors), with the atlas rules in [Atlas family](brand-guidelines.md#atlas-family). `app/globals.css` is what ships. This file no longer keeps its own copy, because the copy here had drifted (older charcoal, copper and sage values).

Product-specific colors beyond the shared base and the one accent are allowed when:

1. they serve a domain or data meaning (for example, chart series);
2. they meet contrast requirements;
3. they do not redefine the parent brand or borrow another atlas's accent;
4. their local tokens remain documented in the product repo.

Do not add another parent-brand color without an explicit brand-guide change.

## 4. Typography

### Parent defaults

- **UI / brand sans:** Geist
- **Technical mono:** Geist Mono
- **Editorial serif:** one deliberate family may be introduced later after review; do not proliferate multiple unrelated serif families before that decision.

### Product rule

A product may use a distinct heading or display face when it materially supports the product character. Record the exception locally.

Until an editorial serif is approved, avoid treating Source Sans, National Park, Iowan/Palatino and other current experiments as shared brand defaults.

## 5. Illustration system

### Preferred hierarchy

1. Real screenshots, diagrams and sourced artifacts when showing actual work.
2. Abstract brand illustrations when explaining concepts.
3. The personal avatar only when a human/personal presence adds value.
4. Real photography when genuinely useful and properly sourced/owned.

### Abstract illustration rules

Use:
- nodes, paths, modules and sparse geometry;
- the foundation palette or a documented product accent;
- flat vector or restrained editorial depth;
- strong negative space;
- one clear idea per composition.

Avoid:
- generic professionals at laptops;
- literal business charts as decoration;
- giant magnifying glasses, mountains, globes or lightbulbs unless the object is actually meaningful;
- fabricated product UI;
- excessive text embedded in generated art.

### Operating-mode concepts

These are conceptual directions, not required literal assets:

- **Strategist:** scattered signals becoming a legible pattern.
- **Leader:** separate nodes becoming aligned around a shared direction.
- **Builder:** modular pieces becoming a coherent reusable system.

## 6. Personal avatar

The avatar remains an optional personal-brand asset, not the primary visual system.

Use the avatar where a human presence helps, including approved Home, About and connection-card placements. Home and About reuse the same owner-approved hero illustration with static orbital framing. Follow the current [placement inventory](../design/component-inventory.md) and existing likeness and accessibility rules in [avatar-system.md](avatar-system.md). Do not require avatar variants across every product.

## 7. Signature and lockups

Use `joy.` as the personal signature.

Preferred naming patterns:

- **Kristen Aing** — clarity-first contexts, metadata, accessibility and professional documents.
- **joy.** — signature / brand mark.
- **joy. / Product Name** — optional family attribution in product marketing or portfolio presentation.

Do not create independent product logos solely to make every repo feel branded. Product wordmarks may remain typographic until a clear need exists.

## 8. Iconography

Default direction:

- simple line icons;
- consistent visual weight within a surface;
- rounded or neutral joins rather than cartoon styling;
- no decorative icon if text is clearer;
- icons never replace accessible labels.

Lucide or an equivalent existing library may remain the implementation default. Brand distinction should come primarily from composition, tokens and geometry rather than a custom icon library today. Institution logos are separate identifying marks, not generic icons. Follow the canonical brand guide and the [education asset provenance](../../public/logos/education/README.md); retain official proportions and colors.

## 9. Motion identity

Motion should feel like **connect → reveal → assemble**, not bounce or spectacle.

Preferred:
- short line draws;
- node reveals;
- gentle directional nudges;
- modules assembling;
- progressive disclosure.

Avoid:
- infinite orbital motion;
- decorative parallax;
- constant pulsing;
- animation that suggests data changes when none occurred.

Always preserve `prefers-reduced-motion`.

## 10. Photography

Use real photography sparingly.

Preferred:
- authentic headshots;
- event/speaking images;
- work/process imagery that the user owns or may publish.

Avoid:
- generic stock office photography;
- AI-generated people presented as real;
- staged “executive at laptop” imagery.

When a concept does not require a person, prefer abstract illustration or a real artifact.

## 11. Data visualization identity

Charts and evidence states are part of the brand because the portfolio increasingly communicates research, GTM planning and technical evidence.

### Semantic states

Do not hard-code these to a single color across every product yet. Preserve the semantics first:

- **Verified / reviewed** — strongest readable state.
- **Vendor-reported / self-described** — visibly distinct from independently verified.
- **Unknown / insufficient evidence** — neutral, never implied negative.
- **Stale** — visible recency warning.
- **Corrected / superseded** — retain provenance and make change history visible.
- **Hypothesis / illustrative model** — clearly labeled and visually separate from observed facts.

Rules:
- Never use color alone to encode state.
- Preserve labels, provenance and original-source links.
- Reserve red/green for actual semantic need; do not use them merely because a chart library defaults to them.
- Each product owns its exact accessible chart palette.


### Visualization structures inspired by visx

Reference: [visx gallery](https://visx.airbnb.tech/gallery), with upstream [example source](https://github.com/airbnb/visx/tree/master/packages/visx-demo/src/pages). These are candidate compositions in the existing [component catalog](../../lib/component-options.ts), not installed packages or completed product integrations.

| Reader question | Structure | Intended fit | Meaning boundary |
| --- | --- | --- | --- |
| Which category has more? | Horizontal bars with exact values | Portfolio feedback examples; Atlas counts | Counts are not business impact or detection effectiveness. Keep synthetic labels visible. |
| What makes up the total? | Stacked bars | Revenue OS modeled ARR components | Only additive values with the same unit; show losses separately or in a properly signed bridge. Never stack ending balances across time. |
| Where is evidence missing? | Labeled coverage matrix inspired by heatmaps | Atlas capabilities; stack atlas comparisons | Evidence states are categorical. Unknown, not evaluated, unsupported and conflict are distinct; no invented numeric score. |
| What changed, and when? | Line chart or dated event timeline | Account Signal history; Revenue OS monthly scenarios | Timestamps, units and aggregation are explicit. No observation means a gap; a collection spike does not establish buying intent. |
| How do categories relate? | Tree with a readable outline | stack atlas hierarchy; a relevant portfolio explanation | Use only for parent-child relationships. Show overlapping categories as separate cross-links. Node size does not imply importance. |

Compose each figure as **question → plain-language takeaway → visual → exact values and source → optional detail**. A takeaway must be computed from the same data as the marks or explicitly editorial, never a fabricated conclusion.

For the portfolio, keep ivory surfaces, midnight ink labels and restrained bronze selection emphasis, with existing Geist typography. Quiet, mist and clay remain supporting surfaces, not automatic severity or confidence codes. Other apps retain their own documented tokens. Direct labels, symbols or patterns supplement color. Keep the orbit as editorial geometry; do not turn it into a skills radar.

On phones, wrap labels and use compact bars, an outline or a contained semantic table. At tablet and desktop widths, add plotting space rather than shrink text. Preserve exact-value access at every width. Hover is supplemental; required details need focus/tap controls or persistent text. Reduced motion must preserve the complete result without animation. Do not add drag-only brush/zoom, scroll interception or continuous movement.

Before adopting a live chart, verify zero baselines for magnitude bars, units and denominators, consistent comparison domains, empty/all-zero/negative values, missing history, long labels, source freshness and stale/error states. Retain a semantic data alternative. A screenshot is not accessibility verification.

Start with existing native HTML/SVG and installed chart components. Add individual visx packages only when a scoped implementation needs their layout or scale capabilities, after compatibility, license, bundle and accessibility review. The gallery is inspiration; it does not supply product data or automatic accessibility. Defer chord diagrams, streamgraphs, packed bubbles and treemaps unless a specific task makes them clearer than a table or simple chart.

## 12. Voice by context

The shared voice is confident, curious, warm, concise and evidence-first.

| Context | Emphasis |
| --- | --- |
| Homepage | warm, concise, confident |
| Professional case study | specific, commercial, evidence-heavy |
| Builder Academy | explanatory, curious, encouraging |
| Research / market maps | neutral, skeptical, precise |
| GTM tools | operational, direct, decision-oriented |
| LinkedIn / public posts | human, observant, lightly playful |
| Executive / interview material | concise, commercial, decisive |

Do not manufacture executive tone with jargon. Prefer clear decisions, tradeoffs and evidence.

## 13. Cross-product inheritance

### Mandatory parent DNA

Every public product should preserve:

- honest attribution and evidence boundaries;
- accessible interaction;
- restrained motion;
- source/provenance clarity where research is shown;
- editorial whitespace and hierarchy;
- an intentional relationship to the `joy.` family when presented in the portfolio.

### Recommended, not mandatory

- foundation palette;
- Geist;
- connected geometry;
- shared card radius;
- identical navigation;
- identical dark mode.

Product UX wins over cosmetic consistency.

## 14. Asset organization

Canonical brand assets belong in the portfolio repo.

Proposed structure:

```text
public/brand/
  signature/
  avatar/
  motifs/
  illustrations/
  social/
docs/brand/
  brand-guidelines.md
  brand-system-v1.md
  avatar-system.md
```

Only approved assets should enter `public/brand/`. Experiments belong in the design lab or a clearly labeled draft location.

## 15. AI-generation specification

AI image generation is an exploration tool, not the source of truth.

### Base direction

> Modern editorial vector composition for the joy. personal brand. Warm ivory background (#F3EFE6), midnight ink structure (#232936), restrained antique bronze accent (#8A6040), optional mist/clay/dusk supporting surfaces. Abstract connected geometry using nodes, thin paths, modules and generous negative space. Sophisticated, human, curious and systems-minded. No people unless explicitly requested. No text inside the image. No generic SaaS dashboard, stock business icon collage, 3D corporate render, sci-fi aesthetic, neon, giant lightbulb, globe, mountain, or decorative bar chart. Create one clear visual metaphor only.

### Variation prompts

- **Strategist:** signals converge into a meaningful pattern.
- **Leader:** independent elements align around a shared direction.
- **Builder:** modular elements assemble into a coherent system.

### Review gate

Before publishing a generated asset, verify:
- it belongs to the same visual grammar;
- it is not misleading;
- it does not contain malformed or hidden text;
- contrast/cropping works in the actual UI;
- a simpler SVG/CSS composition would not be better.

## 16. Adoption sequence

1. **Foundation:** approve this document and cross-repo inheritance rules.
2. **Asset pass:** create only the minimum signature/motif/social assets needed.
3. **Portfolio:** use abstract visual grammar where imagery adds meaning; do not redesign pages solely to insert artwork.
4. **Products:** audit one repo at a time. Preserve useful local identity and document intentional deviations.
5. **Data viz:** standardize evidence-state semantics before shared colors.
6. **Figma / reusable assets:** create after the rules stabilize, not before.
7. **Measure:** usability, comprehension and accessibility determine whether visual changes stay.

## 17. Adoption checklist

Before a public brand change:

- [ ] Professional positioning remains accurate.
- [ ] Strategist / Leader / Builder are modes, not inflated titles.
- [ ] People / Strategy / Systems remain content themes.
- [ ] Visuals use the shared grammar or document why not.
- [ ] Product-specific identity serves comprehension rather than novelty.
- [ ] No new parent color or font is introduced silently.
- [ ] Evidence states remain explicit.
- [ ] Keyboard, responsive, contrast and reduced-motion behavior are checked.
- [ ] Generated imagery contains no fabricated claims or misleading UI.
- [ ] Brand-guide and implementation tokens are updated together when fundamentals change.

