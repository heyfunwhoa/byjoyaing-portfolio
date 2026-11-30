import Link from "next/link";
import type { Metadata } from "next";
import { Handshake, Route, Users } from "lucide-react";
import { MovedPlaybookLinks } from "@/components/field-notes/moved-playbook-links";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = completePageMetadata({
  title: "Field Notes",
  description: "How I build a sales motion, run an enterprise deal and coach a seller. Read a field guide or browse the sales and marketing playbooks.",
  alternates: { canonical: "/field-notes" },
  openGraph: { url: "/field-notes" },
}, "/field-notes");

const guides = [
  {
    title: "How I'd Build a Motion at Your Stage",
    href: "/field-notes/build-the-motion",
    task: "Build a sales motion",
    format: "Planning guide",
    icon: Route,
    when: "Start here when you’re deciding what the first seller should prove and who to hire next.",
  },
  {
    title: "Strategic Enterprise Deal Anatomy",
    href: "/field-notes/enterprise-deal",
    task: "Run an enterprise deal",
    format: "Deal walkthrough",
    icon: Handshake,
    when: "Use this when a technical evaluation is moving forward but the buying decision is still unclear.",
  },
  {
    title: "Multithreading & Stakeholder Mapping",
    href: "/field-notes/multithreading",
    task: "Coach a seller",
    format: "Interactive exercise",
    icon: Users,
    when: "Use this to coach a seller whose deal depends on one contact.",
  },
];

const textLink = "inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";

export default function FieldNotesPage() {
  return (
    <PageMain>
      <header className="grid items-center gap-5 border-b border-border py-8 sm:py-12 md:grid-cols-[minmax(0,1fr)_9rem]">
        <div>
          <h1 className="editorial-title">Field Notes</h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Practical thinking and useful frameworks for building a sales motion, running an enterprise deal and coaching the people doing the work.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
            <a href="#featured" className={textLink}>Explore featured guides</a>
            <Link href="/field-notes/playbooks" className={textLink}>Browse playbooks</Link>
          </div>
        </div>
        <div className="hidden md:block"><OrbitStudyIllustration variant="field-notes" /></div>
      </header>

      <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-24 border-b border-border py-8">
        <h2 id="featured-heading" className="font-display text-3xl tracking-tight">Start with these three</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {guides.map(({ icon: Icon, task, title, href, when, format }) => (
            <article key={href} className="card-lift relative min-w-0 rounded-xl border border-border bg-surface-clay p-5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring">
              <p className="flex items-center gap-2 text-sm font-medium text-accent">
                <Icon size={16} className="shrink-0" aria-hidden="true" focusable="false" />
                {task}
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
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Pick a task to see the steps, starter materials and related projects.</p>
        <nav aria-label="Playbook collections" className="mt-2 flex flex-wrap gap-x-6">
          <Link id="sales-playbooks" data-moved-playbook href="/field-notes/playbooks#sales-playbooks" className={textLink}>Browse sales playbooks</Link>
          <Link id="marketing-playbooks" data-moved-playbook href="/field-notes/playbooks#marketing-playbooks" className={textLink}>Browse marketing playbooks</Link>
        </nav>
        <MovedPlaybookLinks />
      </section>
      <section aria-labelledby="more-reading" className="border-b border-border py-6">
        <h2 id="more-reading" className="font-display text-2xl tracking-tight">More published reading</h2>
        <ul className="mt-2">
          <li>
            <Link className={textLink} href="https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/docs/enterprise-evaluation/case-study.md">From Technical Evaluation to Buying Decision (GitHub)</Link>
            <p className="max-w-2xl text-sm leading-6 text-muted">Inspect an illustrative decision packet with an executive brief, scorecard, and mutual action plan.</p>
          </li>
          <li><Link className={textLink} href="/field-notes/developer-workstations">The Developer Workstation Is the New Soft Target</Link></li>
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
