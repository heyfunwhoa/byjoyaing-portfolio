import { ListChecks } from "lucide-react";
import Link from "next/link";
import { resolvePlaybookConnections, type PlaybookOutline } from "@/lib/field-notes/playbook-links";

export function PlaybookOutlines({ playbooks }: { playbooks: readonly PlaybookOutline[] }) {
  return (
    <div className="mt-6 grid items-start gap-4 md:grid-cols-2">
      {playbooks.map((playbook) => (
        <article key={playbook.id} aria-labelledby={`title-${playbook.id}`} className="relative min-w-0 rounded-2xl border border-border bg-card p-6 has-[details[open]]:border-accent has-[[data-playbook-bookmark]:focus-visible]:outline-2 has-[[data-playbook-bookmark]:focus-visible]:outline-ring">
          <h3 id={`title-${playbook.id}`} className="font-display text-2xl tracking-tight">{playbook.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted">{playbook.purpose}</p>
          <details className="mt-3">
            <summary className="min-h-11 cursor-pointer content-center rounded-sm py-3 text-sm font-medium text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
              <ListChecks aria-hidden="true" focusable="false" strokeWidth={1.8} className="mr-1.5 inline-block size-4 align-[-0.2em]" />
              View outline
              <span className="sr-only"> for {playbook.title}</span>
            </summary>
            {/* Nest the fragment inside details to open it natively, but scroll to the card title. */}
            <span id={`playbook-${playbook.id}`} data-playbook-bookmark tabIndex={-1} className="pointer-events-none absolute inset-x-0 top-0 h-px outline-none!">
              <span className="sr-only">{playbook.title} outline</span>
            </span>
            <div role="group" aria-labelledby={`title-${playbook.id}`}>
              <a href={`#playbook-${playbook.id}`} className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">
                Link to this playbook<span className="sr-only">: {playbook.title}</span>
              </a>
              <dl className="mt-3 space-y-4 text-sm leading-6">
                <div>
                  <dt className="font-medium">When to use it</dt>
                  <dd className="mt-1 text-muted">{playbook.when}</dd>
                </div>
              </dl>
              <ol aria-label="Playbook stages" className="mt-4 space-y-3 text-sm leading-6" role="list">
                {[
                  ["Before", playbook.before],
                  ["During", playbook.during],
                  ["After", playbook.after],
                ].map(([stage, instruction]) => (
                  <li key={stage} className="border-s-2 border-accent ps-3">
                    <h4 className="font-semibold text-foreground">{stage}</h4>
                    <p className="mt-1 text-muted">{instruction}</p>
                  </li>
                ))}
              </ol>
              <dl className="mt-4 space-y-4 text-sm leading-6">
                {[
                  ["Starter kit", playbook.artifacts],
                  ["Measures to define", playbook.measures],
                  ...(playbook.advanceEvidence ? [["Evidence to move forward", playbook.advanceEvidence]] : []),
                  ...(playbook.pauseWhen ? [["When to pause or walk away", playbook.pauseWhen]] : []),
                  ["Next to build", playbook.next],
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-medium">{label}</dt>
                    <dd className="mt-1 text-muted">{text}</dd>
                  </div>
                ))}
              </dl>
              {resolvePlaybookConnections(playbook).length > 0 && (
              <div className="mt-4 border-t border-border pt-4">
                <p className="text-xs font-medium text-muted">Connected work</p>
                <ul className="mt-2 space-y-3 text-sm leading-6">
                  {resolvePlaybookConnections(playbook).map((connection) => (
                    <li key={connection.href}>
                      <p className="font-medium">{connection.source}</p>
                      <p className="text-muted">{connection.contribution}</p>
                      <Link href={connection.href} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                        {connection.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              )}
              {playbook.guide && (
                <Link href={playbook.guide.href} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4">
                  {playbook.guide.label} →
                </Link>
              )}
            </div>
          </details>
        </article>
      ))}
    </div>
  );
}
