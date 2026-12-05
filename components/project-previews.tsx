import { detectors } from "@/lib/portfolio";
import type { DirectoryPreview } from "@/lib/project-directory";

export function ProjectPreview({ kind, compact = false }: { kind: DirectoryPreview; compact?: boolean }) {
  if (kind === "atlas" && compact) {
    // Card-sized sample: the one reviewed row as a list, no sideways scroll.
    const [reviewed, ...pending] = detectors;
    const sources = [
      ["AWS", reviewed.aws],
      ["GitHub", reviewed.github],
      ["Slack", reviewed.slack],
      ["GitLab", reviewed.gitlab],
      ["GCP", reviewed.gcp],
    ] as const;
    return (
      <div className="w-full min-w-0 rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2">
          <p className="text-xs font-medium">Coverage sample · {reviewed.name}</p>
          <p className="text-[11px] text-muted">Sample data</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 px-3 py-2.5 text-xs">
          {sources.map(([source, state]) => (
            <div key={source} className="flex items-center justify-between gap-2">
              <dt className="font-medium">{source}</dt>
              <dd className={state === "Covered" ? "text-foreground" : "text-muted"}>{state}</dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-border px-3 py-2 text-[11px] leading-4 text-muted">
          {pending.map((row) => row.name).join(" and ")}: not evaluated yet.
        </p>
      </div>
    );
  }
  if (kind === "atlas") {
    return (
      <div role="region" tabIndex={0} aria-label="Scrollable detector coverage comparison" className="w-full min-w-0 max-w-full overflow-x-auto rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2">
          <p className="text-xs font-medium">Coverage sample</p>
          <p className="text-[11px] text-muted">Sample data</p>
        </div>
        <p className="px-3 pt-2 text-xs text-muted sm:hidden">Swipe sideways to explore the table.</p>
        <table className="w-full min-w-[36rem] text-left text-xs">
          <caption className="sr-only">Illustrative comparison of detector coverage by source. Scroll horizontally on narrow screens to view all columns.</caption>
          <thead>
            <tr className="border-b border-border text-muted">
              <th className="px-3 py-2 font-medium">Source</th>
              <th className="px-3 py-2 font-medium">AWS</th>
              <th className="px-3 py-2 font-medium">GitHub</th>
              <th className="px-3 py-2 font-medium">Slack</th>
              <th className="px-3 py-2 font-medium">GitLab</th>
              <th className="px-3 py-2 font-medium">GCP</th>
            </tr>
          </thead>
          <tbody>
            {detectors.map((row) => (
              <tr key={row.name} className="border-b border-border last:border-0">
                <td className="px-3 py-2 font-medium">{row.name}</td>
                <td className="px-3 py-2 text-muted">{row.aws}</td>
                <td className="px-3 py-2 text-muted">{row.github}</td>
                <td className="px-3 py-2 text-muted">{row.slack}</td>
                <td className="px-3 py-2 text-muted">{row.gitlab}</td>
                <td className="px-3 py-2 text-muted">{row.gcp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (kind === "competitive") {
    return (
      <div className="rounded-xl border border-border bg-card p-4">
        <p className="text-[11px] font-medium text-muted">Sample brief, not a monitor</p>
        <p className="mt-2 text-sm font-medium">Detection is not verification</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Source: the public TruffleHog repository, reviewed for this sample in September 2026. Other providers stay Not evaluated.
        </p>
        {!compact ? <p className="mt-3 text-xs text-muted">No crawl, no alert, and no score.</p> : null}
      </div>
    );
  }

  if (kind === "keys-day") {
    return (
      <div className="rounded-xl border border-border bg-card p-4">
        <p className="text-sm font-semibold">A key turns up in a repository</p>
        <dl className="mt-3 space-y-3 border-l-2 border-accent/40 pl-3 text-sm leading-6">
          <div>
            <dt className="font-semibold text-accent">Detect</dt>
            <dd>We found a copy of the key in code.</dd>
          </div>
          <div>
            <dt className="font-semibold text-accent">Verify</dt>
            <dd>Does that key still work? Check whether the service accepts it.</dd>
          </div>
        </dl>
      </div>
    );
  }

  if (kind === "account") {
    return (
      <div className="rounded-xl border border-border bg-card p-4">
        <p className="text-sm font-medium text-muted">Research</p>
        <p className="mt-2 text-sm font-medium">Evidence-led account research</p>
        <p className="mt-2 text-sm leading-6 text-muted">A fictional scenario shows how to separate public signals from account hypotheses.</p>
        {!compact ? <p className="mt-3 text-sm text-muted">The walkthrough emphasizes source provenance and open questions.</p> : null}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-dashed border-foreground/30 bg-background p-4">
      <p className="text-[11px] font-medium text-muted">No product screenshot</p>
      <p className="mt-2 text-sm leading-6 text-muted">This card links to the case study. It is not a running interface.</p>
    </div>
  );
}
