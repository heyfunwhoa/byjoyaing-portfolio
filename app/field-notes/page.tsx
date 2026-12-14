import Link from "next/link";
import type { Metadata } from "next";
import { AtlasMark } from "@/components/atlas-marks";
import { MovedPlaybookLinks } from "@/components/field-notes/moved-playbook-links";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = completePageMetadata({
  title: "Field Notes",
  description: "A working notebook on how I sell, coach, and make sense of security markets. Try a discovery call, read my field notes, or borrow a sales playbook.",
  alternates: { canonical: "/field-notes" },
  openGraph: { url: "/field-notes" },
}, "/field-notes");

const notes = [
  {
    title: "What a rotation-guide audit taught me about evidence",
    href: "/field-notes/rotation-audit",
    summary: "An Azure guide looked like a match until I checked which credential it covered. Here’s what I look for now.",
  },
  {
    title: "The Developer Workstation Is the New Soft Target",
    href: "/field-notes/developer-workstations",
    summary: "Who owns the risk on a developer’s laptop? That question shapes which buyer I’d talk to first.",
  },
];

const guides = [
  { title: "Ramp a new AppSec seller", href: "/field-notes/sales-coaching#ramp", summary: "Try the hiring scorecard, coach a rep through a release decision and track the cohort’s first two wins." },
  { title: "Build a sales motion", href: "/field-notes/build-the-motion", summary: "Decide when the first seller needs help and who to hire." },
  { title: "Run an enterprise deal", href: "/field-notes/enterprise-deal", summary: "Follow a fictional security evaluation from discovery to a buying decision." },
  { title: "Map a buying group", href: "/field-notes/multithreading", summary: "Try the interactive exercise to spot whose perspective is missing." },
  { title: "Close and hand off", href: "/field-notes/close-to-handoff", summary: "Plan for security review, purchasing, and the handoff to customer success." },
  { title: "Use AI in selling", href: "/field-notes/ai-in-the-sales-cycle", summary: "See what I’d delegate to AI and what I’d check myself." },
  { title: "From technical evaluation to buying decision (GitHub)", href: "https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/docs/enterprise-evaluation/case-study.md", summary: "See the executive brief, scorecard, and mutual action plan for a fictional deal." },
];

/** Staged release: atlases show "Coming soon" with no links until Kristen announces them. */
const atlases = [
  { id: "stack", name: "stack atlas", note: "I built a sourced map to see where security and engineering products overlap." },
  { id: "scanning", name: "secret scanning atlas", note: "I trace detector claims to their sources so I can compare what each scanner covers." },
  { id: "partner", name: "partner atlas", note: "I use sample accounts to show what a rep should review before sharing them with a partner." },
] as const;

const textLink = "inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";
const exerciseLink = "inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-card px-2 text-sm sm:px-4 font-semibold text-accent underline underline-offset-4 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2";

export default function FieldNotesPage() {
  return (
    <PageMain>
      <header className="grid items-center gap-5 border-b border-border py-6 sm:py-8 md:grid-cols-[minmax(0,1fr)_7rem]">
        <div>
          <h1 className="editorial-title">Field Notes</h1>
          <p className="mt-3 max-w-2xl leading-7 text-muted">A working notebook on how I sell, coach, and make sense of security markets.</p>
        </div>
        <div className="hidden md:block"><OrbitStudyIllustration variant="field-notes" /></div>
      </header>

      <section id="discovery-practice" aria-labelledby="discovery-practice-heading" className="my-6 scroll-mt-24 rounded-xl border border-border bg-surface-clay/40 p-5 sm:my-8 sm:p-6">
        <h2 id="discovery-practice-heading" className="editorial-section-title">How I know discovery is working</h2>
        <p className="mt-2 max-w-2xl leading-7 text-muted">
          I start with “Walk me through the last time this happened.” I check what I heard, then ask the buyer what’s worth changing and why.
          Sometimes we need another perspective. Sometimes we agree to pause.
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">Try it as the seller or the coach on a fictional call with Juniper Ferry.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <a href="/field-notes/discovery-notebook" className={exerciseLink}>Open the notebook</a>
          <Link href="/field-notes/sales-coaching" className={exerciseLink}>Coach this call</Link>
        </div>
      </section>

      <section id="notes-from-the-field" aria-labelledby="more-reading" className="scroll-mt-24 border-b border-border pb-8">
        <h2 id="more-reading" className="editorial-section-title scroll-mt-24">Notes from the field</h2>
        <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {notes.map(({ title, href, summary }) => (
            <li key={href} className="border-t border-border pt-3">
              <h3 className="font-display text-2xl leading-tight tracking-tight">
                <Link href={href} className="inline-flex min-h-11 items-center rounded-sm underline decoration-accent/50 underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2">{title}</Link>
              </h3>
              <p className="mt-2 max-w-lg leading-7 text-muted">{summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-24 border-b border-border py-6">
        <h2 id="featured-heading" className="font-display text-2xl tracking-tight">Sales guides</h2>
        <ul className="mt-2 divide-y divide-border">
          {guides.map(({ title, href, summary }) => (
            <li key={href} className="py-2 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center sm:gap-6">
              <Link href={href} className={textLink}>{title}</Link>
              <p className="text-sm leading-6 text-muted">{summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="coming-later" aria-labelledby="library-heading" className="scroll-mt-24 border-b border-border py-6">
        <h2 id="library-heading" className="font-display text-2xl tracking-tight">Playbooks and calculators</h2>
        <p className="mt-2 text-sm leading-6 text-muted">Sales and marketing outlines, plus calculators for sales capacity and automation costs.</p>
        <Link href="/field-notes/playbooks" className={textLink}>Browse the Playbook Library</Link>
        <MovedPlaybookLinks />
      </section>

      <section id="atlases" aria-labelledby="atlases-heading" className="scroll-mt-24 border-b border-border py-6">
        <h2 id="atlases-heading" className="font-display text-2xl tracking-tight">The atlases</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">I build these research tools in my own time.</p>
        <ul className="mt-2 divide-y divide-border">
          {atlases.map((atlas) => (
            <li key={atlas.id} className="flex gap-3 py-3">
              <span className="mt-2.5">
                <AtlasMark atlas={atlas.id} />
              </span>
              <div className="min-w-0">
                <h3 className="flex min-h-11 flex-wrap items-center gap-x-3 text-base font-semibold">
                  {atlas.name}
                  <span className="text-xs font-medium text-muted">Coming soon</span>
                </h3>
                <p className="max-w-2xl text-sm leading-6 text-muted">{atlas.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="private" aria-labelledby="work-heading" className="scroll-mt-24 py-6">
        <h2 id="work-heading" className="font-display text-2xl tracking-tight">See the work behind the ideas</h2>
        <ul className="mt-2 flex flex-wrap gap-x-6">
          <li><Link className={textLink} href="/experience">Professional experience</Link></li>
          <li><Link className={textLink} href="/side-quests">Explore Projects</Link></li>
          <li><Link className={textLink} href="/contact">Request a walkthrough</Link></li>
        </ul>
      </section>
    </PageMain>
  );
}
