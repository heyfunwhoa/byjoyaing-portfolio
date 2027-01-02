/**
 * Field Notes short notes: one JSON file per note in content/field-notes/notes/<slug>.json,
 * written in Keystatic ("Field Notes: short notes") and rendered at /field-notes/<slug>.
 *
 * A note is a title, a date, a topic, one line and plain paragraphs. Longer pieces with
 * cards or steps use the article template (articles.ts). The reader is strict for the same
 * reason as the article reader: an unknown field, a bad date or an address that is already
 * taken fails the build. Merging the reviewed file is the publication decision.
 */

export const noteTopics = ["Selling", "Coaching", "Security"] as const;
export type NoteTopic = (typeof noteTopics)[number];

export const noteStatuses = ["draft", "published", "retired"] as const;
export type NoteStatus = (typeof noteStatuses)[number];

/** What the index needs, for written notes and hand-built ones alike. */
export type NoteListing = {
  href: string;
  title: string;
  /** YYYY-MM-DD. Shown as month and year. */
  date: string;
  topic: NoteTopic;
  summary: string;
  minutes: number;
};

export type FieldNote = {
  slug: string;
  title: string;
  date: string;
  topic: NoteTopic;
  summary: string;
  paragraphs: string[];
  status: NoteStatus;
};

/** Notes that predate the editor and keep their own pages. Dates are when each page was first committed. */
export const handBuiltNotes: readonly NoteListing[] = [
  {
    href: "/field-notes/rotation-audit",
    title: "What a rotation-guide audit taught me about evidence",
    date: "2026-12-08",
    topic: "Security",
    summary: "An Azure guide looked like a match until I checked which credential it covered. Here’s what I look for now.",
    minutes: 3,
  },
  {
    href: "/field-notes/developer-workstations",
    title: "The Developer Workstation Is the New Soft Target",
    date: "2026-11-18",
    topic: "Security",
    summary: "Who owns the risk on a developer’s laptop? That question shapes which buyer I’d talk to first.",
    minutes: 4,
  },
];

const noteKeys = ["title", "date", "topic", "summary", "body", "status"] as const;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function fail(slug: string, where: string): never {
  throw new Error(`Invalid Field Notes note "${slug}": ${where}`);
}

const isDate = (value: unknown): value is string => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

/** `taken` lists addresses that already belong to a page or an article. */
export function readNote(slug: string, raw: unknown, taken: readonly string[] = []): FieldNote {
  if (!slugPattern.test(slug)) fail(slug, "the page address must be lowercase words joined by dashes");
  if (taken.includes(slug)) fail(slug, "another Field Notes page already uses this address");
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) fail(slug, "the file must hold one note");
  const input = raw as Record<string, unknown>;
  const extra = Object.keys(input).filter((key) => !(noteKeys as readonly string[]).includes(key));
  if (extra.length) fail(slug, `unknown field ${extra.join(", ")}`);

  const required = (key: (typeof noteKeys)[number]) => {
    const value = input[key];
    if (typeof value !== "string" || !value.trim()) fail(slug, `${key} is required`);
    return value.trim();
  };
  const oneOf = <T extends string>(key: (typeof noteKeys)[number], options: readonly T[]): T => {
    if (!options.includes(input[key] as T)) fail(slug, `${key} must be one of ${options.join(", ")}`);
    return input[key] as T;
  };
  if (!isDate(input.date)) fail(slug, "date must be a real date, as YYYY-MM-DD");

  return {
    slug,
    title: required("title"),
    date: input.date,
    topic: oneOf("topic", noteTopics),
    summary: required("summary"),
    paragraphs: required("body").split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean),
    status: oneOf("status", noteStatuses),
  };
}

/** About 220 words a minute, and never less than one minute. */
export const readingMinutes = (paragraphs: readonly string[]) =>
  Math.max(1, Math.round(paragraphs.join(" ").split(/\s+/).filter(Boolean).length / 220));

/** Published notes and hand-built ones together, newest first. */
export function listNotes(notes: readonly FieldNote[]): NoteListing[] {
  const written = notes
    .filter((note) => note.status === "published")
    .map((note) => ({
      href: `/field-notes/${note.slug}`,
      title: note.title,
      date: note.date,
      topic: note.topic,
      summary: note.summary,
      minutes: readingMinutes(note.paragraphs),
    }));
  return [...written, ...handBuiltNotes].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

const monthYear = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
export const noteMonth = (date: string) => monthYear.format(new Date(`${date}T00:00:00Z`));
