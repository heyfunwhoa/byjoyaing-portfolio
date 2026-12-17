"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Collapsible } from "radix-ui";
import {
  ChevronDown,
  Crosshair,
} from "lucide-react";
import { editorialThemeIcons } from "@/components/icons/editorial-theme";
import { BentoGrid } from "@/components/ui/bento-grid";
import styles from "./work-explorer.module.css";

const categories = [
  {
    id: "enterprise-sales",
    title: "Enterprise Sales",
    evidenceLabel: "From signal to signed deal",
    description:
      "Application security, product security, R&D and engineering were all part of the manufacturing deal. It took three to six months from first meeting to signature.",
    Icon: Crosshair,
  },
  {
    id: "people-leadership",
    title: "People & Leadership",
    evidenceLabel: "From hire to first win",
    description: "At Truffle Security and Forcepoint, I coached SDRs through research, campaigns, call reviews and deal management while carrying my own quota. One SDR I coached was promoted to AE.",
    Icon: editorialThemeIcons.People,
  },
  {
    id: "gtm-strategy",
    title: "GTM Strategy",
    evidenceLabel: "From field questions to team playbooks",
    description: "At Truffle Security, the same questions kept coming up in evaluations. I turned them into guides our sales team used.",
    Icon: editorialThemeIcons.Strategy,
  },
] as const;

/** Bento composition from the local Magic UI bank; Radix owns disclosure semantics. */
export function WorkExplorer({ stories }: { stories: ReactNode[] }) {
  const [active, setActive] = useState<string | null>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.slice(1);
      if (categories.some((category) => category.id === id)) setActive(id);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  function close(id: string) {
    setActive(null);
    triggers.current[id]?.focus();
  }

  return (
    <BentoGrid className="mt-7 auto-rows-auto items-start md:auto-rows-auto md:grid-cols-2 lg:grid-cols-3">
      {categories.map(
        ({ id, title, evidenceLabel, description, Icon }, index) => (
          <Collapsible.Root
            key={id}
            open={active === id}
            onOpenChange={(open) => setActive(open ? id : null)}
            className="contents"
          >
            <div
              id={id}
              className={`min-w-0 scroll-mt-24 self-stretch ${index === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div
                data-state={active === id ? "open" : "closed"}
                className={`${styles.card} relative flex h-full min-h-60 w-full flex-col rounded-2xl border p-5 text-left sm:min-h-72 sm:p-7 ${index === 0 ? `${styles.lead} border-foreground bg-foreground text-background` : "border-border bg-card text-foreground"}`}
              >
                <span
                  aria-hidden="true"
                  className={`${styles.symbol} mb-4 flex size-12 items-center justify-center sm:mb-6 sm:size-14 rounded-2xl border border-current/25`}
                >
                  <Icon strokeWidth={1.8} focusable="false" className="size-6 sm:size-7" />
                </span>
                <h3
                  className={`font-display leading-tight ${index === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}
                >
                  {title}
                </h3>
                <p className={`mt-2 text-sm font-semibold ${index === 0 ? `${styles.leadAccent} text-surface-clay` : "text-muted"}`}>
                  {evidenceLabel}
                </p>
                <span className="mt-3 max-w-md text-sm leading-6">
                  {description}
                </span>
                <Collapsible.Trigger asChild>
                  <button
                    ref={(node) => { triggers.current[id] = node; }}
                    type="button"
                    data-work-project={active === id ? undefined : id}
                    aria-controls={`${id}-evidence`}
                    className="mt-auto flex min-h-11 w-full items-center justify-between gap-3 pt-6 text-left text-sm font-semibold after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span>{active === id ? "Close story" : "Read story"}<span className="sr-only"> for {title}</span></span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`${styles.chevron} size-5 shrink-0 ${index === 0 ? `${styles.leadAccent} text-surface-clay` : "text-accent"} ${active === id ? "rotate-180" : ""}`}
                    />
                  </button>
                </Collapsible.Trigger>
              </div>
            </div>
            <Collapsible.Content
              id={`${id}-evidence`}
              className={`${styles.panel} col-span-full min-w-0 md:order-1`}
            >
              <section
                aria-label={`${title} evidence`}
                className="rounded-2xl border border-border bg-surface-sage p-3 sm:p-5"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2">
                  <p className="text-sm font-semibold">
                    {title} / The story behind the work
                  </p>
                  <button
                    type="button"
                    aria-label={`Close story: ${title}`}
                    onClick={() => close(id)}
                    className="min-h-11 rounded-lg px-3 text-sm font-semibold text-foreground underline underline-offset-4"
                  >
                    Close story<span className="sr-only">: {title}</span>
                  </button>
                </div>
                {stories[index]}
              </section>
            </Collapsible.Content>
          </Collapsible.Root>
        ),
      )}
    </BentoGrid>
  );
}
