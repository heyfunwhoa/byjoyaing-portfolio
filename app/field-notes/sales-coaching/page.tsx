import Link from "next/link";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

const notebook = "/field-notes/discovery-notebook";
const guideLink = "inline-flex min-h-11 items-center rounded-sm font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";
const evidence = [
  ["Problem", "Maya keeps audit evidence in three places. Ask her to walk through the last request."],
  ["Impact", "Two engineers paused planned work to gather evidence. Frequency, hours and any effect on the audit deadline are still unknown."],
  ["Decision", "Maya agreed to involve the audit lead. The team has yet to agree on evaluation criteria, resources, or a purchase timeline."],
  ["Mutual next step", "Eli sends an agenda on March 3. Maya brings the audit lead on March 4. Together they will map the last request."],
];
// Scorecard and coaching note adapted from #386 to Maya and Eli's call. Only details already on this page.
const scorecard = [
  ["Implicate the pain", "Learns where the audit evidence lives, then asks about a demo.", "Asks who had to stop what they were doing during the last request."],
  ["Metrics", "No baseline yet.", "Plays Maya's answer back and notes what is still unknown: how often it happens and how many hours it takes."],
  ["Decision process", "The next step is a demo link.", "Agrees a mutual next step: Eli sends an agenda and Maya brings the audit lead."],
];
const checkpoints = [
  ["Day 30", "Role-play the call. Ask the rep to distinguish a buyer statement from a working hypothesis."],
  ["Day 60", "Listen to two authorized call samples. Find the impact question, the buyer’s answer and the agreed next step in each."],
  ["Day 90", "Ask the rep to defend a stage decision independently, identify the gap and explain who can resolve it."],
];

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
        <p className="mt-3 max-w-2xl leading-7 text-muted">Three MEDDPICC behaviors that matter on a first discovery call. Rate each once: not observed, prompted, or demonstrated independently.</p>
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
          At Truffle Security, I coached newer sellers while carrying my own quota. I turned questions from live deals into discovery and proof-of-concept guides that our sales team adopted. At Darktrace, I built training to help new sellers get up to speed on network security and email security. Here’s how I’d put that experience to work with a new application security sales cohort.
        </p>
        <Link className={guideLink} href="/work#people-leadership">See my coaching and onboarding experience</Link>
        <h3 id="hiring-scorecard" className="mt-6 scroll-mt-24 font-display text-xl">Hiring scorecard for a discovery call</h3>
        <p className="mt-2 max-w-2xl leading-7">
          I’d give every candidate the same brief. “I’m an engineering lead. A scan flagged a library the morning of a release. You have five minutes with me. What would you ask?” I’d use the same buyer answers and score three things I expect a seller to bring on day one.
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          <strong>Interviewer’s notes.</strong> Share these details when asked. Last time, two engineers paused release testing to investigate. AppSec can review the finding. The service owner decides whether to ship.
        </p>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 ps-5 leading-7">
          <li><strong>Discovery.</strong> Asks what happened the last time a finding interrupted a release, then follows up on my answer.</li>
          <li><strong>Business impact.</strong> Finds out whose work changed and checks what a delay would mean to that person.</li>
          <li><strong>Judgment.</strong> Names what’s still unknown and agrees with me on who can help make the release decision.</li>
        </ul>
        <p className="mt-3 max-w-2xl leading-7">
          For each skill, I’d record the candidate’s words and mark it demonstrated independently, demonstrated after a prompt, or not observed. Everyone gets the same retry cue. “Ask me what this decision changes for my team.” I’d keep both attempts. Product-specific demos come after training.
        </p>
        <p className="mt-2 max-w-2xl leading-7">
          If a new hire uncovered the technical issue but needed that prompt to ask about impact, we’d make it their first coaching goal. At day 30 we’d listen to a fresh call together. Did they ask on their own, and what did the buyer actually say?
        </p>
        <h3 className="mt-6 font-display text-xl">From day one to a live call</h3>
        <p className="mt-2 max-w-2xl leading-7">
          Before day one, I’d ask Recruiting for start dates and time zones, Product Marketing for the current pitch and competitive alternatives, and Solutions Engineering for a finding we can safely demo. Each sales manager would pick a call to shadow and own the follow-up coaching.
        </p>
        <p className="mt-2 max-w-2xl leading-7">
          I’d give US and EMEA hires the same short lesson in the learning management system (LMS), then run live practice in each region’s working hours. At an in-person bootcamp, reps would rotate through buyer, seller and observer roles. As cohorts grow, managers would score one sample together before running their own groups.
        </p>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">{checkpoints.map(([day, task]) => (
          <li key={day} className="rounded-xl border border-border p-4"><h4 className="font-semibold">{day}</h4><p className="mt-2 leading-7 text-muted">{task}</p></li>
        ))}</ol>
        <h3 className="mt-8 font-display text-xl">Would you hold the release?</h3>
        <p className="mt-2 max-w-2xl leading-7">
          A coding assistant suggests a library. The team adds it, and a scan flags the version just before release. Ask the rep to explain the finding to an engineering lead who has five minutes to decide what to do.
        </p>
        <blockquote className="mt-3 max-w-2xl border-s-2 border-accent ps-4 leading-7">
          “The library contains a function with a known flaw. Can our application call that function? That’s what reachability tells us. If the scan can’t trace the path, I’d ask the service owner what we’re missing before making a release decision.”
        </blockquote>
        <p className="mt-3 max-w-2xl leading-7">
          Have the rep choose the check that answers the buyer’s question. Software composition analysis (SCA) identifies dependencies and known issues. Static application security testing (SAST) examines code. Dynamic application security testing (DAST) checks a running application. Container scanning inspects what ships in the image. Together these cover different parts of the software supply chain.
        </p>
        <p className="mt-3 max-w-2xl leading-7">
          Give each buyer a turn. Ask AppSec what evidence would change its priority, DevSecOps where the check fits in the build, the engineering lead who can verify a fix, and the CISO which business commitment a delay would affect.
        </p>
        <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
          <a className={guideLink} href="https://docs.gitlab.com/user/application_security/">GitLab’s application security testing guide</a>
          <a className={guideLink} href="https://www.endorlabs.com/learn/reachability-analysis">Endor Labs on reachability</a>
        </p>
        <h3 className="mt-8 font-display text-xl">How I’d certify a rep</h3>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 ps-5 leading-7">
          <li><strong>Pitch.</strong> Explain the finding in the buyer’s words and connect it to a decision about the release.</li>
          <li><strong>Discovery.</strong> Ask what the current scanner showed on the last alert, what someone still had to investigate and what that cost the team. Play the answer back for correction.</li>
          <li><strong>Demo.</strong> With a solutions engineer, show the evidence behind one finding, explain what’s still unknown and agree on what the buyer would test next.</li>
        </ul>
        <p className="mt-3 max-w-2xl leading-7">
          The manager marks each skill as independent, prompted or still to practice. A rep passes by demonstrating all three independently. For a missed skill, I’d coach one moment, have the rep retry with a fresh example, and record the result in the LMS.
        </p>
        <h3 className="mt-8 font-display text-xl">How I’d tell whether ramp improved</h3>
        <p className="mt-2 max-w-2xl leading-7">
          From each rep’s start date, I’d track days to the first buyer meeting held, first qualified opportunity, first closed-won deal and second closed-won deal in Salesforce. At the same point in each cohort’s tenure, I’d compare the median days and how many reps had reached each milestone, accounting for territory and inherited pipeline.
        </p>
        <p className="mt-2 max-w-2xl leading-7">
          If reps are getting meetings but few become qualified opportunities, I’d review an authorized Gong call with each manager. Did the rep uncover a problem the buyer wanted to solve? I’d change that exercise, then check whether the next cohort moved through the same step sooner.
        </p>
        <a className={guideLink + " mt-4"} href={notebook}>Practice with the discovery notebook</a>
      </section>
    </PageMain>
  );
}
