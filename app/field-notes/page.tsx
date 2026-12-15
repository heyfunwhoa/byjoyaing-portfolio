import Link from "next/link";
import { Crosshair, FlaskConical, ListChecks, NotebookPen, Route, Telescope, UsersRound, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { AtlasMark } from "@/components/atlas-marks";
import { ArrowUpRight } from "@/components/icons/arrow-up-right";
import { accountSignals, atlases } from "@/components/atlas-resources";
import { MovedPlaybookLinks } from "@/components/field-notes/moved-playbook-links";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { OnThisPage } from "@/components/on-this-page";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = completePageMetadata({
  title: "Field Notes",
  description: "How I sell, coach and make sense of security markets: deal guides, coaching, playbooks, notes and research tools.",
  alternates: { canonical: "/field-notes" },
  openGraph: { url: "/field-notes" },
}, "/field-notes");

type Tag = "illustrative" | "interactive";
type Guide = { title: string; href: string; summary: string; tags?: Tag[]; outline?: boolean; extra?: { label: string; href: string } };

/** Labels tell a reader what a guide is before they open it. See the brand guide's icon vocabulary. */
function GuideTags({ tags, outline }: { tags?: Tag[]; outline?: boolean }) {
  if (!tags?.length && !outline) return null;
  return (
    <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-muted">
      {outline ? (
        <span className="inline-flex items-center gap-1"><ListChecks size={14} strokeWidth={1.8} aria-hidden="true" focusable="false" />Outlines</span>
      ) : null}
      {tags?.includes("illustrative") ? (
        <span className="inline-flex items-center gap-1"><FlaskConical size={14} strokeWidth={1.8} aria-hidden="true" focusable="false" />Illustrative</span>
      ) : null}
      {tags?.includes("interactive") ? <span>Interactive</span> : null}
    </span>
  );
}

function SectionHeading({ id, icon: Icon, children }: { id: string; icon: LucideIcon; children: string }) {
  return (
    <h2 id={id} className="flex items-center gap-2.5 font-display text-2xl tracking-tight">
      <Icon size={22} strokeWidth={1.8} aria-hidden="true" focusable="false" className="shrink-0 text-accent" />
      {children}
    </h2>
  );
}

// Section ids keep the old anchors (#featured, #coming-later) working.
const groups: { id: string; heading: string; icon: LucideIcon; intro: string; guides: Guide[] }[] = [
  {
    id: "featured",
    heading: "How I sell",
    icon: Crosshair,
    intro: "An enterprise security deal, first meeting to handoff.",
    guides: [
      {
        title: "Run an enterprise deal",
        href: "/field-notes/enterprise-deal",
        summary: "A fictional security evaluation, from discovery to decision.",
        tags: ["illustrative"],
        extra: {
          label: "See the brief, scorecard and action plan",
          href: "https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/docs/enterprise-evaluation/case-study.md",
        },
      },
      { title: "Map a buying group", href: "/field-notes/multithreading", summary: "An interactive exercise: spot whose view is missing.", tags: ["interactive"] },
      { title: "Close and hand off", href: "/field-notes/close-to-handoff", summary: "Security review, purchasing and the handoff to customer success." },
    ],
  },
  {
    id: "coach",
    heading: "How I coach and build a team",
    icon: UsersRound,
    intro: "Hiring, ramping and coaching sellers while carrying a number.",
    guides: [
      { title: "Coach this call", href: "/field-notes/sales-coaching", summary: "Coach a rep through the discovery call above.", tags: ["illustrative"] },
      { title: "Ramp a new AppSec seller", href: "/field-notes/sales-coaching#ramp", summary: "A hiring scorecard, a coaching session and a plan to the first two wins.", tags: ["illustrative"] },
      { title: "Build a sales motion", href: "/field-notes/build-the-motion", summary: "When the first seller needs help, and who to hire." },
    ],
  },
  {
    id: "coming-later",
    heading: "Playbooks and tools",
    icon: Route,
    intro: "Outlines and calculators I come back to.",
    guides: [
      { title: "Browse the Playbook Library", href: "/field-notes/playbooks", summary: "Sales and marketing outlines, plus capacity and automation-cost calculators.", outline: true, tags: ["interactive"] },
      { title: "Use AI in selling", href: "/field-notes/ai-in-the-sales-cycle", summary: "What I’d hand to AI, and what I’d check myself." },
    ],
  },
];

const notes = [
  {
    title: "What a rotation-guide audit taught me about evidence",
    href: "/field-notes/rotation-audit",
    summary: "An Azure guide looked like a match until I checked which credential it covered. What I check now.",
  },
  {
    title: "The developer workstation is the new soft target",
    href: "/field-notes/developer-workstations",
    summary: "Who owns the risk on a developer’s laptop? That question shapes which buyer I’d talk to first.",
  },
];

// Heading and intro on the left, guides on the right from md up; stacked on phones.
const twoColumn = "scroll-mt-32 border-b border-border py-8 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:content-start md:gap-x-10";

const textLink = "inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";
const exerciseLink = "inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-card px-2 text-sm sm:px-4 font-semibold text-accent underline underline-offset-4 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2";

export default function FieldNotesPage() {
  return (
    <PageMain>
      <header className="grid items-center gap-5 border-b border-border py-6 sm:py-8 md:grid-cols-[minmax(0,1fr)_7rem]">
        <div>
          <h1 className="editorial-title">Field Notes</h1>
          <p className="mt-3 max-w-2xl leading-7 text-muted">A working notebook on how I sell, coach and make sense of security markets.</p>
        </div>
        <div className="hidden md:block"><OrbitStudyIllustration variant="field-notes" /></div>
      </header>

      <OnThisPage
        compact
        items={[
          { id: "featured", label: "Sell" },
          { id: "coach", label: "Coach" },
          { id: "coming-later", label: "Playbooks" },
          { id: "notes-from-the-field", label: "Notes" },
          { id: "atlases", label: "Atlases" },
        ]}
      />

      <section id="discovery-practice" aria-labelledby="discovery-practice-heading" className="my-6 scroll-mt-24 rounded-xl border border-border bg-surface-clay/40 p-5 sm:my-8 sm:p-6">
        <h2 id="discovery-practice-heading" className="editorial-section-title">How I know discovery is working</h2>
        <p className="mt-2 max-w-2xl leading-7 text-muted">
          Discovery is working when the buyer can explain what’s worth changing, and why. I start with “Walk me through the last time this
          happened,” then play back what I heard. From there, we move forward, bring in another perspective, or agree to pause.
        </p>
        <GuideTags tags={["interactive", "illustrative"]} />
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="/field-notes/discovery-notebook" className={exerciseLink}>Open the notebook</a>
          <Link href="/field-notes/sales-coaching" className={exerciseLink}>Coach this call</Link>
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className={twoColumn}>
          <SectionHeading id={`${group.id}-heading`} icon={group.icon}>{group.heading}</SectionHeading>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted md:col-start-1">{group.intro}</p>
          <ul className="mt-2 divide-y divide-border md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0">
            {group.guides.map(({ title, href, summary, tags, outline, extra }) => (
              <li key={href} className="grid gap-1 py-3 first:pt-0">
                <div>
                  <Link href={href} className={textLink}>{title}</Link>
                  <GuideTags tags={tags} outline={outline} />
                </div>
                <div>
                  <p className="text-sm leading-6 text-muted">{summary}</p>
                  {extra ? (
                    <a href={extra.href} className={textLink} target="_blank" rel="noopener noreferrer">
                      {extra.label} (GitHub)
                      <ArrowUpRight size={14} className="ml-0.5 inline-block align-[-0.1em]" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          {group.id === "coming-later" ? <MovedPlaybookLinks /> : null}
        </section>
      ))}

      {/* Notes grow over time: add new ones at the top of `notes`. */}
      <section id="notes-from-the-field" aria-labelledby="notes-heading" className={twoColumn}>
        <SectionHeading id="notes-heading" icon={NotebookPen}>Recent notes</SectionHeading>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted md:col-start-1">What I’m learning about security markets, newest first.</p>
        <ul className="mt-4 grid gap-y-5 md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0">
          {notes.map(({ title, href, summary }) => (
            <li key={href} className="border-t border-border pt-3 first:border-t-0 first:pt-0">
              <h3 className="font-display text-2xl leading-tight tracking-tight">
                <Link href={href} className="inline-flex min-h-11 items-center rounded-sm underline decoration-accent/50 underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2">{title}</Link>
              </h3>
              <p className="mt-2 max-w-lg leading-7 text-muted">{summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="atlases"
        aria-labelledby="atlases-heading"
        className="my-8 scroll-mt-32 rounded-xl border border-border bg-surface-clay/40 p-5 sm:p-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:content-start md:gap-x-10"
      >
        <SectionHeading id="atlases-heading" icon={Telescope}>The atlases</SectionHeading>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted md:col-start-1">Sourced research tools I build on the side.</p>
        <div className="mt-2 md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0">
          <ul className="divide-y divide-border">
            {atlases.map((atlas) => (
              <li key={atlas.id} className="flex gap-3 py-3 first:pt-0">
                <span className="mt-2.5">
                  <AtlasMark atlas={atlas.id} />
                </span>
                <div className="min-w-0">
                  <h3 className="flex min-h-11 flex-wrap items-center gap-x-3 text-base font-semibold">
                    {atlas.name}
                    <span className="text-xs font-medium text-muted">Coming soon</span>
                  </h3>
                  <p className="max-w-2xl text-sm leading-6 text-muted">{atlas.summary}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 border-t border-border pt-3">
            <span className="mt-2.5">
              <AtlasMark atlas={accountSignals.id} />
            </span>
            <div className="min-w-0">
              <h3 className="flex min-h-11 flex-wrap items-center gap-x-3 text-base font-semibold">
                {accountSignals.name}
                <span className="text-xs font-medium text-muted">Coming soon</span>
              </h3>
              <p className="max-w-2xl text-sm leading-6 text-muted">{accountSignals.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="private" aria-labelledby="work-heading" className="scroll-mt-24 py-6">
        <h2 id="work-heading" className="font-display text-2xl tracking-tight">See the work behind the ideas</h2>
        <ul className="mt-2 flex flex-wrap gap-x-6">
          <li><Link className={textLink} href="/experience">Experience</Link></li>
          <li><Link className={textLink} href="/side-quests">Projects</Link></li>
          <li><Link className={textLink} href="/contact">Request a walkthrough of any guide</Link></li>
        </ul>
      </section>
    </PageMain>
  );
}
