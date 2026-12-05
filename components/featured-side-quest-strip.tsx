"use client";

import Image from "next/image";

import { ArrowLeft } from "@/components/icons/arrow-left";
import { ArrowRight } from "@/components/icons/arrow-right";
import { ProjectEvidence } from "@/components/project-evidence";
import type { FeaturedSlide } from "@/lib/featured-work";
import { getProject } from "@/lib/portfolio";
import {
  directoryProjects,
  type DirectoryPreview,
} from "@/lib/project-directory";
import { projectAction } from "@/lib/project-presentation";
import Link from "next/link";
import { BookOpenText, FileText, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Project marks from the stack atlas brand guide (public/brand/logos). */
const projectMarks: Record<string, string | undefined> = {
  "detector-coverage-atlas": "/brand/logos/secret-scanning-atlas-mark.svg",
  "account-intelligence": "/brand/logos/account-signals-mark.svg",
};

type QuestCard = {
  slide: FeaturedSlide;
  problem: string;
  preview: DirectoryPreview;
};

function cardsFor(slides: readonly FeaturedSlide[]): QuestCard[] {
  return slides.flatMap((slide) => {
    const directory = directoryProjects.find((item) => item.slug === slide.id);
    const project = getProject(slide.id);
    if (!directory || !project) return [];
    return [
      {
        slide,
        problem: project.problem.summary,
        preview: directory.preview,
      },
    ];
  });
}

/**
 * A snap strip, not the Work Embla carousel. Sage cards kept short:
 * title, the problem, one sample and one action. No filters, no autoplay.
 */
export function FeaturedSideQuestStrip({
  slides,
}: {
  slides: readonly FeaturedSlide[];
}) {
  const scroller = useRef<HTMLUListElement>(null);
  const cards = cardsFor(slides);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const visible = cards;

  useEffect(() => {
    const el = scroller.current;
    if (!el) {
      setOverflows(false);
      return;
    }
    const sync = () => {
      setAtStart(el.scrollLeft <= 1);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
      setOverflows(el.scrollWidth > el.clientWidth + 1);
    };
    el.scrollLeft = 0;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      observer.disconnect();
    };
  }, [visible.length]);

  function scrollByCard(direction: -1 | 1) {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const amount = card.getBoundingClientRect().width + 16;
    el.scrollBy({
      left: direction * amount,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  return (
    <div className="w-full max-w-full min-w-0">
      {visible.length === 0 ? null : (
        <ul
          ref={scroller}
          aria-label="Featured builds"
          tabIndex={overflows ? 0 : undefined}
          className="mt-4 flex w-full max-w-full min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 focus-visible:outline-2 focus-visible:outline-ring motion-reduce:scroll-auto"
        >
          {visible.map((card) => {
            const hasExample =
              projectAction(card.slide.id)?.label === "Try the example";
            const action = hasExample
              ? "Try the interactive example"
              : "Read the case study";
            const ActionIcon = hasExample ? Play : FileText;
            // Account intelligence's example is its interactive workflow section.
            const exampleAnchor =
              card.slide.href === "/work/account-intelligence"
                ? "commercial-workflow"
                : "guided-example";
            const href = hasExample
              ? `${card.slide.href}#${exampleAnchor}`
              : card.slide.href;
            return (
              <li
                key={card.slide.id}
                className="w-[min(22rem,85%)] min-w-0 shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
              >
                <article className="card-lift editorial-panel flex h-full max-w-full min-w-0 flex-col overflow-hidden bg-surface-sage p-5 sm:p-6">
                  <h3 className="flex items-center gap-2.5 font-display text-xl leading-tight tracking-tight">
                    <span
                      aria-hidden="true"
                      className="inline-flex w-6 shrink-0 text-muted"
                    >
                      {projectMarks[card.slide.id] ? (
                        <>
                          <Image
                            src={projectMarks[card.slide.id]!}
                            alt=""
                            width={24}
                            height={24}
                            unoptimized
                            className="page-art-light h-6 w-6"
                          />
                          <Image
                            src={projectMarks[card.slide.id]!.replace(
                              ".svg",
                              "-dark.svg",
                            )}
                            alt=""
                            width={24}
                            height={24}
                            unoptimized
                            className="page-art-dark h-6 w-6"
                          />
                        </>
                      ) : (
                        // No joy. family mark (A Key's Day stays Truffle-branded): a plain 1.8 line icon.
                        <BookOpenText
                          size={24}
                          strokeWidth={1.8}
                          focusable="false"
                        />
                      )}
                    </span>
                    <Link
                      href={card.slide.href}
                      className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      {card.slide.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6">
                    <span className="font-medium">Problem: </span>
                    {card.problem}
                  </p>
                  {card.preview === "note" ? null : (
                    // Samples stretch to fill the card so every card's
                    // action sits right under its sample, not after a gap.
                    <div className="mt-3 flex min-w-0 flex-1 flex-col [&>figure]:flex [&>figure]:flex-1 [&>figure]:flex-col [&>figure>:first-child]:flex-1">
                      <ProjectEvidence kind={card.preview} compact />
                    </div>
                  )}
                  <Link
                    href={href}
                    aria-label={`${action} for ${card.slide.title}`}
                    className="editorial-link mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-primary-hover underline underline-offset-4"
                  >
                    <ActionIcon
                      size={16}
                      strokeWidth={1.8}
                      className="shrink-0"
                      aria-hidden="true"
                      focusable="false"
                    />
                    <span>{action}</span>
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      )}
      {/* Scroll controls only when cards extend past the visible strip. */}
      {overflows ? (
        <div className="mt-3 flex max-w-full min-w-0 flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold disabled:opacity-40"
            disabled={atStart || visible.length < 2}
            onClick={() => scrollByCard(-1)}
          >
            <ArrowLeft size={16} className="size-4" />
            Previous featured build
          </button>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold disabled:opacity-40"
            disabled={atEnd || visible.length < 2}
            onClick={() => scrollByCard(1)}
          >
            Next featured build
            <ArrowRight size={16} className="size-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
