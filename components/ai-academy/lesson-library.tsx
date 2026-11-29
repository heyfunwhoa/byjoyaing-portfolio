import Link from "next/link";
import { useRef, useState } from "react";
import { Search, ArrowDown, Check } from "lucide-react";
import type { Lesson } from "@/lib/ai-academy";
import {
  academyResources,
  availabilityLabels,
} from "@/lib/academy/lesson-guidance";
import { getLessonTopic, lessonTopics } from "@/lib/academy/topics";

const control =
  "min-h-11 w-full rounded-lg border border-border bg-card px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Lessons grouped into collapsible topics. Each topic shows its size, time and
 * this session's review progress; practice labs sit under their topic.
 * Searching never changes the open lesson or its answer.
 */
export function LessonLibrary({
  lessons,
  active,
  reviewed,
  onSelect,
}: {
  lessons: Lesson[];
  active: string;
  reviewed: string[];
  onSelect: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  // Topics the reader has opened or closed; unset topics follow the default.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const searchRef = useRef<HTMLInputElement>(null);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const searching = terms.length > 0;
  const matches = lessons.filter((lesson) =>
    terms.every((term) =>
      `${lesson.title} ${lesson.summary} ${lesson.track} ${getLessonTopic(lesson.slug)?.title ?? ""}`
        .toLowerCase()
        .includes(term),
    ),
  );
  const activeTopic = getLessonTopic(active)?.id;
  const groups = lessonTopics
    .map((topic) => {
      const all = lessons.filter(
        (lesson) => getLessonTopic(lesson.slug)?.id === topic.id,
      );
      return {
        ...topic,
        all,
        shown: searching
          ? matches.filter(
              (lesson) => getLessonTopic(lesson.slug)?.id === topic.id,
            )
          : all,
        minutes: all.reduce((sum, lesson) => sum + lesson.minutes, 0),
        done: all.filter((lesson) => reviewed.includes(lesson.slug)).length,
        labs: topic.labs
          .map((id) => academyResources.find((item) => item.id === id))
          .filter((item) => item !== undefined),
      };
    })
    .filter((group) => !searching || group.shown.length > 0);

  return (
    <section
      aria-labelledby="lesson-library-title"
      className="rounded-xl border border-border bg-card p-4"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 id="lesson-library-title" className="font-semibold">
          Lesson library
        </h2>
        <a
          href="#academy-lesson-heading"
          className="inline-flex min-h-11 items-center gap-1 text-sm text-accent underline underline-offset-4"
        >
          Current lesson <ArrowDown size={14} aria-hidden="true" />
        </a>
      </div>
      <label htmlFor="lesson-search" className="mb-2 block text-sm font-medium">
        Search lessons
      </label>
      <div className="relative">
        <Search
          size={17}
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3 text-muted"
        />
        <input
          id="lesson-search"
          ref={searchRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Topic or question"
          className={`${control} pl-9`}
          aria-describedby="lesson-results"
        />
      </div>
      <p
        id="lesson-results"
        role="status"
        className="mt-3 text-xs leading-5 text-muted"
      >
        {searching
          ? `${matches.length} ${matches.length === 1 ? "lesson" : "lessons"} found`
          : `${lessons.length} lessons in ${lessonTopics.length} topics`}
      </p>
      {searching && (
        <button
          type="button"
          className="min-h-11 text-sm text-accent underline underline-offset-4"
          onClick={() => {
            setQuery("");
            searchRef.current?.focus();
          }}
        >
          Clear lesson search
        </button>
      )}
      {groups.length ? (
        <div className="mt-3 space-y-2">
          {groups.map((group) => {
            const open = searching
              ? true
              : (toggled[group.id] ?? group.id === activeTopic);
            return (
              <details
                key={group.id}
                open={open}
                onToggle={(event) => {
                  if (searching) return;
                  const next = event.currentTarget.open;
                  if (next !== open)
                    setToggled((current) => ({ ...current, [group.id]: next }));
                }}
                className="rounded-lg border border-border bg-background px-3 open:border-accent"
              >
                <summary className="min-h-11 cursor-pointer rounded-sm py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  <span className="text-sm font-semibold">{group.title}</span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {group.all.length}{" "}
                    {group.all.length === 1 ? "lesson" : "lessons"} ·{" "}
                    {group.minutes} min
                    {group.done > 0 && (
                      <>
                        {" "}
                        · {group.done} of {group.all.length} reviewed
                      </>
                    )}
                  </span>
                </summary>
                <ul className="space-y-1 pb-3">
                  {group.shown.map((lesson) => (
                    <li key={lesson.slug}>
                      <button
                        type="button"
                        onClick={() => onSelect(lesson.slug)}
                        aria-current={
                          active === lesson.slug ? "true" : undefined
                        }
                        className={`min-h-11 w-full rounded-lg border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${active === lesson.slug ? "border-accent bg-card" : "border-transparent hover:border-border hover:bg-card"}`}
                      >
                        <span className="text-xs text-muted">
                          {lesson.level} · {lesson.minutes} min
                        </span>
                        <span className="mt-1 block text-sm leading-6 font-semibold">
                          {lesson.title}
                        </span>
                        {reviewed.includes(lesson.slug) && (
                          <span className="mt-1 flex items-center gap-1 text-xs text-muted">
                            <Check size={12} aria-hidden="true" /> Reviewed this
                            session
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
                {!searching && group.labs.length > 0 && (
                  <div className="border-t border-border pt-3 pb-3">
                    <p className="px-3 text-xs font-semibold tracking-wide text-muted uppercase">
                      Practice
                    </p>
                    <ul className="mt-1 space-y-1">
                      {group.labs.map((lab) => (
                        <li key={lab.id} className="px-3 py-1">
                          <span className="block text-xs text-muted">
                            {availabilityLabels[lab.availability]} ·{" "}
                            {lab.format}
                          </span>
                          <Link
                            href={lab.href}
                            className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            {lab.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </details>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 rounded-lg border border-dashed border-border p-4 text-sm leading-6">
          <p className="font-semibold">No lessons found</p>
          <p className="mt-1 text-muted">
            Try a broader topic or clear your search. Your current lesson is
            still open.
          </p>
        </div>
      )}
    </section>
  );
}
