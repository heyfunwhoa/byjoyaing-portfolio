# Workshop content preparation

KRU-397 Phase 4. The pipeline prepares a reviewed release candidate. The existing Keystatic editorial and GitHub release process owns import, preview, merge, and publication.

## Run privately

Use Node 22 or newer. Create a restricted directory outside any Git checkout. Grant a Notion integration read-only access to the selected page and provide `WORKSHOP_NOTION_TOKEN` and `WORKSHOP_NOTION_PAGE_ID` through the local secret environment. Keep those values out of shell history and logs.

```sh
umask 077
workshop_private=$(mktemp -d)
node scripts/workshop/cli.mjs retrieve "$workshop_private/source.json"
node scripts/workshop/cli.mjs draft "$workshop_private/source.json" "$workshop_private/brief.json" "$workshop_private/draft.json"
node scripts/workshop/cli.mjs export "$workshop_private/source.json" "$workshop_private/brief.json" "$workshop_private/approval.json" "$workshop_private"
```

The retrieval accepts an explicit page, including a database row exposed as a page. It reads properties and paginates blocks, including nested blocks. Select linked pages and rows explicitly as their own sources. File and embed metadata stay in the private snapshot. The adapter does not download media or follow arbitrary URLs. An already authorized connector can supply a private excerpt snapshot of the same shape when no local integration token is available.

## Write the editorial brief

The brief is private JSON with `packageId`, integer `version`, public `owner`, `claims`, and `variants`. See the synthetic fixture in [pipeline.test.mjs](../../scripts/workshop/pipeline.test.mjs) for a complete example.

- A claim has a stable `id`, public `statement`, `kind`, and a private anchor comprising `blockId` and an exact `excerpt`. For a page property, use its property ID. The pipeline checks the excerpt against the selected snapshot. The human reviewer assesses whether it actually supports the statement.
- `verification` records status, date, reviewer, support, limitations, confidence, and review trigger. Technical and resource claims require a public citation at verification. Citations carry publisher, locator, link-only rights, and use. Record original evidence and any rights details in the private source record.
- A variant has a stable `slug`, `format`, `title`, `summary`, `systems`, `paragraphs`, and `claimIds`. It can reference other content slugs and approved image assets. Use the existing Workshop terminology across vehicles. Author the paragraphs in your own voice. Optionally author reusable paragraphs once in `copy` entries with `id`, `text`, and `claimIds`. Variants select and order these by `copyIds` and can append format-specific paragraphs. The pipeline carries selected copy’s claim references into each record. Optional AI assistance belongs to this editorial step. The CLI makes no model calls.
- Asset references use a public path under `/images/workshop/`, alternative text, `owner-approved` rights, and a SHA-256. Review the image for rights, visible identifiers, and metadata before placing a sanitized copy in the public asset directory. Export verifies the selected bytes. It does not copy or sanitize private media.

Drafting normalizes whitespace and Unicode, collapses same-format duplicate bodies when claims and assets agree, and rejects conflicting slug reuse. Duplicate checks apply within a package. Check existing slugs and related links at import. Personal suggestions, author-supplied prose, and source-supported technical claims still require a human read.

## Review and export

Read the private snapshot and draft together. Use the [Technical Docs claim provenance standard](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/standards/source-verification-v1.md). Check every material claim, its applicability, its supporting passage, and its rights. Review identifiers, third-party names, addresses, quotes, photos, and references. Pattern detection catches common leaks. A human must still check context, personal details, and source permissions.

Write a separate approval file only after inspection. Set `decision` to `approved`, copy the draft’s `reviewDigest` into `digest`, and provide `reviewer`, `reviewedAt`, `reviewDue`, and explicit `privacyReviewed`, `provenanceReviewed`, and `rightsReviewed` flags. This is a local operator attestation. Export recomputes the draft from its source and brief. A change to either invalidates the approval. Referenced claims must be verified by the review date.

An export creates a new `packageId-vN` directory with portable JSON, Markdown, Keystatic records, and a SHA-256 manifest. One claim index serves every variant. Private identifiers, raw notes, excerpt anchors, attachment metadata, and the approval digest stay outside the exported package. Keep versions immutable. Increment the version and review again when changing a package.

## Manual portfolio handoff

After approval, copy the reviewed Keystatic article records from `keystatic/workshop-articles/` into `content/workshop/articles/` and the shared evidence file into `content/workshop/evidence/` in a reviewed content change. The collections expose those records to the existing editor. Generated records carry editorial status `review`. Opening or importing a record does not add a public route. A consuming portfolio page, review preview, and release approval remain separate steps. Re-review content edited in Keystatic before release.

## Acceptance evidence

| Check | Observed result |
|---|---|
| One existing RAV4 note to three drafts | The connected Notion read provided the front suspension research. One private excerpt snapshot produced a garage story about comparing assembly listings, a practical tip about checking what comes in the box, and an annotated TRQ resource. Three records reused two evidence claims. The TRQ annotation scopes verification to the note and title/publisher metadata. The walkthrough and individual fitment remain open. |
| No private duplication or release | The demo used a temporary private snapshot and brief outside the checkout, then removed them. No source identifiers, raw excerpts, credentials, or repair records were added to Git. Real content stopped at draft. No owner export approval was assumed. |
| Read-only access | Synthetic requests verify GET-only access to Notion, nested blocks, page properties, pagination, and redirect rejection. The real demo used the connected Notion read because the CLI integration token was not configured. |
| Privacy and provenance | Tests cover excerpt matching, blocked private patterns, private fields excluded from the public projection, unsupported photos, disputed claims, and approval invalidation when the snapshot changes. The reviewer still owns contextual redaction. |
| Export and editor compatibility | A synthetic approval produced JSON, Markdown, Keystatic article and evidence records, and manifest. The existing Keystatic reader parsed the article and linked evidence. A second export to the same version and a draft write into the checkout were both denied. |
