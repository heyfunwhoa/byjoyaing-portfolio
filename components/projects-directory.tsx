"use client";

import { ProjectTechnologyStack } from "@/components/portfolio/technology-stack";
import { ProjectEvidence } from "@/components/project-evidence";
import {
  filterDirectoryProjects,
  categorySlugs,
  categoryFromSlug,
  directoryStatus,
  directoryCategories,
  lifecycleStages,
  type DirectoryCategory,
} from "@/lib/project-directory";
import { projectActions } from "@/lib/project-presentation";
import { salesFor } from "@/lib/sales";
import type { LifecyclePhase } from "@/lib/portfolio";
import {
  Building2,
  ChartLine,
  Cpu,
  GraduationCap,
  LayoutGrid,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { SampleDataNote } from "@/components/sample-data-note";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";


// "Work" means professional evidence in the site nav, so the empty filter
// reads "All projects" here while its value (and URL) stays "All work".
const categoryLabel = (item: DirectoryCategory) =>
  item === "All work" ? "All projects" : item;

/** Decorative category symbols for the filter chips; the label carries the meaning. */
const categoryIcons: Record<DirectoryCategory, LucideIcon> = {
  "All work": LayoutGrid,
  "Revenue Strategy & Operations": ChartLine,
  "Account & Market Intelligence": Building2,
  "Sales Enablement & Productivity": GraduationCap,
  "Customer & Product Intelligence": MessagesSquare,
  "Technical Systems & AI": Cpu,
};

export function ProjectsDirectory({
  initialCategory = "All work",
  initialStage = "All",
  initialQuery = "",
}: {
  initialCategory?: DirectoryCategory;
  initialStage?: LifecyclePhase | "All";
  initialQuery?: string;
}) {
  const searchParams = useSearchParams();
  const category = searchParams
    ? categoryFromSlug(searchParams.get("category") ?? undefined)
    : initialCategory;
  const stage = searchParams
    ? lifecycleStages.find((value) => value === searchParams.get("stage")) ?? "All"
    : initialStage;
  const urlQuery = searchParams ? searchParams.get("q") ?? "" : initialQuery;
  const sortParam = searchParams?.get("sort");
  const sort = sortParam === "title" || sortParam === "stage" ? sortParam : "featured";
  const [query, setQuery] = useState(urlQuery);
  const [previousUrlQuery, setPreviousUrlQuery] = useState(urlQuery);
  // Text entry must update synchronously; Next's history notification is a transition.
  // Reconcile external URL changes (including Back) without remounting the input.
  if (urlQuery !== previousUrlQuery) {
    setPreviousUrlQuery(urlQuery);
    setQuery(urlQuery);
  }
  const hasFilters = category !== "All work" || stage !== "All" || query.length > 0;
  const projects = useMemo(() => {
    const matching = filterDirectoryProjects(category, stage, query);
    if (sort === "featured") return matching;
    const sorted = [...matching];
    if (sort === "title") sorted.sort((a, b) => a.title.localeCompare(b.title));
    else sorted.sort((a, b) => a.phase.localeCompare(b.phase) || a.title.localeCompare(b.title));
    return sorted;
  }, [category, stage, query, sort]);

  // Carry only directory controls, not unrelated URL parameters or arbitrary return URLs.
  const directoryContext = new URLSearchParams({ from: "projects" });
  const categorySlug = Object.entries(categorySlugs).find(([, value]) => value === category)?.[0];
  if (categorySlug) directoryContext.set("category", categorySlug);
  if (stage !== "All") directoryContext.set("stage", stage);
  if (query) directoryContext.set("q", query);
  if (sort !== "featured") directoryContext.set("sort", sort);
  const caseStudyHref = (href: string) => `${href}?${directoryContext.toString()}`;

  function updateFilters(
    nextCategory: DirectoryCategory,
    nextStage: LifecyclePhase | "All",
    nextQuery = query,
  ) {
    setQuery(nextQuery);
    const url = new URL(window.location.href);
    const params = url.searchParams;
    for (const key of ["category", "stage", "q"]) params.delete(key);
    const slug = Object.entries(categorySlugs).find(
      ([, value]) => value === nextCategory,
    )?.[0];
    if (slug) params.set("category", slug);
    if (nextStage !== "All") params.set("stage", nextStage);
    if (nextQuery) params.set("q", nextQuery);
    // Next syncs useSearchParams with native history without a route transition.
    // Preserve the current fragment, focus, scroll and mounted card disclosures.
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }
  function updateSort(next: "featured" | "title" | "stage") {
    const url = new URL(window.location.href);
    if (next === "featured") url.searchParams.delete("sort");
    else url.searchParams.set("sort", next);
    // Preserve search/filter state, focus, scroll, and mounted disclosures.
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }
  return (
    <div>
      <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-surface-sage p-4 sm:p-5">
        <label className="flex min-w-0 flex-col gap-2 text-sm font-medium sm:max-w-md">
          Search projects
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilters(category, stage, event.target.value)}
            placeholder="Search by name, keyword, or role"
            className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-base font-normal"
          />
        </label>
        <div className="grid gap-3 sm:hidden">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Project focus
            <select
              value={category}
              onChange={(event) =>
                updateFilters(event.target.value as DirectoryCategory, stage)
              }
              className="min-h-12 w-full rounded-lg border border-border bg-card px-3 text-base"
            >
              {directoryCategories.map((item) => (
                <option key={item} value={item}>
                  {categoryLabel(item)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Lifecycle stage
            <select
              value={stage}
              onChange={(event) =>
                updateFilters(
                  category,
                  event.target.value as LifecyclePhase | "All",
                )
              }
              className="min-h-12 w-full rounded-lg border border-border bg-card px-3 text-base"
            >
              {(["All", ...lifecycleStages] as const).map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All stages" : item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div
          role="group"
          aria-label="Project categories"
          className="hidden min-w-0 flex-wrap gap-2 sm:flex"
        >
          {directoryCategories.map((item) => {
            const selected = category === item;
            const Icon = categoryIcons[item];
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => updateFilters(item, stage)}
                className={
                  selected
                    ? "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground"
                    : "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium hover:border-accent"
                }
              >
                <Icon aria-hidden="true" focusable="false" className="size-4 shrink-0" strokeWidth={1.75} />
                {categoryLabel(item)}
              </button>
            );
          })}
        </div>
        <div
          role="group"
          aria-label="Lifecycle stage"
          className="hidden min-w-0 flex-wrap gap-2 sm:flex"
        >
          {(["All", ...lifecycleStages] as const).map((item) => {
            const selected = stage === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => updateFilters(category, item)}
                className={
                  selected
                    ? "min-h-11 shrink-0 rounded-md border border-foreground px-2.5 py-1.5 text-xs font-medium"
                    : "min-h-11 shrink-0 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted hover:border-accent hover:text-foreground"
                }
              >
                {item === "All" ? "All stages" : item}
              </button>
            );
          })}
        </div>
      </div>
      <button
        type="button"
        aria-disabled={!hasFilters}
        onClick={() => {
          if (hasFilters) updateFilters("All work", "All", "");
        }}
        className="mt-4 inline-flex min-h-11 items-center rounded-md border border-border px-3 py-2 text-sm font-medium hover:border-accent aria-disabled:cursor-default aria-disabled:opacity-50"
      >
        Clear filters
      </button>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm font-medium">
          Sort projects
          <select
            value={sort}
            onChange={(event) => updateSort(event.target.value as "featured" | "title" | "stage")}
            className="min-h-11 rounded-lg border border-border bg-card px-3 text-sm font-normal"
          >
            <option value="featured">Featured first</option>
            <option value="title">Project name (A–Z)</option>
            <option value="stage">Lifecycle stage (A–Z)</option>
          </select>
        </label>
      </div>
      <p role="status" aria-live="polite" className="mt-5 text-sm text-muted">
        {projects.length} matching{" "}
        {projects.length === 1 ? "project" : "projects"}
      </p>
      {projects.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-foreground/30 p-5 text-sm leading-6 text-muted">
          No projects match these filters. Try a different search or clear the filters to see all projects.
        </p>
      ) : (
        <ul className="mt-8 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const action = projectActions[project.slug];
            const href = caseStudyHref(action.href);
            const value = salesFor(project.slug).decision;
            return (
            <li key={project.slug} className="flex min-w-0">
              <article className="card-lift flex w-full min-w-0 max-w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent focus-within:border-accent motion-reduce:transition-none sm:p-5">
                <p className="text-xs font-medium text-muted">
                  {project.featuredOrder !== null ? "Featured · " : ""}
                  {project.categories[0]}
                </p>
                <p className="text-xs text-muted">
                  {project.phase} · {directoryStatus(project.status).label}
                </p>
                {project.preview === "note" ? null : (
                  // The sample table is long on phones; show it from tablet width up.
                  <div className="hidden sm:block">
                    <ProjectEvidence kind={project.preview} compact />
                    {project.sampleNote ? (
                      <SampleDataNote className="mt-2">{project.sampleNote}</SampleDataNote>
                    ) : null}
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">
                    <Link
                      href={href}
                      className="link-rule hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-6 text-muted">
                    {project.summary}
                  </p>
                </div>
                <details className="rounded-xl border border-border bg-background px-3 py-0.5">
                  <summary className="min-h-11 cursor-pointer content-center rounded-sm py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    How it works
                  </summary>
                  <div className="mt-3 space-y-3 text-sm leading-6 text-muted">
                    <p className="text-foreground"><span className="font-medium">Intended value: </span>{value}</p>
                    <p className="text-foreground"><span className="font-medium">Contribution: </span>{project.role}</p>
                    <p>{project.technologies}</p>
                    {project.sampleNote && project.preview === "note" ? (
                      <SampleDataNote>{project.sampleNote}</SampleDataNote>
                    ) : null}
                    <p>Recorded stage: {directoryStatus(project.status).label}. Lifecycle: {project.phase}.</p>
                    <p>{project.scope}</p>
                    {project.preview === "note" ? (
                      <ProjectEvidence kind={project.preview} compact />
                    ) : null}
                    <ProjectTechnologyStack
                      slug={project.slug}
                      className="mt-3"
                      presentation="compact"
                    />
                  </div>
                </details>
                <Link
                  href={href}
                  className="group/cta inline-flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-accent hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{action.label}<span className="sr-only">: {project.title}</span></span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-focus-visible/cta:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/cta:translate-x-0 motion-reduce:group-focus-visible/cta:translate-x-0"
                  >
                    →
                  </span>
                </Link>
              </article>
            </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
