import { AtlasMark } from "@/components/atlas-marks";
import { ArrowRight } from "@/components/icons/arrow-right";
import { Marginalia } from "@/components/marginalia";
import { caseStudySummaries } from "@/lib/case-studies/summaries";

const resources = [
  {
    id: "stack" as const,
    name: "stack atlas",
    summary: "Explore security and engineering markets, technologies and buyer perspectives.",
    href: "https://stack.kristenaing.com/",
    action: "Explore Stack Atlas",
  },
  {
    id: "scanning" as const,
    name: "secret scanning atlas",
    summary: caseStudySummaries["detector-coverage-atlas"],
    href: "https://secrets.kristenaing.com/",
    action: "Explore Secret Scanning Atlas",
  },
];

export function AtlasResources() {
  return (
    <>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {resources.map((resource) => (
          <article key={resource.id} className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <AtlasMark atlas={resource.id} size={32} />
              <h3 className="font-display text-xl">{resource.name}</h3>
            </div>
            <p className="mt-3 text-base leading-7 text-muted">{resource.summary}</p>
            <a href={resource.href} className="editorial-link mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline">
              {resource.action} <ArrowRight size={16} className="ml-2 size-4 shrink-0" />
            </a>
          </article>
        ))}
      </div>
      <Marginalia>Independent personal resources, not employer work.</Marginalia>
    </>
  );
}
