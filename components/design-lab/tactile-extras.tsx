"use client";

import { useEffect, useRef, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Dialog } from "radix-ui";

const panel = "min-w-0 rounded-xl border border-border bg-card p-5";
const btn = "min-h-11 rounded-lg border border-input px-3 py-2 text-sm font-medium hover:bg-surface-dusk";
const topics = ["Discovery", "Research", "Validation", "Reflection"];
const chapters = ["Understand the question", "Compare alternatives", "Try a small example", "Record limitations"];
const startingOrder = ["Research", "Prototype", "Evaluate", "Publish"];
export function TactileExtras({ visible }: { visible: ReadonlySet<string> }) {
  const [lower, setLower] = useState(20);
  const [upper, setUpper] = useState(80);
  const [split, setSplit] = useState(50);
  const [zoom, setZoom] = useState(1);
  const [order, setOrder] = useState(startingOrder);
  const [announcement, setAnnouncement] = useState("");
  const [topic, setTopic] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState(0);
  const [reduced, setReduced] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function moveItem(index: number, direction: number) {
    const next = index + direction;
    if (next < 0 || next >= order.length) return;
    const copy = [...order];
    [copy[index], copy[next]] = [copy[next], copy[index]];
    setOrder(copy);
    setAnnouncement(copy[next] + " moved to position " + (next + 1));
  }
  return (
    <section aria-labelledby="tactile-extras-title" className="mt-8" hidden={!["Draggable gallery","Range window","Resizable comparison","Detail lens","Reorder a sequence","Curiosity folders","Radial exploration","Reading progression","Expandable story and chapter reveal"].some(title=>visible.has(title))}>
      <h3 id="tactile-extras-title" className="font-display text-xl">More ways to explore</h3>
      <p className="mt-2 text-sm text-muted">Synthetic fixtures; all gestures have ordinary controls. No live data or personal photographs.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <article className={panel} hidden={!visible.has("Draggable gallery")}>
          <h4 className="font-semibold">Draggable gallery</h4>
          <Carousel aria-label="Synthetic interest gallery" opts={{duration: reduced ? 0 : 25}} className="mt-4">
            <CarouselContent>
              {topics.map((title,i)=><CarouselItem key={title} aria-label={title}>
                <div className="grid aspect-video place-items-center rounded-lg bg-surface-dusk p-4 text-center">
                  <div><span className="text-xs text-muted">Illustrative scene {i+1}</span><p className="font-semibold">{title}</p></div>
                </div>
              </CarouselItem>)}
            </CarouselContent>
            <div className="mt-3 flex justify-center gap-3">
              <CarouselPrevious className="static m-0 translate-x-0 translate-y-0"/>
              <CarouselNext className="static m-0 translate-x-0 translate-y-0"/>
            </div>
          </Carousel>
          <p className="mt-2 text-xs text-muted">Reuse Embla for drag and swipe; no autoplay.</p>
        </article>
        <article className={panel} hidden={!visible.has("Range window")}>
          <h4 className="font-semibold">Range window</h4>
          <p className="mt-2 text-sm text-muted">Illustrative score filter: {lower} to {upper}</p>
          <div aria-hidden="true" className="relative mt-4 h-3 rounded-full bg-secondary"><div className="absolute h-3 rounded-full bg-accent" style={{left:lower+"%",width:(upper-lower)+"%"}}/></div>
          <label className="mt-3 block text-sm">Minimum score: {lower}<input type="range" min={0} max={upper} value={lower} onChange={e=>setLower(Number(e.target.value))} className="min-h-11 w-full accent-[var(--accent)]"/></label>
          <label className="block text-sm">Maximum score: {upper}<input type="range" min={lower} max={100} value={upper} onChange={e=>setUpper(Number(e.target.value))} className="min-h-11 w-full accent-[var(--accent)]"/></label>
          <button type="button" className={btn} onClick={()=>{setLower(20);setUpper(80);}}>Reset range</button>
        </article>
        <article className={panel} hidden={!visible.has("Resizable comparison")}>
          <h4 className="font-semibold">Resizable comparison</h4>
          <div className="mt-4 grid min-h-24 gap-1 overflow-hidden rounded-lg border border-border" style={{gridTemplateColumns:`minmax(0,${split}fr) minmax(0,${100-split}fr)`}}>
            <div className="break-words bg-background p-2 text-xs">Evidence<br/>Original source</div><div className="break-words bg-surface-mist p-2 text-xs">Interpretation<br/>Reviewed summary</div>
          </div>
          <label className="mt-3 block text-sm">Evidence width: {split}%<input className="min-h-11 w-full accent-[var(--accent)]" type="range" min={25} max={75} value={split} onChange={e=>setSplit(Number(e.target.value))}/></label>
          <p className="text-xs text-muted">A keyboard-adjustable pane-width experiment, not a deployed workspace.</p>
        </article>
        <article className={panel} hidden={!visible.has("Detail lens")}>
          <h4 className="font-semibold">Detail lens</h4>
          <div className="mt-4 grid h-32 place-items-center overflow-hidden rounded-lg border border-border bg-background">
            <svg aria-hidden="true" viewBox="0 0 160 90" className="h-full w-full" style={{transform:`scale(${zoom})`}}>
              <path d="M25 45h110M80 15v60" stroke="currentColor" strokeWidth="1"/>
              {[25,80,135].map(x=><circle key={x} cx={x} cy={45} r={9} fill="var(--accent)"/>)}
            </svg>
          </div>
          <label className="mt-3 block text-sm">Magnification: {zoom.toFixed(1)}×<input type="range" min={1} max={2} step={0.1} value={zoom} onChange={e=>setZoom(Number(e.target.value))} className="min-h-11 w-full accent-[var(--accent)]"/></label>
          <p className="text-xs text-muted">Three linked nodes. Magnification is optional.</p>
        </article>
        <article className={panel} hidden={!visible.has("Reorder a sequence")}>
          <h4 className="font-semibold">Reorder a sequence</h4>
          <ol className="mt-3 space-y-2">
            {order.map((item,i)=><li key={item} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-2"><span className="text-sm">{i+1}. {item}</span><div className="flex gap-1"><button type="button" className={btn} aria-label={"Move "+item+" up"} disabled={i===0} onClick={()=>moveItem(i,-1)}>↑</button><button type="button" className={btn} aria-label={"Move "+item+" down"} disabled={i===order.length-1} onClick={()=>moveItem(i,1)}>↓</button></div></li>)}
          </ol>
          <p className="sr-only" role="status">{announcement}</p>
          <button type="button" className={btn+" mt-3"} onClick={()=>{setOrder([...startingOrder]);setAnnouncement("Original order restored");}}>Reset order</button>
        </article>
        <article className={panel} hidden={!visible.has("Curiosity folders")}>
          <h4 className="font-semibold">Curiosity folders</h4>
          <div className="mt-3 space-y-2">{topics.map((title,i)=><details key={title} className="rounded-lg border border-border bg-background px-3"><summary className="min-h-11 cursor-pointer py-3 font-medium">{title}</summary><p className="pb-3 text-sm text-muted">{chapters[i]}</p></details>)}</div>
        </article>
        <article className={panel} hidden={!visible.has("Radial exploration")}>
          <h4 className="font-semibold">Radial exploration</h4>
          <div className="relative mx-auto mt-4 h-48 w-full max-w-64" role="group" aria-label="Explore a topic">
            <svg aria-hidden="true" viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="none"><ellipse cx="100" cy="80" rx="70" ry="56" fill="none" stroke="var(--border)"/><circle cx="100" cy="80" r="26" fill="none" stroke="var(--accent)"/></svg>
            {topics.map((title,i)=><button key={title} type="button" aria-pressed={topic===i} onClick={()=>setTopic(i)} className={btn+" absolute -translate-x-1/2 -translate-y-1/2 bg-card aria-pressed:border-accent aria-pressed:bg-surface-dusk"} style={{left:[50,80,50,20][i]+"%",top:[14,50,86,50][i]+"%"}}>{title}</button>)}
          </div>
          <p aria-live="polite" className="text-center text-sm">{chapters[topic]}</p>
        </article>
        <article className={panel} hidden={!visible.has("Reading progression")}>
          <h4 className="font-semibold">Reading progression</h4>
          <label className="mt-3 block text-xs text-muted">Demo reading position <progress className="block h-2 w-full accent-[var(--accent)]" max={100} value={progress}/></label>
          <div ref={scrollRef} tabIndex={0} role="region" aria-label="Scrollable sample chapter" onScroll={e=>{const el=e.currentTarget;setProgress(Math.round(el.scrollTop/Math.max(1,el.scrollHeight-el.clientHeight)*100));}} className="mt-3 h-40 overflow-y-auto rounded-lg border border-border bg-background p-3">
            {chapters.map((title,i)=><div key={title} className="min-h-28 border-b border-border py-2 last:border-0"><p className="font-medium">{i+1}. {title}</p><p className="mt-2 text-sm text-muted">Sample chapter content. Reading position is not a measure of understanding.</p></div>)}
          </div>
          <button type="button" className={btn+" mt-3"} onClick={()=>scrollRef.current?.scrollTo({top:0})}>Return to start</button>
        </article>
        <article className={panel+" md:col-span-2"} hidden={!visible.has("Expandable story and chapter reveal")}>
          <h4 className="font-semibold">Expandable story and chapter reveal</h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {topics.map((title,i)=><Dialog.Root key={title} open={selected===i+1} onOpenChange={open=>setSelected(open?i+1:0)}>
              <Dialog.Trigger className={btn+" text-left"}>{title}: open story</Dialog.Trigger>
              <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-black/60"/><Dialog.Content className="fixed left-1/2 top-1/2 z-[51] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-6 text-foreground"><Dialog.Title className="font-display text-xl">{title}</Dialog.Title><Dialog.Description className="mt-3 text-sm text-muted">{chapters[i]}. Synthetic story detail.</Dialog.Description><Dialog.Close className={btn+" mt-5"}>Close story</Dialog.Close></Dialog.Content></Dialog.Portal>
            </Dialog.Root>)}
          </div>
        </article>
      </div>
    </section>
  );
}
