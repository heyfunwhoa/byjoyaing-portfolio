import Link from "next/link";
import type { Metadata } from "next";
import { EditorialThemeLabel } from "@/components/icons/editorial-theme";
import { MovedPlaybookLinks } from "@/components/field-notes/moved-playbook-links";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = completePageMetadata({
  title: "Field Notes",
  description: "Practice a discovery call, coach the next conversation, or use an enterprise sales guide. Explore sales and marketing playbooks and planning calculators.",
  alternates: { canonical: "/field-notes" },
  openGraph: { url: "/field-notes" },
}, "/field-notes");

const guides = [
  {
    title: "How I'd Build a Motion at Your Stage",
    href: "/field-notes/build-the-motion",
    task: "Build a sales motion",
    format: "Planning guide",
    theme: "Strategy",
    when: "Decide when the first seller needs help and who to hire.",
  },
  {
    title: "Strategic Enterprise Deal Anatomy",
    href: "/field-notes/enterprise-deal",
    task: "Run an enterprise deal",
    format: "Deal walkthrough",
    theme: "Strategy",
    when: "The technology fits. What would get the buyer to a decision?",
  },
  {
    title: "Multithreading & Stakeholder Mapping",
    href: "/field-notes/multithreading",
    task: "Map a buying group",
    format: "Interactive exercise",
    theme: "People",
    when: "See whose perspective is missing when a deal depends on one contact.",
  },
  {
    title: "From Verbal Yes to Live Customer",
    href: "/field-notes/close-to-handoff",
    task: "Close and hand off",
    format: "Process guide",
    theme: "Systems",
    when: "Plan for security review, purchasing and the handoff to customer success.",
  },
  {
    title: "AI in the Sales Cycle",
    href: "/field-notes/ai-in-the-sales-cycle",
    task: "Use AI in selling",
    format: "Workflow guide",
    theme: "Systems",
    when: "See what I’d delegate to AI and what a seller still needs to check.",
  },
] as const;

const textLink = "inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";

