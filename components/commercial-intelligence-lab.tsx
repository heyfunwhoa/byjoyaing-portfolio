"use client";

import { useState } from "react";

const scenarios = [
  { name: "Financial services", signal: "A fictional engineering update describes expansion of cloud-native payment infrastructure.", source: "Illustrative engineering update (not a real publication)", hypothesis: "Credential ownership across payment environments may become more complex.", buyers: "CISO, cloud security, platform engineering", question: "How do you maintain visibility and ownership of credentials across payment environments?", value: "Reduced investigation effort and clearer ownership, if validated." },
  { name: "Healthcare", signal: "A fictional organization announces application consolidation following acquisitions.", source: "Illustrative acquisition announcement (not a real publication)", hypothesis: "Security controls and asset visibility may vary across acquired organizations.", buyers: "CIO, CISO, security operations", question: "How are security controls standardized across newly acquired environments?", value: "More consistent controls and less duplicated work, if validated." },
  { name: "AI-native SaaS", signal: "A fictional product update describes increased use of agents and developer automation.", source: "Illustrative product update (not a real publication)", hypothesis: "Third-party integrations and non-human identities may create additional governance needs.", buyers: "CTO, VP Engineering, head of security", question: "How do you govern credentials and permissions used by automated agents?", value: "Fewer manual reviews and clearer permission boundaries, if validated." },
] as const;

const stages = [
  { title: "Market intelligence", input: "Industry, regulation, competitive context", output: "Relevant market themes", gate: "Check scope and source freshness; do not infer account-level needs." },
  { title: "Account signals", input: "Public announcements, hiring, technical changes", output: "A dated account observation", gate: "Resolve company identity and preserve the original source." },
  { title: "Evidence review", input: "Source, claim and capture date", output: "Facts, hypotheses and unknowns", gate: "Review conflicting evidence; reject unsupported claims." },
  { title: "Commercial strategy", input: "Validated context and buyer roles", output: "Discovery questions and a value hypothesis", gate: "A human approves targeting and messaging; no automatic outreach." },
  { title: "Execution and feedback", input: "Discovery and buyer feedback", output: "Revised qualification and next action", gate: "Record corrections; do not mark budget, authority or urgency as known without evidence." },
] as const;

export function CommercialIntelligenceLab() {
  const [selected, setSelected] = useState(0);
  const scenario = scenarios[selected];
  return (
    <section id="commercial-workflow" aria-labelledby="commercial-workflow-title" className="scroll-mt-24 border-b border-border py-10">
      <p className="text-sm font-medium text-muted">Operating model · proposed workflow</p>
      <h2 id="commercial-workflow-title" className="mt-2 font-display text-3xl tracking-tight">From research to a decision</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">Expand each stage to see its inputs, outputs and review gates. A signal is a reason to investigate, not proof of purchase intent.</p>
      <ol className="mt-6 space-y-3">
        {stages.map((stage, index) => (
          <li key={stage.title}>
            <details className="rounded-xl border border-border bg-card p-4">
              <summary className="cursor-pointer font-medium"><span className="mr-3 tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>{stage.title}</summary>
              <dl className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-3">
                <div><dt className="font-semibold">Input</dt><dd>{stage.input}</dd></div>
                <div><dt className="font-semibold">Output</dt><dd>{stage.output}</dd></div>
                <div><dt className="font-semibold">Review gate</dt><dd>{stage.gate}</dd></div>
              </dl>
            </details>
          </li>
        ))}
      </ol>
      <div className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-6">
        <p className="text-sm font-medium text-muted">Practice lab · fictional scenarios</p>
        <h3 className="mt-2 font-display text-2xl">Choose an industry</h3>
        <fieldset className="mt-4">
          <legend className="sr-only">Industry scenario</legend>
          <div className="flex flex-wrap gap-2">
            {scenarios.map((item, index) => (
              <label key={item.name} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
                <input type="radio" name="commercial-scenario" checked={selected === index} onChange={() => setSelected(index)} />
                {item.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-background p-4"><p className="text-sm font-semibold">Scenario observation</p><p className="mt-2 leading-7">{scenario.signal}</p></div>
            <div className="rounded-lg border border-border bg-background p-4"><p className="text-sm font-semibold">Hypothesis to validate</p><p className="mt-2 leading-7">{scenario.hypothesis}</p></div>
          </div>
          <details className="rounded-lg border border-border p-4"><summary className="cursor-pointer text-sm font-medium">Source provenance</summary><p className="mt-2 text-sm leading-6">{scenario.source}. No external source, capture date or verified company claim exists for this exercise.</p></details>
          <dl className="space-y-3 leading-7">
            <div><dt className="font-semibold">Potential stakeholders</dt><dd>{scenario.buyers}</dd></div>
            <div><dt className="font-semibold">Discovery question</dt><dd>{scenario.question}</dd></div>
            <div><dt className="font-semibold">Potential business value</dt><dd>{scenario.value}</dd></div>
          </dl>
          <p className="rounded-lg border border-border p-3 text-sm text-muted">Unknown: buying intent, budget, authority, urgency and actual business impact. This is a static learning exercise; no data is sent or saved.</p>
        </div>
      </div>
    </section>
  );
}
