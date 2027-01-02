# Field Notes: short notes

**Issue:** KRU-449. **Related:** [Field Notes articles](field-notes-articles.md), the template for longer guides.

A short note is one JSON file in `content/field-notes/notes/<slug>.json`: a title, a date, a topic, one line and plain paragraphs. The newest published note gets the large spot on `/field-notes`. Older ones move into the dated list under it, with no page edits.

## Write a note

1. Start the site with the editor on: `KEYSTATIC_LOCAL=true npm run dev`.
2. Open <http://localhost:3000/keystatic> and choose **Field Notes: short notes**, then **Add**.
3. Fill in the title, one line and your note. Leave an empty line between paragraphs. Leave out customer names. Select **Create**. A new note is a **draft**: saved, but no page.
4. To preview, set the status to **published**, save, and open `/field-notes`. This only changes your copy. If the note's own page says "Page not found" right after you publish it, reload once.
5. Commit the file on a new branch and open a pull request. The note goes live after that pull request is merged and deployed.

The editor runs on your computer only. Editing from the live site is KRU-124 and is not turned on.

## What stays in code

- The two notes written before this editor, `rotation-audit` and `developer-workstations`, keep their own pages. Their titles, dates and lines for the list are in `lib/field-notes/notes.ts`. The dates are when each page was first committed.
- Topics are Selling, Coaching and Security. Reading time is worked out from the text, at about 220 words a minute.

## What the build refuses

An unknown field, a blank title, line or note, an impossible date, an unknown topic or status, or an address another Field Notes page already uses. Text renders as text, so links and formatting in a note show as typed.

## Rollback

- Local experiment: delete the file, or `git restore` it if it was already committed.
- A merged note: set the status to **retired** in a new pull request, or revert the one that added it. Its address then stops resolving.
