import Link from "next/link";
import { noteMonth, type NoteListing } from "@/lib/field-notes/notes";

const stretched =
  "rounded-sm after:absolute after:inset-0 after:rounded-2xl hover:underline hover:decoration-accent hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent";

/** The newest note gets the large spot; older ones stay in a dated list that grows without a redesign. */
export function NoteIndex({ notes }: { notes: readonly NoteListing[] }) {
  const [latest, ...earlier] = notes;
  if (!latest) return null;
  return (
    <section id="notes-from-the-field" aria-labelledby="more-reading" className="scroll-mt-24 border-b border-border py-8">
      <h2 id="more-reading" className="sr-only">Notes from the field</h2>
      <article className="relative rounded-2xl bg-surface-clay p-6 sm:p-9">
        <p className="flex flex-wrap gap-x-3 text-sm">
          <span className="font-semibold">Latest note</span>
          <time dateTime={latest.date}>{noteMonth(latest.date)}</time>
        </p>
        <h3 className="mt-4 max-w-2xl text-balance font-display text-3xl leading-tight tracking-tight sm:text-4xl">
          <Link href={latest.href} className={stretched}>{latest.title}</Link>
        </h3>
        <p className="mt-4 max-w-xl leading-7">{latest.summary}</p>
        <p className="mt-6 flex flex-wrap gap-x-3 text-sm">
          <span className="font-semibold">{latest.topic}</span>
          <span>{latest.minutes} min read</span>
        </p>
      </article>
      {earlier.length ? (
        <>
          <h3 className="mt-10 font-display text-2xl tracking-tight">Earlier notes</h3>
          <ul className="mt-4 divide-y divide-border border-t border-border">
            {earlier.map((note) => (
              <li key={note.href} className="relative grid gap-x-8 gap-y-1 py-5 md:grid-cols-[9rem_minmax(0,1fr)_auto]">
                <p className="text-sm leading-7 text-muted"><time dateTime={note.date}>{noteMonth(note.date)}</time></p>
                <div className="min-w-0">
                  <h4 className="font-display text-xl leading-tight tracking-tight">
                    <Link href={note.href} className={stretched}>{note.title}</Link>
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-muted">{note.summary}</p>
                </div>
                <p className="flex flex-wrap gap-x-3 text-sm leading-7 text-muted">
                  <span className="font-semibold text-foreground">{note.topic}</span>
                  <span>{note.minutes} min read</span>
                </p>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
