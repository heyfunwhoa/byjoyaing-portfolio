import Link from "next/link";
import { leadershipLevels } from "@/lib/work/evidence";
import { riseIndex } from "@/lib/motion";

/**
 * Player-coach summary on Work. Past responsibilities, influence, methodology and
 * future responsibilities stay in separate, labeled columns.
 */
export function LeadershipLevels() {
  return (
    <section
      id="player-coach"
      aria-labelledby="player-coach-title"
      className="section-enter scroll-mt-24 border-b border-border py-12"
    >
      <p className="editorial-eyebrow text-accent">Player-coach</p>
      <h2 id="player-coach-title" className="mt-2 font-display text-2xl sm:text-3xl">
        How I lead today, and what I&apos;m ready for next
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        I carry my own number. Leadership so far has come from field roles, coaching and
        the resources teams adopted. The last column is forward-looking: responsibilities I
        want in my next role, not titles I have held.
      </p>
      <ol className="mt-6 grid gap-4 md:grid-cols-2">
        {leadershipLevels.map((level, index) => (
          <li
            key={level.id}
            style={riseIndex(index)}
            aria-labelledby={`level-${level.id}`}
            className={`rise-in min-w-0 rounded-xl border p-5 sm:p-6 ${
              level.id === "next" ? "border-dashed border-border bg-background" : "border-border bg-card"
            }`}
          >
            <p className="editorial-eyebrow text-muted">{level.label}</p>
            <h3 id={`level-${level.id}`} className="mt-1 text-lg font-semibold">
              {level.title}
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
              {level.items.map((item) => (
                <li key={item.text}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4 sm:min-h-0"
                    >
                      {item.text} →
                    </Link>
                  ) : (
                    item.text
                  )}
                </li>
              ))}
            </ul>
            {level.note ? <p className="mt-3 text-xs leading-5 text-muted">{level.note}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
