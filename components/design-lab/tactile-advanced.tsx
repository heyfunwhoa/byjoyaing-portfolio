"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Slider, Dialog } from "radix-ui";

const btn = "min-h-11 rounded-lg border border-input px-3 py-2 text-sm font-medium hover:bg-surface-dusk disabled:opacity-50";
const range = "min-h-11 w-full accent-[var(--accent)]";
const stages = ["Research", "Prototype", "Evaluate", "Publish"];
const topics = ["Discover", "Learn", "Build", "Reflect"];
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function Demo({ title, children, usage, source }: { title: string; children: ReactNode; usage: string; source: string }) {
  const [view, setView] = useState("Preview");
  return <article className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5">
    <h4 className="font-semibold">{title}</h4>
    <div role="group" aria-label={title+" inspector"} className="mt-3 flex flex-wrap gap-1">
      {["Preview","Usage","Evaluation","Source"].map(x=><button type="button" key={x} aria-pressed={view===x} onClick={()=>setView(x)} className="min-h-11 rounded-md px-2 text-xs font-medium aria-pressed:bg-surface-dusk">{x}</button>)}
    </div>
    <div className="mt-3" hidden={view!=="Preview"}>{children}</div>
    {view==="Usage" && <p className="mt-3 text-sm leading-6">{usage}</p>}
    {view==="Evaluation" && <p className="mt-3 text-sm leading-6">Candidate prototype. Check keyboard operation, touch, 320px layout, focus, contrast, reduced motion and reset. Record observed outcomes before adoption.</p>}
    {view==="Source" && <p className="mt-3 text-sm leading-6">{source}. Local adaptation or native implementation; no upstream code copied in this slice. Verify exact rights before importing external source.</p>}
  </article>;
}

function MultiThumb() {
  const [values,setValues]=useState([20,80]);
  return <><p className="text-sm">Selected: {values.join("–")}</p><Slider.Root className="relative mt-3 flex h-11 w-full touch-none select-none items-center" value={values} onValueChange={setValues} minStepsBetweenThumbs={1} min={0} max={100} step={1}>
    <Slider.Track className="relative h-2 grow rounded-full bg-secondary"><Slider.Range className="absolute h-full rounded-full bg-accent"/></Slider.Track>
    <Slider.Thumb aria-label="Lower threshold" className="block size-7 rounded-full border-2 border-accent bg-card focus-visible:outline-2"/>
    <Slider.Thumb aria-label="Upper threshold" className="block size-7 rounded-full border-2 border-accent bg-card focus-visible:outline-2"/>
  </Slider.Root><button className={btn} onClick={()=>setValues([20,80])}>Reset thresholds</button></>;
}

function SplitDivider() {
  const [value,setValue]=useState(50);
  const parent=useRef<HTMLDivElement>(null);
  const pointer=useRef<number|null>(null);
  function update(e: PointerEvent<HTMLDivElement>) {const r=parent.current?.getBoundingClientRect();if(r)setValue(Math.round(clamp((e.clientX-r.left)/r.width*100,25,75)));}
  return <><div ref={parent} className="relative flex min-h-32 overflow-hidden rounded-lg border border-border">
    <div className="min-w-0 break-words bg-background p-3 text-xs" style={{width:value+"%"}}>Source evidence</div>
    <div className="min-w-0 flex-1 break-words bg-surface-mist p-3 text-xs">Reviewed interpretation</div>
    <div role="separator" aria-label="Evidence pane width" aria-orientation="vertical" aria-valuemin={25} aria-valuemax={75} aria-valuenow={value} tabIndex={0} className="absolute inset-y-0 w-7 -translate-x-1/2 touch-none cursor-col-resize bg-transparent after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:bg-accent" style={{left:value+"%"}}
      onPointerDown={e=>{pointer.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);update(e);}} onPointerMove={e=>{if(pointer.current===e.pointerId)update(e);}} onPointerUp={()=>{pointer.current=null;}} onPointerCancel={()=>{pointer.current=null;}} onLostPointerCapture={()=>{pointer.current=null;}}
      onKeyDown={e=>{if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();setValue(v=>e.key==="Home"?25:e.key==="End"?75:clamp(v+(e.key==="ArrowLeft"?-5:5),25,75));}}}/>
  </div><label className="mt-3 block text-sm">Evidence pane: {value}%<input type="range" className={range} min={25} max={75} value={value} onChange={e=>setValue(Number(e.target.value))}/></label></>;
}

