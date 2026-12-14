import { WorkExplorer } from "@/components/work-explorer";
import { riseIndex } from "@/lib/motion";
import { projects } from "@/lib/portfolio";
import { portfolioEntries } from "@/lib/portfolio-registry";
import { publicStories } from "@/lib/public-stories";
import { shortStories } from "@/lib/work/short-stories";
import Link from "next/link";

/**
 * The three professional stories that used to live on /work (merged into
 * /experience, Dec 2026). Anchors #enterprise-sales, #people-leadership and
 * #gtm-strategy open the matching story.
 */
const anchors = {
  "enterprise-selling": "enterprise-sales",
  "team-enablement": "people-leadership",
  "competitive-evidence": "gtm-strategy",
} as const;

export function SelectedWork() {
  return (
      <section
        id="selected-work"
        aria-labelledby="featured-work-heading"
        className="section-enter scroll-mt-24 border-b border-border py-12 sm:py-16"
      >
        <h2 id="featured-work-heading" className="mt-2 font-display text-3xl">
          Selected work
        </h2>
        <WorkExplorer
          stories={publicStories.map((story) => {
            const short = shortStories[story.id];
            return (
              <div key={story.id} className="rounded-xl border border-border bg-card p-4 sm:p-6">
                <ul className="grid gap-2 text-sm leading-6">
                  {short.bullets.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div
                  id={story.id === "enterprise-selling" ? "anonymized-deal" : undefined}
                  className="mt-4 scroll-mt-24 rounded-lg border border-border border-s-2 border-s-accent bg-background p-3 text-sm leading-6"
                >
                  <p className="font-semibold">{short.example.label}</p>
                  <p className="mt-1 text-muted">{short.example.text}</p>
                </div>
                <p className="mt-5 text-sm font-semibold">Go deeper in Field Notes</p>
                <ul className="mt-1 flex flex-wrap gap-x-6">
                  <li>
                    <Link href={`/field-notes/work-stories#${anchors[story.id]}`} className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">
                      Read the full story →
                    </Link>
                  </li>
                  {short.deeper.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">
                        {link.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/contact?example=${story.id}`} className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">
                  Request more context →
                </Link>
              </div>
            );
          })}
        />
        <div className="mt-6 flex flex-wrap gap-x-6">
          <Link href="/about#how-i-work" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">How I approach the work →</Link>
        </div>
      </section>
  );
}

/** Professional case studies (for example Competitive Field Briefs). */
export function MoreProfessionalEvidence() {
  const work = portfolioEntries.filter((entry) => entry.kind === "work");
  return (
      <section id="more-evidence" className="section-enter scroll-mt-24 border-b border-border py-12" aria-label="Related professional work">
        <h2 className="font-display text-2xl">More professional evidence</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {work.map((item, index) => (
            <article
              key={item.slug}
              style={riseIndex(index)}
              className="card-lift rise-in rounded-xl border border-border bg-card p-6"
            >
              <p className="editorial-eyebrow text-accent">
                Professional practice
              </p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {item.summary}
              </p>
              {projects.find((project) => project.slug === item.slug)?.mvp?.version ? (
                <p className="mt-2 text-sm leading-6">
                  <span className="font-medium">What I built:</span>{" "}
                  {projects.find((project) => project.slug === item.slug)?.mvp?.version}
                </p>
              ) : null}
              <Link
                href={item.href}
                data-work-project={item.slug}
                className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
              >
                Explore case study →
              </Link>
            </article>
          ))}
        </div>
      </section>
  );
}
