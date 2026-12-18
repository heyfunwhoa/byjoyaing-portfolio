/**
 * Field Notes article template: one reviewed JSON file per article in
 * content/field-notes/articles/<slug>.json, edited in Keystatic ("Field Notes articles")
 * and rendered by components/field-notes/article-template.tsx at /field-notes/<slug>.
 *
 * The reader is strict on purpose. An unknown field, an external or protocol link, a jump
 * link to a missing section, or a slug that collides with a hand-built page fails the
 * build instead of publishing something unreviewed. Draft and retired files stay unrendered.
 * Merging the reviewed file is still the publication decision; editorial status is metadata.
 */

export const evidenceStatuses = ["used-in-practice", "illustrative", "exploring"] as const;
export type ArticleEvidenceStatus = (typeof evidenceStatuses)[number];

const publicationStatuses = ["draft", "review", "pilot", "published", "retired"] as const;
export type ArticlePublicationStatus = (typeof publicationStatuses)[number];
/** Files in these states are validated but get no route. */
export const unrenderedStatuses: readonly ArticlePublicationStatus[] = ["draft", "retired"];

export type Divider = "none" | "top" | "bottom";
export type Columns = "2" | "3";
export type LabelledText = { label: string; text: string };

export type ArticleCard = {
  anchor: string;
  kicker: string;
  title: string;
  leadLabel: string;
  leadText: string;
  bullets: string[];
  details: { term: string; text: string }[];
  footer: LabelledText[];
  body: string;
};

export type CardsSection = {
  kind: "cards";
  anchor: string;
  divider: Divider;
  kicker: string;
  heading: string;
  intro: string;
  columns: Columns;
  style: "card" | "compact";
  numberLabel: string;
  featureFirst: boolean;
  cards: ArticleCard[];
  noteLabel: string;
  noteText: string;
};

export type ListSection = {
  kind: "list";
  anchor: string;
  divider: Divider;
  heading: string;
  intro: string;
  columns: Columns;
  items: LabelledText[];
};

export type CtaSection = {
  kind: "cta";
  anchor: string;
  divider: Divider;
  heading: string;
  body: string;
  linkLabel: string;
  href: string;
};

export type ArticleSection = CardsSection | ListSection | CtaSection;

export type HeaderNote = { label: string; text: string; linkLabel: string; href: string };

export type FieldNoteArticle = {
  slug: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  standfirst: string;
  headerNotes: HeaderNote[];
  jumpLinks: { label: string; target: string }[];
  sections: ArticleSection[];
  evidenceStatus: ArticleEvidenceStatus;
  limitations: string;
  nextStepLabel: string;
  nextStepHref: string;
  publicationStatus: ArticlePublicationStatus;
};

class ArticleError extends Error {}