function SortAndBoard({ board=false }: { board?: boolean }) {
  const [items,setItems]=useState(stages.map((name,i)=>({name,column:i<2?0:1})));
  const [message,setMessage]=useState("");
  const dragging=useRef<string|null>(null);
  function move(name:string,target:string) {if(name===target)return;setItems(old=>{const next=[...old];const from=next.findIndex(x=>x.name===name);const to=next.findIndex(x=>x.name===target);if(from<0||to<0)return old;const [item]=next.splice(from,1);next.splice(to,0,item);return next;});setMessage(name+" reordered");}
  function lane(name:string,column:number){setItems(old=>old.map(x=>x.name===name?{...x,column}:x));setMessage(name+" moved to "+(column?"Review":"Queue"));}
  return <><p className="text-xs text-muted">Desktop drag or use the explicit move controls. No server writes.</p><div className={board?"mt-3 grid grid-cols-2 gap-2":"mt-3 space-y-2"}>
    {(board?[0,1]:[0]).map(column=><div key={column} className="min-w-0 rounded-lg border border-border p-2" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(board&&dragging.current)lane(dragging.current,column);dragging.current=null;}}>
      {board&&<p className="mb-2 text-sm font-semibold">{column?"Review":"Queue"}</p>}
      {items.filter(x=>!board||x.column===column).map(item=><div key={item.name} draggable onDragStart={e=>{dragging.current=item.name;e.dataTransfer.setData("text/plain",item.name);}} onDragEnd={()=>{dragging.current=null;}} onDragOver={e=>e.preventDefault()} onDrop={e=>{if(!board&&dragging.current){e.preventDefault();e.stopPropagation();move(dragging.current,item.name);dragging.current=null;}}} className="mb-2 min-w-0 rounded-md border border-border bg-background p-2 text-sm last:mb-0"><p>{item.name}</p>
        {board?<button className={btn+" mt-1 w-full"} onClick={()=>lane(item.name,1-item.column)}>Move to {item.column?"queue":"review"}</button>:<div className="mt-1 flex gap-1">{[-1,1].map(d=>{const i=items.findIndex(x=>x.name===item.name);return <button key={d} className={btn} aria-label={"Move "+item.name+(d<0?" earlier":" later")} disabled={!items[i+d]} onClick={()=>move(item.name,items[i+d].name)}>{d<0?"↑":"↓"}</button>;})}</div>}
      </div>)}
    </div>)}
  </div><p role="status" className="mt-2 text-xs text-muted">{message}</p></>;
}

function SwipeCards({ circular=false }: { circular?: boolean }) {
  const [index,setIndex]=useState(0);
  const [offset,setOffset]=useState(0);
  const start=useRef<number|null>(null);
  const next=(delta:number)=>setIndex(i=>(i+delta+topics.length)%topics.length);
  return <><div className="relative grid h-40 touch-pan-y place-items-center overflow-hidden rounded-xl border border-border bg-surface-dusk" onPointerDown={e=>{if(e.button!==0)return;start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);}} onPointerMove={e=>{if(start.current!==null)setOffset(clamp(e.clientX-start.current,-90,90));}} onPointerUp={e=>{if(start.current!==null&&Math.abs(e.clientX-start.current)>30)next(e.clientX<start.current?1:-1);start.current=null;setOffset(0);}} onPointerCancel={()=>{start.current=null;setOffset(0);}} onLostPointerCapture={()=>{start.current=null;setOffset(0);}}>
    {circular?<><svg viewBox="0 0 240 120" aria-hidden="true" className="absolute h-full w-full"><ellipse cx="120" cy="60" rx="85" ry="40" fill="none" stroke="var(--accent)"/>{topics.map((x,i)=><circle key={x} cx={120+85*Math.cos(i*Math.PI/2)} cy={60+40*Math.sin(i*Math.PI/2)} r={i===index?8:4} fill="var(--accent)"/>)}</svg><p className="z-10 rounded-md bg-card p-2 text-sm font-semibold">{topics[index]}</p></>:<div className="relative w-3/4 rounded-xl border border-border bg-card p-6 text-center font-semibold shadow-sm" style={{transform:"translateX("+offset+"px)"}}>{topics[index]}</div>}
  </div><div className="mt-3 flex items-center justify-between gap-1"><button className={btn} onClick={()=>next(-1)}>Previous</button><span aria-live="polite" className="text-xs">{index+1} of 4</span><button className={btn} onClick={()=>next(1)}>Next</button></div></>;
}

