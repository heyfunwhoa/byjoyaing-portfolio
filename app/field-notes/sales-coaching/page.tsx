import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

const notebook = "/field-notes/discovery-notebook";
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
  description: "Coach a new enterprise seller through a fictional discovery call, a retry and an evidence-based stage decision.",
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
        <a className="mt-3 inline-flex min-h-11 items-center text-accent underline underline-offset-4" href={notebook + "#example"}>
          Read Maya and Eli’s call
        </a>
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
        <h2 id="ramp" className="editorial-section-title">Carry the practice into onboarding</h2>
        <p className="mt-3 max-w-2xl leading-7">Choose one behavior to practice on the next two calls. Record whether the rep needed a prompt, what the buyer said and when you’ll listen together again.</p>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">{checkpoints.map(([day, task]) => (
          <li key={day} className="rounded-xl border border-border p-4"><h3 className="font-semibold">{day}</h3><p className="mt-2 leading-7 text-muted">{task}</p></li>
        ))}</ol>
        <a className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4" href={notebook}>Practice with the discovery notebook</a>
      </section>
    </PageMain>
  );
}
