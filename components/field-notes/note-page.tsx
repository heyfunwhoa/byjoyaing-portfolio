import Link from "next/link";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { noteMonth, readingMinutes, type FieldNote } from "@/lib/field-notes/notes";

/** One short note. Same article column as the hand-built notes; text renders as text. */
export function FieldNotePage({ note }: { note: FieldNote }) {
  return (
    <PageMain>
      <article className="max-w-3xl py-8 sm:py-12">
        <FieldNoteBreadcrumb title={note.title} />
        <h1 className="editorial-title mt-6">{note.title}</h1>
        <p className="mt-4 flex flex-wrap gap-x-3 text-sm text-muted">
          <time dateTime={note.date}>{noteMonth(note.date)}</time>
          <span>{note.topic}</span>
          <span>{readingMinutes(note.paragraphs)} min read</span>
        </p>
        <div className="mt-6 max-w-2xl space-y-5 break-words leading-7">
          {note.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        <Link
          href="/field-notes"
          className="mt-8 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          More field notes →
        </Link>
      </article>
    </PageMain>
  );
}