export default function FieldNotesPage() {
  return (
    <PageMain>
      <header className="grid items-center gap-5 border-b border-border py-8 sm:py-12 md:grid-cols-[minmax(0,1fr)_9rem]">
        <div>
          <h1 className="editorial-title">Field Notes</h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            A working notebook on how I sell and coach. Building a team? Start with{" "}
            <Link className="font-semibold text-accent underline underline-offset-4" href="/field-notes/build-the-motion#first-hire">who I’d hire first</Link>.
            {" "}Running a complex deal? Try the{" "}
            <Link className="font-semibold text-accent underline underline-offset-4" href="/field-notes/enterprise-deal">fictional security evaluation</Link>.
          </p>
          <nav aria-label="Field Notes sections" className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            <a href="#discovery-practice" className={textLink}>Discovery practice</a>
            <a href="#featured" className={textLink}>Explore featured guides</a>
            <Link href="/field-notes/playbooks" className={textLink}>Browse playbooks</Link>
          </nav>
        </div>
        <div className="hidden md:block"><OrbitStudyIllustration variant="field-notes" /></div>
      </header>

      <section id="discovery-practice" aria-labelledby="discovery-practice-heading" className="scroll-mt-24 border-b border-border py-8">
        <h2 id="discovery-practice-heading" className="editorial-section-title">Run a discovery call. Coach the next one.</h2>
        <p className="mt-2 max-w-2xl leading-7 text-muted">The same fictional call at Juniper Ferry, from the seller’s notes to the manager’s 1:1.</p>
        <div className="mt-5 grid overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-2">
          <article className="min-w-0 border-b border-border bg-surface-clay/40 p-5 sm:border-e sm:border-b-0 sm:p-6">
            <p className="text-sm font-medium text-muted">For the seller</p>
            <h3 className="mt-2 font-display text-2xl tracking-tight">Enterprise discovery notebook</h3>
            <p className="mt-2 max-w-md leading-7 text-muted">Capture the buyer’s words, check what the problem costs, and draft a follow-up the buyer can correct.</p>
            <a href="/field-notes/discovery-notebook" className={textLink + " mt-2"}>Open the notebook</a>
          </article>
          <article className="min-w-0 p-5 sm:p-6">
            <p className="text-sm font-medium text-muted">For the manager</p>
            <h3 className="mt-2 font-display text-2xl tracking-tight">Sales coaching and onboarding</h3>
            <p className="mt-2 max-w-md leading-7 text-muted">Compare the rep’s first question with a coached retry. Did the buyer agree to an evaluation or another conversation?</p>
            <Link href="/field-notes/sales-coaching" className={textLink + " mt-2"}>Coach this call</Link>
          </article>
        </div>
      </section>

      <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-24 border-b border-border py-8">
        <h2 id="featured-heading" className="font-display text-3xl tracking-tight">Sales strategy and deal guides</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {guides.map(({ theme, task, title, href, when, format }) => (
            <article key={href} className="card-lift relative min-w-0 rounded-xl border border-border bg-card p-5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-accent">
                <EditorialThemeLabel theme={theme} />
                <span aria-hidden="true">·</span>
                <span>{task}</span>
              </p>
              <h3 className="mt-2 font-display text-xl tracking-tight">
                <Link href={href} className="underline decoration-current/40 underline-offset-4 after:absolute after:inset-0 after:rounded-xl">{title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{when}</p>
              <p className="mt-3 text-xs font-medium text-muted">{format}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="coming-later" aria-labelledby="library-heading" className="scroll-mt-24 border-b border-border py-8">
        <h2 id="library-heading" className="font-display text-2xl tracking-tight">Playbook Library</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Find an outline for the meeting or campaign you’re planning, or test your assumptions about sales capacity and automation costs.</p>
        <nav aria-label="Playbook collections" className="mt-2 flex flex-wrap gap-x-6">
          <Link id="sales-playbooks" data-moved-playbook href="/field-notes/playbooks#sales-playbooks" className={textLink}>Browse sales playbooks</Link>
          <Link id="marketing-playbooks" data-moved-playbook href="/field-notes/playbooks#marketing-playbooks" className={textLink}>Browse marketing playbooks</Link>
          <Link id="interactive-planning" data-moved-playbook href="/field-notes/playbooks#interactive-planning" className={textLink}>Planning calculators</Link>
        </nav>
        <MovedPlaybookLinks />
      </section>
      <section aria-labelledby="more-reading" className="border-b border-border py-6">
        <h2 id="more-reading" className="font-display text-2xl tracking-tight">More published reading</h2>
        <ul className="mt-2">
          <li>
            <Link className={textLink} href="https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/docs/enterprise-evaluation/case-study.md">From Technical Evaluation to Buying Decision (GitHub)</Link>
            <p className="max-w-2xl text-sm leading-6 text-muted">A fictional buying decision with an executive brief, an evaluation scorecard, and a mutual action plan.</p>
          </li>
          <li>
            <Link className={textLink} href="/field-notes/rotation-audit">What a rotation-guide audit taught me about evidence</Link>
            <p className="max-w-2xl text-sm leading-6 text-muted">How I check whether remediation guidance fits the credential and action in front of me.</p>
          </li>
          <li><Link className={textLink} href="/field-notes/developer-workstations">The Developer Workstation Is the New Soft Target</Link><p className="max-w-2xl text-sm leading-6 text-muted">A security market perspective on who owns workstation risk and where a sales team could test demand.</p></li>
        </ul>
      </section>

      <section id="private" aria-labelledby="work-heading" className="scroll-mt-24 py-6">
        <h2 id="work-heading" className="font-display text-2xl tracking-tight">See the work behind the ideas</h2>
        <ul className="mt-2 flex flex-wrap gap-x-6">
          <li><Link className={textLink} href="/work">Professional work</Link></li>
          <li><Link className={textLink} href="/side-quests">Explore Side Quests</Link></li>
          <li><Link className={textLink} href="/contact">Request a walkthrough</Link></li>
        </ul>
      </section>
    </PageMain>
  );
}