function fail(slug: string, where: string): never {
  throw new ArticleError(`Invalid Field Notes article "${slug}": ${where}`);
}

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Site-relative paths only, such as /contact or /experience#enterprise-sales. */
const internalHref = /^\/(?!\/)[A-Za-z0-9\-._~/?#=&%]*$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);

const isDate = (value: unknown) =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;

/** Reads one object, rejecting unknown keys. Missing optional keys read as defaults. */
function shape(slug: string, where: string, input: unknown, keys: readonly string[]) {
  if (!isRecord(input)) fail(slug, `${where} must be an object`);
  const extra = Object.keys(input).filter((key) => !keys.includes(key));
  if (extra.length) fail(slug, `${where} has unknown field ${extra.join(", ")}`);
  const required = (key: string) => {
    const value = input[key];
    if (typeof value !== "string" || !value.trim()) fail(slug, `${where}.${key} is required`);
    return value;
  };
  const optional = (key: string) => {
    const value = input[key] ?? "";
    if (typeof value !== "string") fail(slug, `${where}.${key} must be text`);
    return value;
  };
  const oneOf = <T extends string>(key: string, options: readonly T[], fallback: T): T => {
    const value = input[key] ?? fallback;
    if (!options.includes(value as T)) fail(slug, `${where}.${key} must be one of ${options.join(", ")}`);
    return value as T;
  };
  const array = (key: string) => {
    const value = input[key] ?? [];
    if (!Array.isArray(value)) fail(slug, `${where}.${key} must be a list`);
    return value as unknown[];
  };
  const href = (key: string, isRequired: boolean) => {
    const value = isRequired ? required(key) : optional(key);
    if (value && !internalHref.test(value)) fail(slug, `${where}.${key} must be a site path starting with /`);
    return value;
  };
  return { input, required, optional, oneOf, array, href };
}

const anchorOf = (slug: string, where: string, value: string) => {
  if (value && !slugPattern.test(value)) fail(slug, `${where} must be lowercase-with-dashes`);
  return value;
};

function readCard(slug: string, where: string, raw: unknown): ArticleCard {
  const r = shape(slug, where, raw, ["anchor", "kicker", "title", "leadLabel", "leadText", "bullets", "details", "footer", "body"]);
  const leadLabel = r.optional("leadLabel");
  const leadText = r.optional("leadText");
  if (!!leadLabel !== !!leadText) fail(slug, `${where} needs both a lead label and lead text, or neither`);
  return {
    anchor: anchorOf(slug, `${where}.anchor`, r.optional("anchor")),
    kicker: r.optional("kicker"),
    title: r.required("title"),
    leadLabel,
    leadText,
    bullets: r.array("bullets").map((item, i) => {
      if (typeof item !== "string" || !item.trim()) fail(slug, `${where}.bullets[${i}] is empty`);
      return item;
    }),
    details: r.array("details").map((item, i) => {
      const d = shape(slug, `${where}.details[${i}]`, item, ["term", "text"]);
      return { term: d.required("term"), text: d.required("text") };
    }),
    footer: r.array("footer").map((item, i) => {
      const f = shape(slug, `${where}.footer[${i}]`, item, ["label", "text"]);
      return { label: f.required("label"), text: f.required("text") };
    }),
    body: r.optional("body"),
  };
}

const dividers = ["none", "top", "bottom"] as const;
const columns = ["2", "3"] as const;

function readSection(slug: string, index: number, raw: unknown): ArticleSection {
  const where = `sections[${index}]`;
  const block = shape(slug, where, raw, ["discriminant", "value"]);
  const kind = block.oneOf("discriminant", ["cards", "list", "cta"] as const, "cards");
  if (kind === "cards") {
    const r = shape(slug, where, block.input.value, ["anchor", "divider", "kicker", "heading", "intro", "columns", "style", "numberLabel", "featureFirst", "cards", "noteLabel", "noteText"]);
    const featureFirst = r.input.featureFirst ?? false;
    if (typeof featureFirst !== "boolean") fail(slug, `${where}.featureFirst must be true or false`);
    const cards = r.array("cards").map((card, i) => readCard(slug, `${where}.cards[${i}]`, card));
    if (!cards.length) fail(slug, `${where} needs at least one card`);
    const noteLabel = r.optional("noteLabel");
    const noteText = r.optional("noteText");
    if (noteLabel && !noteText) fail(slug, `${where}.noteText is required with a note label`);
    return {
      kind,
      anchor: anchorOf(slug, `${where}.anchor`, r.required("anchor")),
      divider: r.oneOf("divider", dividers, "none"),
      kicker: r.optional("kicker"),
      heading: r.required("heading"),
      intro: r.optional("intro"),
      columns: r.oneOf("columns", columns, "2"),
      style: r.oneOf("style", ["card", "compact"] as const, "card"),
      numberLabel: r.optional("numberLabel"),
      featureFirst,
      cards,
      noteLabel,
      noteText,
    };
  }
  if (kind === "list") {
    const r = shape(slug, where, block.input.value, ["anchor", "divider", "heading", "intro", "columns", "items"]);
    const items = r.array("items").map((item, i) => {
      const it = shape(slug, `${where}.items[${i}]`, item, ["label", "text"]);
      return { label: it.optional("label"), text: it.required("text") };
    });
    if (!items.length) fail(slug, `${where} needs at least one item`);
    return {
      kind,
      anchor: anchorOf(slug, `${where}.anchor`, r.required("anchor")),
      divider: r.oneOf("divider", dividers, "top"),
      heading: r.required("heading"),
      intro: r.optional("intro"),
      columns: r.oneOf("columns", columns, "2"),
      items,
    };
  }
  const r = shape(slug, where, block.input.value, ["anchor", "divider", "heading", "body", "linkLabel", "href"]);
  return {
    kind,
    anchor: anchorOf(slug, `${where}.anchor`, r.required("anchor")),
    divider: r.oneOf("divider", dividers, "top"),
    heading: r.required("heading"),
    body: r.optional("body"),
    linkLabel: r.required("linkLabel"),
    href: r.href("href", true),
  };
}

const articleKeys = [
  "title", "metaDescription", "eyebrow", "headline", "standfirst", "headerNotes", "jumpLinks",
  "sections", "evidenceStatus", "limitations", "nextStepLabel", "nextStepHref",
  "owner", "reviewer", "contentVersion", "lastReviewed", "reviewDue", "classification", "publicationStatus",
] as const;

/**
 * Validates one article file. `reserved` lists slugs that already have a hand-built page,
 * which would otherwise silently win over the template route.
 */
export function readArticle(slug: string, raw: unknown, reserved: readonly string[] = []): FieldNoteArticle {
  if (!slugPattern.test(slug)) fail(slug, "file name must be lowercase-with-dashes");
  if (reserved.includes(slug)) fail(slug, "a hand-built page already uses this address");
  const r = shape(slug, "article", raw, articleKeys);
  const { input } = r;

  r.required("owner");
  r.required("reviewer");
  if (!Number.isInteger(input.contentVersion) || Number(input.contentVersion) < 1)
    fail(slug, "contentVersion must be a whole number of 1 or more");
  if (!isDate(input.reviewDue)) fail(slug, "reviewDue must be a date");
  if (input.lastReviewed != null && !isDate(input.lastReviewed)) fail(slug, "lastReviewed must be a date or blank");
  r.oneOf("classification", ["public", "synthetic"] as const, "public");

  const headerNotes = r.array("headerNotes").map((item, i) => {
    const n = shape(slug, `headerNotes[${i}]`, item, ["label", "text", "linkLabel", "href"]);
    const note = { label: n.required("label"), text: n.required("text"), linkLabel: n.optional("linkLabel"), href: n.href("href", false) };
    if (!!note.linkLabel !== !!note.href) fail(slug, `headerNotes[${i}] needs both a link label and a path, or neither`);
    return note;
  });

  const sections = r.array("sections").map((section, i) => readSection(slug, i, section));
  if (!sections.length) fail(slug, "add at least one section");

  const anchors = new Set<string>();
  for (const anchor of sections.flatMap((s) => [s.anchor, ...(s.kind === "cards" ? s.cards.map((c) => c.anchor) : [])])) {
    if (!anchor) continue;
    if (anchors.has(anchor)) fail(slug, `anchor "${anchor}" is used twice`);
    anchors.add(anchor);
  }

  const jumpLinks = r.array("jumpLinks").map((item, i) => {
    const j = shape(slug, `jumpLinks[${i}]`, item, ["label", "target"]);
    const link = { label: j.required("label"), target: j.required("target") };
    if (!anchors.has(link.target)) fail(slug, `jumpLinks[${i}] points to missing section "${link.target}"`);
    return link;
  });

  return {
    slug,
    title: r.required("title"),
    metaDescription: r.required("metaDescription"),
    eyebrow: r.required("eyebrow"),
    headline: r.required("headline"),
    standfirst: r.required("standfirst"),
    headerNotes,
    jumpLinks,
    sections,
    evidenceStatus: r.oneOf("evidenceStatus", evidenceStatuses, "illustrative"),
    limitations: r.required("limitations"),
    nextStepLabel: r.required("nextStepLabel"),
    nextStepHref: r.href("nextStepHref", true),
    publicationStatus: r.oneOf("publicationStatus", publicationStatuses, "draft"),
  };
}

export const isRendered = (article: FieldNoteArticle) =>
  !unrenderedStatuses.includes(article.publicationStatus);
