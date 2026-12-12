import Link from "next/link";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

const notebook = "/field-notes/discovery-notebook";
const guideLink = "inline-flex min-h-11 items-center rounded-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";
const evidence = [
  ["Problem", "Maya keeps audit evidence in three places. Ask her to walk through the last request."],
  ["Impact", "Two engineers paused planned work to gather evidence. Frequency, hours and any effect on the audit deadline are still unknown."],
  ["Buying decision", "Who would use the test results to decide whether to buy? Eli still needs to learn that. The team hasn’t agreed on criteria, resources or timing."],
  ["Mutual next step", "Eli sends an agenda on March 3. Maya brings the audit lead on March 4. Together they will map the last request."],
];
// Scorecard and coaching note adapted from #386 to Maya and Eli's call. Only details already on this page.
const scorecard = [
  ["Implicate the pain", "Learns where the audit evidence lives, then asks about a demo.", "Asks who had to stop what they were doing during the last request."],
  ["Metrics", "No baseline yet.", "Plays Maya's answer back and notes what is still unknown: how often it happens and how many hours it takes."],
  ["Mutual next step", "Offers to send a demo link.", "Eli sends the agenda. Maya brings the audit lead to walk through the last request."],
];
const checkpoints = [
  ["Day 30", <>Revisit the <a className="rounded-sm text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2" href="#hiring-scorecard">hiring scorecard</a> on a fresh call. Does the rep ask about impact unprompted? What did the buyer actually say?</>],
  ["Day 60", "Review two approved call recordings. Find the impact question, the buyer’s answer and the agreed next step."],
  ["Day 90", "Have the rep defend a stage decision on their own. What evidence is missing? Who can provide it?"],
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
        <p className="editorial-eyebrow mt-5 text-accent">Sales coaching and onboarding · Fictional exercise</p>
        <h1 className="editorial-title mt-2">Coach the discovery decision</h1>
        <p className="editorial-intro mt-4 text-muted">
          Maya, an audit analyst at Juniper Ferry, tells Eli that audit evidence lives in three places.
          He wants to book a demo. In a 1:1, I’d ask him one question first. What did Maya tell you that earns the next meeting?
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
            <p className="mt-3 leading-7 text-muted">Maya agrees to receive a link. Eli has learned where the files live. He still needs to understand what the team had to do because of it.</p>
          </article>
          <article className="rounded-xl border border-border bg-surface-clay p-5">
            <h3 className="font-display text-xl">Coached retry</h3>
            <blockquote className="mt-3 text-lg">“Walk me through the last request. Who had to stop what they were doing?”</blockquote>
            <p className="mt-3 leading-7">Maya describes pulling two engineers off planned work. Ask Eli to play that answer back and invite a correction before proposing another meeting.</p>
          </article>
        </div>
      </section>
      <section className="border-b border-border py-8" aria-labelledby="scorecard">
        <h2 id="scorecard" className="editorial-section-title">Coaching scorecard</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted">On a first MEDDPICC discovery call, I listen for how the seller handles each of these. Did they do it on their own, need a prompt, or miss it this time?</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">{scorecard.map(([skill, first, retry]) => (
          <li key={skill} className="rounded-xl border border-border p-4 leading-7">
            <h3 className="font-semibold">{skill}</h3>
            <p className="mt-2"><strong>First attempt:</strong> {first}</p>
            <p className="mt-2"><strong>Coached retry:</strong> {retry}</p>
          </li>
        ))}</ul>
      </section>
      <section className="border-b border-border py-8" aria-labelledby="stage-call">
        <h2 id="stage-call" className="editorial-section-title">Make the stage call</h2>
        <p className="mt-3 max-w-2xl leading-7">Eli will send an agenda. Maya will bring the audit lead. Ask the rep whether that agreement supports an evaluation, another discovery call or a pause.</p>
        <details className="mt-5 rounded-xl border border-border bg-card p-5">
          <summary className="cursor-pointer font-semibold text-accent">Compare your decision with the coaching notes</summary>
          <p className="mt-4 max-w-2xl leading-7"><strong>Stay in Discovery. Keep the forecast in Pipeline.</strong> There is a consequence worth investigating and a buyer willing to bring in its owner. Before advancing to evaluation, ask the audit lead to establish a baseline and agree on what a successful test would need to prove.</p>
          <dl className="mt-4 divide-y divide-border">{evidence.map(([name, example]) => (
            <div key={name} className="py-3 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="font-semibold">{name}</dt><dd className="leading-7 text-muted">{example}</dd>
            </div>
          ))}</dl>
          <h3 className="mt-5 font-display text-xl">What I’d carry into the next call</h3>
          <p className="mt-2 max-w-2xl leading-7">
            I’d practice with Eli, then let him ask it his way. “Maya, you said two engineers put work on hold. Did I get that right?” I’d ask the audit lead to walk us through the last request. How often does that happen? Is it worth changing now?
          </p>
          <p className="mt-2 max-w-2xl leading-7">
            If they decide to run an evaluation, what would a better audit request look like to them? That’s what we’d test. If they buy, I’d bring their answer to customer success so we can ask later, “Did it get better?”
          </p>
          <Link className={guideLink + " mt-3"} href="/field-notes/discovery-to-evaluation">When does a discovery call earn an evaluation?</Link>
        </details>
      </section>
      <section className="border-b border-border py-8" aria-labelledby="coaching-note">
        <div className="rounded-xl border border-border bg-surface-sage p-5">
          <h2 id="coaching-note" className="font-display text-xl">Sample coaching note</h2>
          <p className="mt-3 max-w-2xl leading-7">“You learned where Maya keeps the evidence. Next time, ask who had to stop work before offering a demo. Let’s practice it once now. Then we’ll listen to your next two authorized calls together for an impact question and a next step the buyer agreed to. If either is missing, we’ll replay that part.”</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">This note shows the target behavior. It records no buyer answers or seller performance.</p>
        </div>
      </section>
      <section className="py-8" aria-labelledby="ramp">
        <h2 id="ramp" className="editorial-section-title scroll-mt-24">Sample AppSec seller ramp plan</h2>
        <p className="mt-3 max-w-2xl leading-7">
          At Truffle Security, I coached newer sellers while carrying quota. I turned questions from my own deals into discovery and proof-of-concept guides the sales team adopted. At Darktrace, I helped new sellers build domain knowledge in network security and email security.
        </p>
        <ol aria-label="30/60/90-day ramp milestones" className="mt-5 grid gap-4 md:grid-cols-3">{checkpoints.map(([day, task]) => (
          <li key={day} className="rounded-xl border border-border p-4"><h3 className="font-semibold">{day}</h3><p className="mt-2 leading-7 text-muted">{task}</p></li>
        ))}</ol>
        <Link className={guideLink} href="/work#people-leadership">See my coaching and onboarding experience</Link>
        <h3 id="hiring-scorecard" tabIndex={-1} className="mt-6 scroll-mt-24 font-display text-xl">Hiring scorecard for a discovery call</h3>
        <p className="mt-2 max-w-2xl leading-7">
          Give every candidate five minutes with the same buyer. “I’m an engineering lead. A scan flagged a library the morning of release. What would you ask me?”
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          <strong>Buyer answers to share when asked.</strong> Two engineers paused testing last time. AppSec reviews the finding. The service owner decides whether to ship.
        </p>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 ps-5 leading-7">
          <li><strong>Discovery.</strong> Asks what happened last time and follows up on the answer.</li>
          <li><strong>Business impact.</strong> Finds out whose work stopped and what the delay cost.</li>
          <li><strong>Judgment.</strong> Identifies missing evidence and who can make the release decision.</li>
        </ul>
        <p className="mt-3 max-w-2xl leading-7">
          Quote the candidate on each skill. Score both attempts as independent, prompted or unobserved. Give everyone the same retry cue. “Ask what this changes for my team.”
        </p>
        <h3 className="mt-6 font-display text-xl">From day one to a live call</h3>
        <p className="mt-2 max-w-2xl leading-7">
          Recruiting confirms start dates and time zones. Product Marketing supplies the pitch and competitive alternatives. Solutions Engineering picks a finding to demo. Each sales manager picks a call to shadow and coaches the rep afterward.
        </p>
        <p className="mt-2 max-w-2xl leading-7">
          US and EMEA hires take one shared LMS lesson and practice live during local hours. At in-person bootcamp, reps rotate as buyer, seller and observer. Managers score one example together before leading their groups.
        </p>
        <h3 className="mt-8 font-display text-xl">Would you hold the release?</h3>
        <p className="mt-2 max-w-2xl leading-7">
          At bootcamp, revisit the flagged library. An AI coding assistant suggested it. How would you explain reachability to the engineering lead?
        </p>
        <blockquote className="mt-3 max-w-2xl border-s-2 border-accent ps-4 leading-7">
          “The library has a known flaw. Can our application call the affected function? If the scan can’t tell us, let’s ask the service owner before we decide whether to ship.”
        </blockquote>
        <p className="mt-3 max-w-2xl leading-7">
          Ask AppSec what would change its priority, DevSecOps where to run the check, engineering who can verify a fix, and the CISO which commitment a delay puts at risk.
        </p>
        <details className="mt-3 max-w-2xl">
          <summary className="min-h-11 cursor-pointer content-center rounded-sm py-2 font-medium text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Scanning definitions</summary>
          <ul className="mt-1 list-disc space-y-1 ps-5 leading-7">
            <li><strong>Software composition analysis (SCA)</strong> checks dependencies for known issues.</li>
            <li><strong>Static application security testing (SAST)</strong> examines code.</li>
            <li><strong>Dynamic application security testing (DAST)</strong> tests a running app.</li>
            <li><strong>Container scanning</strong> checks what ships in the image.</li>
          </ul>
        </details>
        <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
          <a className={guideLink} href="https://docs.gitlab.com/user/application_security/">GitLab’s application security testing guide</a>
          <a className={guideLink} href="https://www.endorlabs.com/learn/reachability-analysis">Endor Labs on reachability</a>
        </p>
        <h3 className="mt-8 font-display text-xl">How I’d certify a rep</h3>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 ps-5 leading-7">
          <li><strong>Pitch.</strong> Explain the finding in the buyer’s words. Tie it to the release decision.</li>
          <li><strong>Discovery.</strong> Ask what the last alert cost the team. Play the answer back for correction.</li>
          <li><strong>Demo.</strong> With a solutions engineer, show the evidence, name the unknown and agree on the buyer’s next test.</li>
        </ul>
        <p className="mt-3 max-w-2xl leading-7">
          Pass when the rep demonstrates all three independently. Coach any missed skill, retry with a fresh example and log the result in the LMS.
        </p>
        <h3 className="mt-8 font-display text-xl">How I’d tell whether ramp improved</h3>
        <p className="mt-2 max-w-2xl leading-7">
          In Salesforce, track days from hire to first buyer meeting held, first qualified opportunity, first win and second win. At equal tenure, compare median days and the share of reps reaching each milestone. Account for territory and inherited pipeline.
        </p>
        <p className="mt-2 max-w-2xl leading-7">
          If meetings stall before qualification, review an authorized Gong call with the manager. Did the buyer name a problem worth solving? Adjust the exercise, then check the next cohort’s conversion.
        </p>
        <a className={guideLink + " mt-4"} href={notebook}>Practice with the discovery notebook</a>
      </section>
    </PageMain>
  );
}