function Spatial({ pinch=false }: { pinch?: boolean }) {
  const [zoom,setZoom]=useState(1);const [pan,setPan]=useState({x:0,y:0});
  const points=useRef(new Map<number,{x:number;y:number}>());
  const initial=useRef({distance:0,zoom:1});
  function distance(){const [a,b]=Array.from(points.current.values());return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0;}
  function down(e:PointerEvent<HTMLDivElement>){points.current.set(e.pointerId,{x:e.clientX,y:e.clientY});e.currentTarget.setPointerCapture(e.pointerId);if(points.current.size===2)initial.current={distance:distance(),zoom};}
  function move(e:PointerEvent<HTMLDivElement>){const previous=points.current.get(e.pointerId);if(!previous)return;points.current.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pinch&&points.current.size===2&&initial.current.distance>0)setZoom(clamp(initial.current.zoom*distance()/initial.current.distance,1,3));else if(points.current.size===1)setPan(p=>({x:clamp(p.x+e.clientX-previous.x,-100,100),y:clamp(p.y+e.clientY-previous.y,-75,75)}));}
  return <><div className="grid h-40 touch-none cursor-grab place-items-center overflow-hidden rounded-lg border border-border bg-background" onPointerDown={down} onPointerMove={move} onPointerUp={e=>{points.current.delete(e.pointerId);}} onPointerCancel={e=>{points.current.delete(e.pointerId);}} onLostPointerCapture={e=>{points.current.delete(e.pointerId);}}>
    <svg aria-hidden="true" viewBox="0 0 240 100" className="h-full w-full" style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`}}><path d="M30 25 120 75 210 25M30 25H210" stroke="var(--accent)" fill="none"/>{[[30,25],[120,75],[210,25]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" fill="var(--accent)"/>)}</svg>
  </div><label className="mt-3 block text-sm">Zoom: {zoom.toFixed(1)}×<input type="range" className={range} min={1} max={3} step={0.1} value={zoom} onChange={e=>setZoom(Number(e.target.value))}/></label><div className="flex flex-wrap gap-1">{[["Left",-20,0],["Right",20,0],["Up",0,-20],["Down",0,20]].map(([name,x,y])=><button key={name} className={btn} onClick={()=>setPan(p=>({x:clamp(p.x+Number(x),-100,100),y:clamp(p.y+Number(y),-75,75)}))}>{name}</button>)}<button className={btn} onClick={()=>{setZoom(1);setPan({x:0,y:0});}}>Reset canvas</button></div><p className="mt-2 text-xs text-muted">Synthetic triangle of three connected nodes; use controls instead of gestures.</p></>;
}

function Hotspots({ atlas=false }: { atlas?:boolean }) {
  const [active,setActive]=useState(0);
  const labels=atlas?["Region A","Region B","Region C"]:["Suspension","Powertrain","Braking"];
  return <><div className="relative h-40 overflow-hidden rounded-lg border border-border bg-background"><svg viewBox="0 0 240 120" className="absolute h-full w-full" aria-hidden="true">{atlas?<><path d="M12 30 58 12 86 45 70 88 24 70Z M100 20 158 15 175 65 132 90 102 65Z M180 30 226 46 218 90 185 75Z" fill="var(--surface-mist)" stroke="var(--muted)"/></>:<g stroke="currentColor" fill="none"><path d="M20 80V55L55 48 85 22H160L195 50 220 60V80Z"/><circle cx="55" cy="80" r="15"/><circle cx="185" cy="80" r="15"/></g>}</svg>{labels.map((x,i)=><button key={x} aria-label={"Inspect "+x} aria-pressed={active===i} onClick={()=>setActive(i)} className="absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-input bg-card font-semibold aria-pressed:bg-accent aria-pressed:text-accent-foreground" style={{left:[20,50,80][i]+"%"}}>{i+1}</button>)}</div><div className="mt-3 flex flex-wrap gap-1">{labels.map((x,i)=><button key={x} className={btn} aria-pressed={active===i} onClick={()=>setActive(i)}>{x}</button>)}</div><p aria-live="polite" className="mt-2 text-sm">Selected: {labels[active]}. {atlas?"Fictional region, not travel history.":"Simplified illustration, not repair guidance."}</p></>;
}

function Trace() {
  const [step,setStep]=useState(0);
  return <><ol className="space-y-2">{stages.map((x,i)=><li key={x} className={"rounded-lg border p-2 text-sm "+(i===step?"border-accent bg-surface-dusk font-semibold":"border-border")}>{i+1}. {x}{i===step?" · Current":""}</li>)}</ol><div className="mt-3 flex flex-wrap gap-2"><button className={btn} disabled={step===0} onClick={()=>setStep(s=>s-1)}>Back</button><button className={btn} disabled={step===3} onClick={()=>setStep(s=>s+1)}>Advance trace</button><button className={btn} onClick={()=>setStep(0)}>Replay from start</button></div><p className="mt-2 text-xs text-muted">Manual workflow trace, not a live integration.</p></>;
}

function Chapters() {
  const [active,setActive]=useState(0);
  return <><div className="flex flex-wrap gap-1">{topics.map((x,i)=><button key={x} aria-pressed={active===i} className={btn+" aria-pressed:bg-surface-dusk"} onClick={()=>setActive(i)}>{x}</button>)}</div><div className="mt-3 rounded-lg bg-surface-dusk p-4 motion-safe:transition-colors"><p className="font-semibold">{topics[active]}</p><p className="mt-2 text-sm">Chapter {active+1}: {["Identify a question","Gather evidence","Test a small example","Record limitations"][active]}.</p></div><p className="mt-2 text-xs text-muted">Explicit chapter selection, not scroll-linked animation.</p></>;
}

function Search() {
  const [query,setQuery]=useState("");const [selected,setSelected]=useState("");
  const filtered=["Work","Field Notes","Projects","Builder Academy","Beyond Work"].filter(x=>x.toLowerCase().includes(query.toLowerCase()));
  return <><Dialog.Root><Dialog.Trigger className={btn}>Open discovery search</Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-black/60"/><Dialog.Content className="fixed left-1/2 top-1/2 z-[51] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-5 text-foreground"><Dialog.Title className="text-lg font-semibold">Find a section</Dialog.Title><Dialog.Description className="text-xs text-muted">Synthetic local catalog; selecting does not navigate.</Dialog.Description><label className="mt-3 block text-sm">Search sections<input autoComplete="off" value={query} onChange={e=>setQuery(e.target.value)} className="mt-1 block min-h-11 w-full rounded-md border border-input bg-background px-3"/></label><div className="mt-3 grid gap-1">{filtered.map(x=><Dialog.Close key={x} className={btn+" text-left"} onClick={()=>setSelected(x)}>{x}</Dialog.Close>)}{!filtered.length&&<p role="status" className="text-sm">No matching sections.</p>}</div><Dialog.Close className={btn+" mt-3"}>Cancel search</Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root><p role="status" className="mt-2 text-sm">{selected?"Selected: "+selected:"No selection yet"}</p></>;
}

function Decision() {
  const [answer,setAnswer]=useState<string|null>(null);
  return <><p className="text-sm font-medium">Is the source verified?</p><div className="mt-3 flex gap-2">{["Yes","Not yet"].map(x=><button key={x} className={btn} aria-pressed={answer===x} onClick={()=>setAnswer(x)}>{x}</button>)}</div>{answer&&<p role="status" className="mt-3 rounded-lg bg-surface-dusk p-3 text-sm">{answer==="Yes"?"Record the evidence and scope.":"Keep the claim unverified and investigate."}</p>}<button className={btn+" mt-3"} onClick={()=>setAnswer(null)}>Restart decision</button></>;
}

function MotionPreview() {
  const [duration,setDuration]=useState(240);const [ease,setEase]=useState("ease-out");const [offset,setOffset]=useState(false);
  return <><div className="relative h-20 rounded-lg border border-border bg-background"><span className="absolute left-2 top-5 size-9 rounded-full bg-accent motion-safe:transition-transform" style={{transform:offset?"translateX(60px)":"translateX(0)",transitionDuration:duration+"ms",transitionTimingFunction:ease}}/></div><label className="mt-3 block text-sm">Duration: {duration} ms<input className={range} type="range" min={100} max={700} step={20} value={duration} onChange={e=>setDuration(Number(e.target.value))}/></label><label className="block text-sm">Easing<select value={ease} onChange={e=>setEase(e.target.value)} className="ml-2 min-h-11 rounded-md border border-input bg-card px-2">{["linear","ease-out","ease-in-out"].map(x=><option key={x}>{x}</option>)}</select></label><button className={btn+" mt-3"} onClick={()=>setOffset(x=>!x)}>Play transition</button></>;
}

export function TactileAdvanced({ visible }: { visible: ReadonlySet<string> }) {
  const demos:[string,ReactNode,string,string][]=[
    ["Multi-thumb range",<MultiThumb key="multi-thumb-range"/>,"Bound a numeric interval.","Radix Slider"],
    ["Physical split divider",<SplitDivider key="physical-split-divider"/>,"Resize evidence beside analysis.","shadcn Resizable inspiration"],
    ["Drag sorting",<SortAndBoard key="drag-sorting"/>,"Reorder a sequence.","dnd-kit reference; native HTML drag"],
    ["Kanban movement",<SortAndBoard key="kanban-movement" board/>,"Move work across stages.","dnd-kit reference; native HTML drag"],
    ["Swipeable stack",<SwipeCards key="swipeable-stack"/>,"Browse short content collections.","React Bits Stack inspiration"],
    ["Circular gallery",<SwipeCards key="circular-gallery" circular/>,"Explore a radial collection.","React Bits Circular Gallery inspiration"],
    ["Option wheel",<SwipeCards key="option-wheel" circular/>,"Select a topic from a cyclic set.","React Bits Option Wheel inspiration"],
    ["Pinch and zoom",<Spatial key="pinch-and-zoom" pinch/>,"Inspect visual detail.","Native pointer gestures"],
    ["Pan and zoom",<Spatial key="pan-and-zoom"/>,"Navigate a diagram.","React Flow inspiration"],
    ["Interactive hotspots",<Hotspots key="interactive-hotspots"/>,"Reveal contextual details.","Native SVG and buttons"],
    ["Atlas exploration",<Hotspots key="atlas-exploration" atlas/>,"Explore locations with an equivalent list.","MapLibre reference; fictional geometry only"],
    ["Workflow trace",<Trace key="workflow-trace"/>,"Follow the stages of a process.","Magic UI Animated Beam inspiration"],
    ["Chapter storytelling",<Chapters key="chapter-storytelling"/>,"Navigate a long narrative.","Aceternity Sticky Scroll Reveal inspiration"],
    ["Discovery command search",<Search key="discovery-command-search"/>,"Find content across a small catalog.","shadcn Command inspiration; Radix Dialog"],
    ["Decision tree",<Decision key="decision-tree"/>,"Branch on an explicit decision.","React Flow reference; local state"],
    ["Motion configuration",<MotionPreview key="motion-configuration"/>,"Compare transition timing and easing.","Existing CSS motion system"]
  ];
  return <section aria-labelledby="advanced-tactile-title" className="mt-8" hidden={!demos.some(([title])=>visible.has(title))}><h3 id="advanced-tactile-title" className="font-display text-xl">Advanced tactile patterns</h3><p className="mt-2 text-sm text-muted">Synthetic local prototypes. Inspect usage, evaluation and source notes for each pattern.</p><div className="mt-4 grid gap-4 md:grid-cols-2">{demos.filter(([title])=>visible.has(title)).map(([title,example,usage,source])=><Demo key={title} title={title} usage={usage} source={source}>{example}</Demo>)}</div></section>;
}
