"use client";

import { useState } from "react";

const systems = [
  { name: "Suspension", detail: "How struts, control arms, springs and bushings work together to support ride and handling.", x: 82, y: 91 },
  { name: "Engine", detail: "Understanding lubrication, cooling and preventive maintenance.", x: 258, y: 70 },
  { name: "Transmission", detail: "Learning how power reaches the wheels and why fluid condition matters.", x: 165, y: 107 },
  { name: "Braking", detail: "Understanding braking components, wear and when professional inspection is needed.", x: 240, y: 128 },
] as const;

export function WorkshopExplorer() {
  const [active, setActive] = useState(0);
  const selected = systems[active];
  return (
    <div className="mt-5 min-w-0 rounded-xl border border-border bg-background p-3 sm:p-4">
      <p className="text-sm font-semibold">Explore automotive systems</p>
      <div className="relative mt-3 aspect-[16/9] w-full">
        <svg aria-hidden="true" viewBox="0 0 320 180" className="absolute inset-0 h-full w-full">
          <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinejoin="round">
            <path d="M30 99 65 81 111 75 139 40H218L259 77 286 94V125H30Z" fill="var(--surface-mist)"/>
            <path d="M122 75 146 48H211L244 75Z"/>
            <circle cx="82" cy="126" r="24" fill="var(--card)"/><circle cx="82" cy="126" r="12"/>
            <circle cx="240" cy="126" r="24" fill="var(--card)"/><circle cx="240" cy="126" r="12"/>
          </g>
          {systems.map((item,i)=><circle key={item.name} cx={item.x} cy={item.y} r={active===i?14:9} fill="var(--accent)" opacity={active===i?.35:.15}/>)}
        </svg>
        {systems.map((item,i)=><button key={item.name} type="button" aria-label={`${i+1}: Inspect ${item.name}`} aria-pressed={active===i} onClick={()=>setActive(i)} className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-input bg-card text-xs font-semibold aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground" style={{left:item.x/320*100+"%",top:item.y/180*100+"%"}}>{i+1}</button>)}
      </div>
      <div role="group" aria-label="Automotive learning topics" className="mt-2 grid grid-cols-2 gap-2">
        {systems.map((item,i)=><button key={item.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className="min-h-11 break-words rounded-md border border-input px-2 py-2 text-sm font-medium aria-pressed:border-accent aria-pressed:bg-surface-dusk">{item.name}</button>)}
      </div>
      <div aria-live="polite" className="mt-3 rounded-lg bg-surface-dusk p-3">
        <p className="text-sm font-semibold">{selected.name}</p>
        <p className="mt-1 text-sm leading-6">{selected.detail}</p>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">Conceptual illustration for learning, not a vehicle-specific diagram or repair instructions.</p>
    </div>
  );
}
