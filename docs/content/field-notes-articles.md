# Field Notes articles (template)

Writing a short monthly note? Use [Field Notes: short notes](field-notes-notes.md). This page covers longer guides with cards, steps and jump links.

**Issue:** KRU-449. **Related:** KRU-115 (the two Field Notes guide bodies, which keep their own pages).

A Field Notes article is one JSON file in `content/field-notes/articles/<slug>.json`. You edit it in the local Keystatic editor under **Field Notes articles**. One shared renderer, `components/field-notes/article-template.tsx`, turns it into the page at `/field-notes/<slug>`. The route is `app/field-notes/[slug]/page.tsx`.

Articles on the template now: `ai-in-the-sales-cycle`, `close-to-handoff`, `build-the-motion`. Pages with interactive exercises or bespoke components stay hand-built: `sales-coaching`, `enterprise-deal`, `multithreading`, `developer-workstations`, `playbooks`, `rotation-audit`, `work-stories`, and the discovery notebook.

## How to add or edit an article

1. **Run the site locally with the editor on.** From the repository root:
   ```sh
   npm ci                     # first time only
   KEYSTATIC_LOCAL=true npm run dev
   ```
   Without `KEYSTATIC_LOCAL=true`, `/keystatic` shows "Page not found".
2. **Open the editor** at <http://localhost:3000/keystatic> and choose **Field Notes articles**.
3. **Add or edit.** Select **Add** for a new article, or open an existing one. A new article starts as **draft**: the file is saved and checked, but it gets no page. Saving writes the JSON file in your working copy. It does not publish anything.
4. **Preview.** Set the status to **review** or **published**, save, and open `http://localhost:3000/field-notes/<slug>`.
5. **Publish through a pull request.** On a new branch, commit the JSON file, run `npm run lint`, `npm test` and `npm run build`, and open a pull request. The page goes live only after the reviewed pull request merges and Vercel deploys it.

To add the new article to the Field Notes index or the top-of-site links, edit `app/field-notes/page.tsx` in the same pull request. The sitemap picks up rendered articles on its own.

## Building blocks

The header holds the title, eyebrow, headline, opening paragraph, optional notes ("Use this when: …", optionally with a link) and jump links. After the header come one or more sections:

| Section | Use it for | Options |
| --- | --- | --- |
| Cards | Steps, workflows, phases, stage-by-stage plans | 2 or 3 columns; full or compact cards; numbering ("Step 1"); first card full width; a closing note. Each card can have a small label, a paragraph, a bold lead line, bullets, term/description pairs and footer lines. |
| List of short points | "What a team can standardize", short triggers | 2 or 3 columns; optional bold label per point |
| Call to action | A closing prompt with one button | Button text and a site path |

Every article ends with the evidence panel (Used in practice, Illustrative model or Exploring, plus the boundary sentence) and a next-step link. These are required so no article goes out without its evidence label.

## What the build refuses

The reader in `lib/field-notes/articles.ts` stops the build if a file has an unknown field, a required field left blank, a link that is not a site path starting with `/`, the same anchor twice, a jump link to a missing section, or a slug that matches a hand-built page. Draft and retired files are checked but get no page. As with the other Keystatic content, the editorial status is metadata. Merging the reviewed file is the publication decision.

## Rollback

- Unsaved or saved local experiment: `git restore --source=HEAD -- content/field-notes/articles`, then reload the editor.
- A merged article: revert the pull request, or set its status to **retired** in a new pull request. A retired article's address stops resolving, so link to a replacement before retiring a page people have shared.
