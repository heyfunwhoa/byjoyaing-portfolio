import { ArrowRight } from "@/components/icons/arrow-right";
import { SceneArt } from "@/components/scene-art";
import Link from "next/link";

/**
 * Three-destination editorial bento.
 * Reading order stays Work, then Field Notes, then Projects.
 * Tiles stack in that order below the `lg` breakpoint.
 * Asymmetric spans apply only from `lg` up.
 */
export function EditorialBento({
  title = "Explore my work.",
  hideTitle = false,
}: {
  title?: string;
  /** Keep the heading for screen readers only. */
  hideTitle?: boolean;
} = {}) {
  return (
    <section aria-labelledby="explore-bento-title" className="section-enter border-b border-border py-12 sm:py-16">
      <h2 id="explore-bento-title" className={hideTitle ? "sr-only" : "editorial-section-title mt-3 max-w-[14ch]"}>
        {title}
      </h2>

      <div className={`${hideTitle ? "" : "mt-8 "}grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:gap-4`}>
        <Link
          href="/experience#selected-work"
          className="card-lift group editorial-panel relative flex min-h-44 min-w-0 flex-col overflow-hidden bg-surface-dark p-6 text-surface-dark-ink transition-colors hover:bg-surface-dark-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:col-span-2 sm:min-h-48 sm:p-8 lg:col-span-7 lg:row-span-2 lg:min-h-[18rem]"
        >
          <p className="editorial-eyebrow text-[#D6C8B6]">Experience</p>
          <span aria-hidden="true" className="mt-4 block h-px w-12 bg-[#E6B59A]" />
          <h3 className="mt-6 max-w-[12ch] font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-tight">
            How I sell and coach
          </h3>
          <ArrowRight aria-hidden="true" size={20} className="nudge-link mt-4" />
          <SceneArt name="experience" onDark className="-mb-6 mt-6 h-40 w-full self-end object-right-bottom sm:absolute sm:bottom-0 sm:right-6 sm:mb-0 sm:mt-0 sm:h-[82%] sm:w-[54%]" />
        </Link>

        <Link
          href="/field-notes"
          className="card-lift group editorial-panel relative flex min-h-44 min-w-0 pb-10 flex-col bg-surface-clay p-6 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-7 lg:col-span-5"
        >
          <p className="editorial-eyebrow">Field Notes</p>
          <h3 className="mt-4 max-w-[15.5rem] text-pretty font-display text-3xl leading-tight">What I’m learning in the field</h3>
          <ArrowRight aria-hidden="true" size={20} className="nudge-link mt-4" />
          <SceneArt name="field-notes" className="absolute bottom-5 right-6 h-20 w-24 sm:h-16 sm:w-20 md:h-20 md:w-24 object-right-bottom" />
        </Link>

        <Link
          href="/side-quests"
          className="card-lift group editorial-panel relative flex min-h-44 min-w-0 pb-10 flex-col bg-surface-sage p-6 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-7 lg:col-span-5"
        >
          <p className="editorial-eyebrow">Projects</p>
          <h3 className="mt-4 max-w-[12rem] text-pretty font-display text-3xl leading-tight">What I build on my own</h3>
          <ArrowRight aria-hidden="true" size={20} className="nudge-link mt-4" />
          <SceneArt name="projects" className="absolute bottom-5 right-6 h-24 w-28 sm:h-16 sm:w-20 md:h-24 md:w-28 object-right-bottom" />
        </Link>
      </div>
    </section>
  );
}
