import { roles } from "@/lib/portfolio";
import { domainsAndBuyers } from "@/lib/work/domains";
import Link from "next/link";
import { TimelineTrack } from "@/components/timeline-track";
import { riseIndex } from "@/lib/motion";

type RelatedLink = { href: string; label: string };

function RoleHeading({ role, earlier = false }: { role: (typeof roles)[number]; earlier?: boolean }) {
  const Heading = earlier ? "h4" : "h3";
  return (
    <div>
      <Heading className={earlier ? "text-base font-semibold" : "text-xl font-semibold"}>{role.title}</Heading>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
        <span className="font-medium">{role.company}</span>
        {role.years && <span className="tabular-nums text-accent">{role.years}</span>}
      </p>
    </div>
  );
}

/** Roles before this index are the security selling career; later ones render compactly. */
const EARLIER_CAREER_START = 4;

const relatedLinkClass =
  "inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium leading-5 text-accent hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function RelatedLinks({ company, links }: { company: string; links: RelatedLink[] }) {
  return (
    <ul aria-label={`Related examples for ${company}`} className="mt-4 flex flex-wrap gap-2">
      {links.map((item) => (
        <li key={item.href}>
          {item.href.startsWith("#") ? (
            // Same-page story anchor: a native link fires hashchange, which opens the story.
            <a href={item.href} className={relatedLinkClass}>
              {item.label}
            </a>
          ) : (
            <Link href={item.href} className={relatedLinkClass}>
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Career timeline adapted from career-rail.tsx: one vertical line with a dot per role.
 * Line and dots are decorative (aria-hidden); the ordered list carries the sequence.
 */
export function ExperienceTimeline({
  related,
}: {
  related: Record<string, RelatedLink[]>;
}) {
  const recent = roles.slice(0, EARLIER_CAREER_START);
  const earlier = roles.slice(EARLIER_CAREER_START);

  return (
    <section id="career-details" className="scroll-mt-24 py-10">
      <h2 id="domains-title" className="scroll-mt-24 font-display text-3xl">Roles, domains and buyers</h2>
      <TimelineTrack className="mt-8">
      <ol>
        {recent.map((role, index) => {
          const links = related[role.company] ?? [];
          const market = domainsAndBuyers.find((row) => row.company === role.company);
          return (
            <li key={role.company} style={riseIndex(index)} className="rise-in relative pb-10 pl-6 sm:pl-8">
              <span
                aria-hidden="true"
                data-timeline-dot
                className={`timeline-dot absolute top-1.5 -left-[0.4375rem] size-3.5 rounded-full border-2 border-accent data-[reached=true]:bg-accent ${index === 0 ? "bg-accent" : "bg-background"}`}
              />
              <RoleHeading role={role} />
              <p className="mt-1 text-sm text-muted">{market?.domain ?? role.category}</p>
              {market && <p className="mt-1 text-sm leading-6 text-muted"><span className="font-medium">Buyers:</span> {market.buyers}</p>}
              <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-base leading-7 text-muted">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {links.length ? <RelatedLinks company={role.company} links={links} /> : null}
            </li>
          );
        })}

        <li className="relative pl-6 sm:pl-8">
          <span
            aria-hidden="true"
            data-timeline-dot
            className="timeline-dot absolute top-2 -left-[0.3125rem] size-2.5 rounded-full border border-accent bg-background data-[reached=true]:bg-accent"
          />
          <h3 className="editorial-eyebrow text-muted">Earlier career</h3>
          <ol className="mt-3 max-w-3xl border-b border-border">
            {earlier.map((role, index) => {
              const links = related[role.company] ?? [];
              return (
                <li
                  key={role.company}
                  style={riseIndex(index)}
                  className="rise-in grid gap-x-6 gap-y-1 border-t border-border py-5 sm:grid-cols-[6.5rem_minmax(0,1fr)]"
                >
                  {"years" in role && role.years ? (
                    <p className="text-sm font-medium tabular-nums text-accent sm:pt-0.5">{role.years}</p>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <p className="text-base font-semibold">
                      {role.company}
                      <span className="font-normal text-muted">, {role.title}</span>
                    </p>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-pretty text-muted">{role.points[0]}</p>
                    {role.points.length > 1 || links.length ? (
                      <details className="mt-1">
                        <summary className="inline-flex min-h-11 cursor-pointer items-center rounded-sm text-sm font-semibold text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                          More about {role.company}
                        </summary>
                        {role.points.length > 1 ? (
                          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                            {role.points.slice(1).map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        ) : null}
                        {links.length ? <RelatedLinks company={role.company} links={links} /> : null}
                      </details>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </li>
      </ol>
      </TimelineTrack>
    </section>
  );
}
