"use client";
import { useEffect, useRef, useState } from "react";
/** `stickyTop` offsets the bar when another sticky bar (a compact section nav) sits above it. */
export function ReadingPosition({ stickyTop }: { stickyTop?: string } = {}) {
  const ref=useRef<HTMLDivElement>(null);
  const [position,setPosition]=useState(0);
  useEffect(()=>{
    const article=ref.current?.closest("article");
    if(!article)return;
    let frame=0;
    const update=()=>{frame=0;const rect=article.getBoundingClientRect();const available=rect.height-window.innerHeight;setPosition(available<=0?100:Math.round(Math.max(0,Math.min(1,-rect.top/available))*100));};
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    const resize=new ResizeObserver(schedule);resize.observe(article);
    window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);schedule();
    return()=>{resize.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);cancelAnimationFrame(frame);};
  },[]);
  return <div ref={ref} style={stickyTop ? { top: stickyTop } : undefined} className="sticky top-[var(--site-header-offset,4rem)] z-20 border-b border-border bg-background py-2"><div className="flex items-center justify-between gap-2 text-xs text-muted"><span>Reading position</span><span>{position}%</span></div><progress aria-label="Article reading position" className="mt-1 block h-1.5 w-full accent-[var(--accent)]" max={100} value={position}/></div>;
}
