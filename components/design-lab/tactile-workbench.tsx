"use client";

import { useState } from "react";
import { matchingTactileTitles, tactileCatalog, tactileCategories, type TactileCategory } from "./tactile-catalog";
import { TactileExtras } from "./tactile-extras";
import { TactileAdvanced } from "./tactile-advanced";

const lenses = ["Learn", "Do", "Explore", "Enjoy"] as const;
const milestones = ["Discover", "Research", "Try", "Reflect"] as const;
const scenes = ["Workshop", "Atlas", "Music", "Creative projects"] as const;
const panel = "min-w-0 rounded-xl border border-border bg-card p-5";
const control = "min-h-11 w-full cursor-pointer accent-[var(--accent)]";
export function TactileWorkbench() {
  const [previewWidth, setPreviewWidth] = useState("Full");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<TactileCategory>("All");
  const visible = matchingTactileTitles(query, category);
  const [compare, setCompare] = useState(50);
  const [lens, setLens] = useState(0);
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(75);
  const [step, setStep] = useState(0);
  const [scene, setScene] = useState(0);
  const [connection, setConnection] = useState(0);
  return (
    <section aria-labelledby="tactile-title">
      <h2 id="tactile-title" className="font-display text-2xl">Tactile &amp; exploratory interactions</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Local prototypes using synthetic examples. Native controls support touch and keyboard; no production adoption is implied.</p>
      <div className="mt-5 rounded-xl border border-border bg-card p-4">
        <label htmlFor="tactile-search" className="block text-sm font-medium">Find an interaction</label>
        <input id="tactile-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try evidence, gallery, slider..." className="mt-2 min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"/>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Interaction category">{tactileCategories.map(kind=><button key={kind} type="button" aria-pressed={category===kind} onClick={()=>setCategory(kind)} className="min-h-11 rounded-md border border-input px-3 text-sm aria-pressed:bg-surface-dusk">{kind}</button>)}</div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><p role="status" className="text-sm text-muted">{visible.size} of {tactileCatalog.length} demonstrations</p><button type="button" onClick={()=>{setQuery("");setCategory("All");}} className="min-h-11 rounded-md border border-input px-3 text-sm">Clear filters</button></div>
        {visible.size===0&&<p className="text-sm">No matches. Try a different term or clear the filters.</p>}
        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Preview width"><span className="text-sm font-medium">Canvas width</span>{["Full","Tablet","Phone"].map(width=><button key={width} type="button" aria-pressed={previewWidth===width} onClick={()=>setPreviewWidth(width)} className="min-h-11 rounded-md border border-input px-3 text-sm aria-pressed:bg-surface-dusk">{width}</button>)}</div>
        <p className="mt-2 text-xs text-muted">Canvas width limits the preview container; it does not emulate a browser viewport or touch device.</p>
        <p className="mt-2 text-xs text-muted">Prototype catalog. Destination tags indicate possible applications, not verified deployments.</p>
      </div>
      <div data-tactile-canvas className="mx-auto min-w-0 w-full" style={{maxWidth:previewWidth==="Phone"?390:previewWidth==="Tablet"?768:undefined}}>
      <div className="mt-5 grid gap-4" style={{gridTemplateColumns:previewWidth==="Phone"?"minmax(0,1fr)":undefined}}>
        <article className={panel} hidden={!visible.has("Before and after")}>
          <h3 className="font-semibold">Before and after</h3>
          <div className="relative mt-4 aspect-video overflow-hidden rounded-lg border border-border bg-surface-dusk p-4">
            <p className="font-semibold">After: grouped content</p>
            <div className="mt-3 grid grid-cols-3 gap-2">{["Learn","Build","Reflect"].map(x=><div key={x} className="rounded border border-border bg-card p-2 text-xs">{x}</div>)}</div>
            <div className="absolute inset-0 bg-card p-4" style={{clipPath: `inset(0 ${100-compare}% 0 0)`}}>
              <p className="font-semibold">Before: flat list</p>
              <ul className="mt-3 space-y-1 text-xs"><li>Learn</li><li>Build</li><li>Reflect</li></ul>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" style={{left:`${compare}%`}}/>
          </div>
          <label className="mt-3 block text-sm">Before visible: {compare}%<input className={control} type="range" min="0" max="100" value={compare} onChange={e=>setCompare(Number(e.target.value))}/></label>
          <p className="text-xs text-muted">Synthetic comparison; left is a flat list, right is grouped content.</p>
        </article>
        <article className={panel} hidden={!visible.has("Sliding selection")}>
          <h3 className="font-semibold">Sliding selection</h3>
          <div className="relative mt-4 grid grid-cols-4 rounded-lg border border-border bg-background p-1" role="group" aria-label="Exploration lens">
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 left-1 rounded-md bg-surface-dusk motion-safe:transition-transform motion-safe:duration-300" style={{width:"calc((100% - 8px) / 4)",transform:`translateX(${lens*100}%)`}}/>
            {lenses.map((x,i)=><button key={x} type="button" aria-pressed={lens===i} onClick={()=>setLens(i)} className="relative min-h-11 rounded-md text-sm font-medium">{x}</button>)}
          </div>
          <p className="mt-4 text-sm" aria-live="polite">{["Explore unfamiliar ideas.","Practice a hands-on skill.","Discover new perspectives.","Enjoy the experience."][lens]}</p>
        </article>
        <article className={panel} hidden={!visible.has("Scenario economics")}>
          <h3 className="font-semibold">Scenario economics</h3>
          <label className="mt-3 block text-sm">Weekly hours saved: {hours}<input type="range" min="0" max="40" className={control} value={hours} onChange={e=>setHours(Number(e.target.value))}/></label>
          <label className="block text-sm">Hourly labor cost: ${rate}<input type="range" min="25" max="200" step="5" className={control} value={rate} onChange={e=>setRate(Number(e.target.value))}/></label>
          <output className="block text-xl font-semibold tabular-nums">${(hours*rate*52).toLocaleString("en-US")} / year</output>
          <p className="mt-2 text-xs text-muted">Illustrative gross labor value before software, implementation and maintenance costs.</p>
        </article>
        <article className={panel} hidden={!visible.has("Timeline scrubber")}>
          <h3 className="font-semibold">Timeline scrubber</h3>
          <label className="mt-3 block text-sm">Stage: {milestones[step]}<input type="range" min="0" max="3" step="1" className={control} value={step} aria-valuetext={milestones[step]} onChange={e=>setStep(Number(e.target.value))}/></label>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">{milestones.map((x,i)=><li key={x} className={i===step?"font-semibold text-accent":"text-sm text-muted"}>{x}</li>)}</ol>
          <p className="mt-4 text-sm">{["Identify a question.","Compare reliable sources.","Practice safely.","Capture what changed."][step]}</p>
        </article>
        <article className={panel} hidden={!visible.has("Gallery and stack navigation")}>
          <h3 className="font-semibold">Gallery and stack navigation</h3>
          <div className="mt-4 rounded-xl border border-border bg-surface-dusk p-6 text-center font-medium">{scenes[scene]}</div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button type="button" className="min-h-11 rounded-md border border-input px-3" onClick={()=>setScene(i=>(i+3)%4)}>Previous</button>
            <span aria-live="polite" className="text-sm">{scene+1} of 4</span>
            <button type="button" className="min-h-11 rounded-md border border-input px-3" onClick={()=>setScene(i=>(i+1)%4)}>Next</button>
          </div>
          <p className="mt-2 text-xs text-muted">Text fixture; use existing Embla for physical gallery dragging with approved photos.</p>
        </article>
        <article className={panel} hidden={!visible.has("Systems connections")}>
          <h3 className="font-semibold">Systems connections</h3>
          <svg viewBox="0 0 300 100" className="mt-4 w-full" aria-hidden="true">
            {[0,1,2].map(i=><g key={i}><path d={`M150 20 L${50+i*100} 78`} stroke="currentColor" strokeWidth={connection===i?3:1} opacity={connection===i?1:.3}/><circle cx={50+i*100} cy="78" r="8" fill={connection===i?"var(--accent)":"var(--muted)"}/></g>)}
            <circle cx="150" cy="20" r="10" fill="var(--accent)"/>
          </svg>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Connection">{["People","Strategy","Systems"].map((x,i)=><button key={x} type="button" aria-pressed={connection===i} onClick={()=>setConnection(i)} className="min-h-11 rounded-md border border-input px-3 text-sm aria-pressed:bg-surface-dusk">{x}</button>)}</div>
          <p className="mt-3 text-sm">{["Relationships and shared understanding.","Decisions and evidence.","Repeatable processes and tools."][connection]}</p>
        </article>
      </div>
      <TactileExtras visible={visible} />
      <TactileAdvanced visible={visible} />
      </div>
    </section>
  );
}
