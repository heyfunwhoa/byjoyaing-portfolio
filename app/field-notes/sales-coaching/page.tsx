import Link from "next/link";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

const notebook = "/field-notes/discovery-notebook";
const guideLink = "inline-flex min-h-11 items-center rounded-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";
const scorecard = [
  ["Implicate the pain", "Who had to stop work?"],
  ["Metrics", "How often does this happen, and how many hours does it cost?"],
  ["Decision process", "Who will use the evaluation results to decide whether to buy?"],
];
const checkpoints = [
  ["Day 30", <>Use the <a className="rounded-sm text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2" href="#hiring-scorecard">hiring scorecard</a> on a fresh call. Does the rep ask about impact unprompted?</>],
  ["Day 60", "On two approved recordings, listen for buyer impact and an agreed next step."],
  ["Day 90", "Can the rep defend the deal stage, name the missing evidence and say who can provide it?"],
] as const;

export const metadata = completePageMetadata({
  title: "Sales Coaching & Onboarding",
  description: "Coach a fictional discovery call, then explore a sample AppSec seller ramp plan with a bootcamp lesson, readiness checks and milestones through the second deal.",
}, "/field-notes/sales-coaching");

export default function SalesCoachingPage() {
  return (
    <PageMain>
      <header className="border-b border-border py-10">
        <FieldNoteBreadcrumb title="Sales coaching and onboarding" />
        <p className="editorial-eyebrow mt-5 text-accent">Fictional discovery exercise</p>
        <h1 className="editorial-title mt-2">Coach the discovery decision</h1>
        <p className="editorial-intro mt-4 text-muted">
          Maya, an audit analyst at Juniper Ferry, keeps evidence in three places. Eli wants to book a demo. What has Maya said that earns another meeting?
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a className={guideLink} href={notebook + "#example"}>Read Maya and Eli’s call</a>
          <a className={guideLink} href="#ramp">See the sample seller ramp plan</a>
          <a className={guideLink} href="#hiring-scorecard">Jump to the hiring scorecard</a>
        </div>
      </header>
      <section className="border-b border-border py-8" aria-labelledby="retry">
        <h2 id="retry" className="editorial-section-title">Replay one moment</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-display text-xl">First attempt</h3>
            <blockquote className="mt-3 text-lg">“Should I set up a demo?”</blockquote>
            <p className="mt-3 leading-7 text-muted">Maya agrees to receive a link.</p>
          </article>
          <article className="rounded-xl border border-border bg-surface-clay p-5">
            <h3 className="font-display text-xl">Coached retry</h3>
            <blockquote className="mt-3 text-lg">“Walk me through the last request. Who had to stop what they were doing?”</blockquote>
            <p className="mt-3 leading-7">Maya says two engineers paused planned work to gather evidence.</p>
          </article>
        </div>
      </section>
      <section className="border-b border-border py-8" aria-labelledby="scorecard">
        <h2 id="scorecard" className="editorial-section-title">Coaching scorecard</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted">For each MEDDPICC question, mark whether the rep asked independently, needed a prompt or missed it.</p>
        <ul className="mt-3 max-w-2xl space-y-2">{scorecard.map(([skill, question]) => (
          <li key={skill} className="leading-7">
            <h3 className="inline font-semibold">{skill}</h3>{" · "}{question}
          </li>
        ))}</ul>
      </section>
      <section className="border-b border-border py-8" aria-labelledby="stage-call">
        <h2 id="stage-call" className="editorial-section-title">Make the stage call</h2>
        <p className="mt-3 max-w-2xl leading-7">Eli will send an agenda. Maya will bring the audit lead. Does that earn an evaluation?</p>
        <details className="mt-3 max-w-2xl">
          <summary className="min-h-11 cursor-pointer content-center rounded-sm py-2 font-semibold text-accent focus-visible:outline-2 focus-visible:outline-offset-4">Compare your decision with the coaching notes</summary>
          <p className="mt-2 leading-7"><strong>Stay in Discovery. Keep the forecast in Pipeline.</strong> The buyer agreed to another conversation. Ask the audit lead what the last request cost and what improvement would justify a purchase. Use that measure in the evaluation and revisit it with customer success if the deal closes.</p>
          <Link className={guideLink + " mt-2"} href="/field-notes/discovery-to-evaluation">When does a discovery call earn an evaluation?</Link>
        </details>
        <section className="mt-5 max-w-2xl border-s-2 border-accent ps-4" aria-labelledby="coaching-note">
          <h3 id="coaching-note" className="font-semibold">Sample coaching note</h3>
          <p className="mt-1 leading-7">“Eli, asking who stopped work got Maya talking. Try it on your next two calls. We’ll listen for the buyer’s answer together.”</p>
        </section>
      </section>
      <section className="py-8" aria-labelledby="ramp">
        <h2 id="ramp" className="editorial-section-title scroll-mt-24">Sample AppSec seller ramp plan</h2>
        <p className="mt-3 max-w-2xl leading-7">
          At Truffle Security, I coached newer sellers while carrying quota. I turned questions from my own deals into discovery and proof-of-concept guides the sales team adopted. At Darktrace, I helped new sellers build domain knowledge in network security and email security.
        </p>
        <ol aria-label="30/60/90-day ramp milestones" className="mt-5 grid gap-4 md:grid-cols-3">{checkpoints.map(([day, task]) => (
          <li key={day} className="rounded-xl border border-border p-4"><h3 className="font-semibold">{day}</h3><p className="mt-2 leading-7 text-muted">{task}</p></li>
        ))}</ol>
        <Link className={guideLink} href="/experience#people-leadership">See my coaching and onboarding experience</Link>
        <h3 id="hiring-scorecard" tabIndex={-1} className="mt-6 scroll-mt-24 font-display text-xl">Hiring scorecard for a discovery call</h3>
        <p className="mt-2 max-w-2xl leading-7">
          Give each candidate five minutes. “I’m an engineering lead. A scan flagged a library before release. What would you ask?”
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          <strong>Share when asked.</strong> Two engineers paused testing last time. AppSec reviews the finding. The service owner decides whether to ship.
        </p>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 ps-5 leading-7">
          <li><strong>Discovery.</strong> Follows up on what happened last time.</li>
          <li><strong>Business impact.</strong> Asks whose work stopped and what it cost.</li>
          <li><strong>Judgment.</strong> Names the missing evidence and the decision owner.</li>
        </ul>
        <p className="mt-3 max-w-2xl leading-7">
          Give everyone the same retry cue. “Ask what this changes for my team.” Score each skill as independent, prompted or unobserved and quote the candidate.
        </p>
        <h3 className="mt-8 font-display text-xl">Would you hold the release?</h3>
        <p className="mt-2 max-w-2xl leading-7">
          At bootcamp, explain the flagged library to the engineering lead.
        </p>
        <blockquote className="mt-3 max-w-2xl border-s-2 border-accent ps-4 leading-7">
          “Can our application call the flawed function? That’s reachability. If the scan can’t tell us, let’s ask the service owner before we decide whether to ship.”
        </blockquote>
        <p className="mt-3 max-w-2xl leading-7">
          Ask AppSec what would change its priority, DevSecOps where to run the check, engineering who verifies the fix, and the CISO what a delay puts at risk.
        </p>
        <details className="mt-3 max-w-2xl">
          <summary className="min-h-11 cursor-pointer content-center rounded-sm py-2 font-medium text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Scanning definitions</summary>
          <ul className="mt-1 list-disc space-y-1 ps-5 leading-7">
            <li><strong>Software composition analysis (SCA)</strong> checks dependencies for known issues.</li>
            <li><strong>Static application security testing (SAST)</strong> examines code.</li>
            <li><strong>Dynamic application security testing (DAST)</strong> tests a running app.</li>
            <li><strong>Container scanning</strong> checks what ships in the image.</li>
          </ul>
          <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
            <a className={guideLink} href="https://docs.gitlab.com/user/application_security/">GitLab’s testing guide</a>
            <a className={guideLink} href="https://www.endorlabs.com/learn/reachability-analysis">Endor Labs on reachability</a>
          </p>
        </details>
        <p className="mt-3 max-w-2xl leading-7">Recruiting sets cohort dates. Product Marketing brings the pitch and Solutions Engineering brings the demo. US and EMEA hires share one LMS lesson, practice in local hours and swap roles at bootcamp. Managers score one example together.</p>
        <h3 className="mt-8 font-display text-xl">Certify a rep</h3>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 ps-5 leading-7">
          <li><strong>Pitch.</strong> Tie the finding to the buyer’s release decision.</li>
          <li><strong>Discovery.</strong> Ask what the last alert cost. Check your understanding with the buyer.</li>
          <li><strong>Demo.</strong> With a solutions engineer, show the evidence and agree on the next test.</li>
        </ul>
        <p className="mt-3 max-w-2xl leading-7">
          Pass all three independently. Coach missed skills, retry and log the result in the LMS.
        </p>
        <h3 className="mt-8 font-display text-xl">Measure ramp</h3>
        <p className="mt-2 max-w-2xl leading-7">
          Track days to first meeting held, first qualified opportunity, first win and second win in Salesforce. Compare cohorts at equal tenure by median days and share reaching each milestone, accounting for territory and inherited pipeline.
        </p>
        <p className="mt-2 max-w-2xl leading-7">
          If meetings stall before qualification, review an approved Gong call with the manager. Adjust the exercise and check the next cohort’s conversion.
        </p>
        <a className={guideLink + " mt-4"} href={notebook}>Practice with the discovery notebook</a>
      </section>
    </PageMain>
  );
}
