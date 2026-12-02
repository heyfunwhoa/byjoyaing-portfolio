import { createHash } from "node:crypto";
import { workshopContentFormats } from "../../lib/workshop/content-formats.ts";

export const digest = (value) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

const normalize = (value) =>
  value.normalize("NFC").replace(/\s+/gu, " ").trim();
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const formats = new Set(workshopContentFormats.map(({ value }) => value));
const sensitive = [
  /\b(?=[A-HJ-NPR-Z0-9]{17}\b)(?=[A-HJ-NPR-Z0-9]*[0-9])[A-HJ-NPR-Z0-9]{17}\b/i,
  /\b[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}\b/i,
  /(?:notion\.(?:so|site|com)|collection:\/\/|sediment:\/\/|file:\/\/|drive\.google\.com|docs\.google\.com)/i,
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /(?:\b(?:secret|ntn|sk|ghp|github_pat)[_-][\w-]{12,}|\bAKIA[A-Z0-9]{16}\b|-----BEGIN [^-]+PRIVATE KEY-----)/i,
  /\b(?:VIN|license plate|receipt|order|phone)\s*(?:number|#|:)\s*[A-Z0-9-]{4,}/i,
  /(?:\+1[ .-]?)?(?:\(\d{3}\)|\b\d{3})[ .-]\d{3}[ .-]\d{4}\b/,
];

function fail(message) {
  throw new Error(message);
}

function plain(value) {
  if (typeof value !== "string" || !normalize(value))
    fail("A public text field is empty.");
  const text = normalize(value);
  if (
    sensitive.some((pattern) => pattern.test(text)) ||
    /[<>]|https?:|\]\s*\(/i.test(text)
  ) {
    fail("Public text contains a sensitive pattern or embedded markup/link.");
  }
  return text;
}

function slug(value) {
  if (typeof value !== "string" || !slugPattern.test(value))
    fail("Invalid public slug.");
  return plain(value);
}

function date(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    fail("Invalid review date.");
  const parsed = new Date(value);
  if (
    !Number.isFinite(parsed.valueOf()) ||
    parsed.toISOString().slice(0, 10) !== value
  ) {
    fail("Invalid review date.");
  }
  return value;
}

function publicUrl(value) {
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.port ||
    !url.hostname.includes(".") ||
    /^(?:\d|localhost\b)/i.test(url.hostname) ||
    /\.(?:local|internal|test|invalid|localhost)$/i.test(url.hostname)
  ) {
    fail("A public reference needs an HTTPS publisher URL.");
  }
  const video =
    ["youtube.com", "www.youtube.com"].includes(url.hostname) &&
    url.pathname === "/watch" &&
    /^[\w-]{11}$/.test(url.searchParams.get("v") ?? "");
  if (video) {
    url.search = "";
    url.searchParams.set("v", new URL(value).searchParams.get("v"));
  } else {
    for (const key of [...url.searchParams.keys()]) {
      if (key.startsWith("utm_")) url.searchParams.delete(key);
    }
    if (url.search) fail("Use a public citation URL without query parameters.");
  }
  const decoded = decodeURIComponent(url.href);
  if (
    sensitive.some((pattern) => pattern.test(decoded)) ||
    /[\s<>"'()[\]]/.test(decoded)
  ) {
    fail("A public reference contains a private or unsafe URL.");
  }
  return url.href;
}

function unique(items, getKey) {
  return [...new Map(items.map((item) => [getKey(item), item])).values()];
}

export function prepareDraft(source, brief) {
  if (!source.id || !source.revision || !Array.isArray(source.blocks))
    fail("Incomplete private source.");
  if (!Number.isSafeInteger(brief.version) || brief.version < 1)
    fail("Invalid package version.");
  const packageId = slug(brief.packageId);
  const owner = plain(brief.owner);
  const blocks = new Map(
    source.blocks.map((block) => [block.id, normalize(block.text)]),
  );
  for (const property of Object.values(source.properties ?? {})) {
    const data = property[property.type];
    if (data != null) {
      const content = ["title", "rich_text"].includes(property.type)
        ? data.map(({ plain_text }) => plain_text).join("")
        : typeof data === "string"
          ? data
          : JSON.stringify(data);
      blocks.set(property.id, normalize(content));
    }
  }
  const claims = new Map();
  for (const item of brief.claims) {
    const id = slug(item.id);
    const statement = plain(item.statement);
    if (claims.has(id)) fail("Duplicate claim ID.");
    const excerpt =
      typeof item.excerpt === "string" ? normalize(item.excerpt) : "";
    const block = blocks.get(item.blockId);
    if (!excerpt || !block?.includes(excerpt))
      fail("A claim has no matching private source excerpt.");
    const review = item.verification;
    if (
      !["unverified", "verified", "disputed", "stale"].includes(review.status)
    ) {
      fail("Invalid verification status.");
    }
    const kind = item.kind;
    if (!["firsthand", "derived", "technical", "resource"].includes(kind))
      fail("Invalid claim kind.");
    const evidence =
      review.status === "verified"
        ? {
            verifiedAt: date(review.verifiedAt),
            verifiedBy: plain(review.verifiedBy),
            supports: plain(review.supports),
            limitations: plain(review.limitations),
            confidence: ["high", "moderate", "low"].includes(review.confidence)
              ? review.confidence
              : fail("Invalid evidence confidence."),
            reviewTrigger: plain(review.reviewTrigger),
          }
        : {};
    const reference = item.reference
      ? {
          title: plain(item.reference.title),
          publisher: plain(item.reference.publisher),
          url: publicUrl(item.reference.url),
          locator: plain(item.reference.locator),
          rights:
            item.reference.rights === "link-only"
              ? "link-only"
              : fail("Public citations must use link-only rights."),
          use: ["personally-used", "consulted", "discovered"].includes(
            item.reference.use,
          )
            ? item.reference.use
            : fail("Invalid resource use."),
        }
      : undefined;
    if (
      review.status === "verified" &&
      ["technical", "resource"].includes(kind) &&
      !reference
    ) {
      fail("Verified technical and resource claims need a public citation.");
    }
    claims.set(id, {
      id,
      statement,
      kind,
      status: review.status,
      ...evidence,
      ...(reference && { reference }),
    });
  }

  // Editorial copy can be authored once, then assembled into different output formats.
  const copy = new Map();
  for (const item of brief.copy ?? []) {
    const id = slug(item.id);
    if (copy.has(id)) fail("Duplicate editorial copy ID.");
    const claimIds = unique(item.claimIds.map(slug), (claimId) => claimId);
    if (claimIds.some((claimId) => !claims.has(claimId)))
      fail("Editorial copy references an unknown claim.");
    copy.set(id, { text: plain(item.text), claimIds });
  }

  const fingerprints = new Map();
  const slugs = new Set();
  const duplicates = [];
  const records = [];
  for (const variant of brief.variants) {
    if (!formats.has(variant.format)) fail("Unknown content format.");
    const selectedCopy = (variant.copyIds ?? []).map(
      (id) => copy.get(id) ?? fail("Unknown editorial copy ID."),
    );
    const claimIds = unique(
      [
        ...(variant.claimIds ?? []).map(slug),
        ...selectedCopy.flatMap(({ claimIds }) => claimIds),
      ],
      (id) => id,
    ).sort();
    if (!claimIds.length || claimIds.some((id) => !claims.has(id)))
      fail("A variant needs known claim references.");
    if (
      variant.format === "resource" &&
      !claimIds.some((id) => claims.get(id).reference)
    ) {
      fail("A resource review needs a cited resource.");
    }
    const related = unique((variant.related ?? []).map(slug), (id) => id);
    const record = {
      slug: slug(variant.slug),
      title: plain(variant.title),
      summary: plain(variant.summary),
      format: variant.format,
      systems: unique(variant.systems.map(slug), (id) => id),
      paragraphs: [
        ...selectedCopy.map(({ text }) => text),
        ...(variant.paragraphs ?? []).map(plain),
      ],
      claimIds,
      related,
      assets: (variant.assets ?? []).map((asset) => {
        if (
          asset.rights !== "owner-approved" ||
          !/^[a-f0-9]{64}$/.test(asset.sha256) ||
          !/^\/images\/workshop\/[a-z0-9-]+\.(?:avif|webp|jpe?g|png)$/.test(
            asset.path,
          )
        ) {
          fail(
            "An image needs an approved public path, SHA-256, and reuse rights.",
          );
        }
        return {
          path: asset.path,
          alt: plain(asset.alt),
          sha256: asset.sha256,
          rights: "owner-approved",
        };
      }),
    };
    if (!record.systems.length || !record.paragraphs.length)
      fail("A variant needs a system and body.");
    const fingerprint = digest([
      record.format,
      record.paragraphs.join(" ").toLowerCase(),
    ]);
    const previous = fingerprints.get(fingerprint);
    if (previous) {
      if (
        digest([previous.claimIds, previous.assets]) !==
        digest([record.claimIds, record.assets])
      ) {
        fail("Duplicate copy has conflicting claims or assets.");
      }
      duplicates.push(record.slug);
      continue;
    }
    if (slugs.has(record.slug)) fail("Conflicting public slugs.");
    slugs.add(record.slug);
    fingerprints.set(fingerprint, record);
    records.push(record);
  }
  if (!records.length) fail("No draft variants.");
  const usedClaims = new Set(records.flatMap(({ claimIds }) => claimIds));
  return {
    schemaVersion: 1,
    packageId,
    version: brief.version,
    owner,
    sourceFingerprint: digest([
      source.id,
      source.revision,
      source.blocks,
      source.properties,
    ]),
    records,
    claims: [...claims.values()].filter(({ id }) => usedClaims.has(id)),
    duplicates,
  };
}

export function approveDraft(draft, approval) {
  const reviewer = plain(approval.reviewer);
  if (
    approval.decision !== "approved" ||
    approval.digest !== digest(draft) ||
    approval.privacyReviewed !== true ||
    approval.provenanceReviewed !== true ||
    approval.rightsReviewed !== true
  ) {
    fail("An approval for this exact draft and all review checks is required.");
  }
  const reviewedAt = date(approval.reviewedAt);
  const reviewDue = date(approval.reviewDue);
  if (reviewDue < reviewedAt) fail("Review due date precedes approval.");
  if (
    draft.claims.some(
      (claim) => claim.status !== "verified" || claim.verifiedAt > reviewedAt,
    )
  ) {
    fail("Referenced claims still need verification.");
  }

  const records = draft.records.map((record) => ({
    ...record,
    evidencePackage: draft.packageId,
    owner: draft.owner,
    reviewer,
    contentVersion: draft.version,
    lastReviewed: reviewedAt,
    reviewDue,
    classification: "public",
    publicationStatus: "review",
  }));
  return {
    schemaVersion: draft.schemaVersion,
    packageId: draft.packageId,
    version: draft.version,
    records,
    claims: draft.claims.map(({ status, ...claim }) => ({
      ...claim,
      verificationStatus: status,
    })),
  };
}

function markdownText(value) {
  return value.replace(/[\\`*_{}[\]()#+.!|~-]/g, "\\$&");
}

export function renderMarkdown(record, claims) {
  const refs = unique(
    claims.flatMap(({ reference }) => (reference ? [reference] : [])),
    ({ url }) => url,
  );
  const body = [
    `# ${markdownText(record.title)}`,
    markdownText(record.summary),
    ...record.paragraphs.map(markdownText),
  ];
  if (refs.length) {
    body.push(
      "## Sources",
      refs
        .map(({ title, url }) => `- [${markdownText(title)}](${url})`)
        .join("\n"),
    );
  }
  return `${body.join("\n\n")}\n`;
}
