"use client";

import { useId, useState } from "react";
import {
  Blocks,
  BrainCircuit,
  Briefcase,
  Building2,
  Calculator,
  ChartLine,
  Compass,
  Cpu,
  Crosshair,
  Download,
  FlaskConical,
  Funnel,
  Gauge,
  GraduationCap,
  ListChecks,
  Map as MapIcon,
  MessagesSquare,
  NotebookPen,
  QrCode,
  Route,
  Telescope,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Mark } from "@/components/mark";
import { ArrowLeft } from "@/components/icons/arrow-left";
import { ArrowRight } from "@/components/icons/arrow-right";
import { ArrowUpRight } from "@/components/icons/arrow-up-right";
import { Bell } from "@/components/icons/bell";
import { Mail } from "@/components/icons/mail";
import { Menu } from "@/components/icons/menu";
import { X } from "@/components/icons/x";
import { brandMarks, iconVocabulary, keylineIcons, type VocabularyEntry } from "@/lib/icon-vocabulary";

const lucide: Record<string, LucideIcon> = {
  Blocks, BrainCircuit, Briefcase, Building2, Calculator, ChartLine, Compass, Cpu, Crosshair, FlaskConical,
  Download, Funnel, Gauge, GraduationCap, ListChecks, Map: MapIcon, MessagesSquare, NotebookPen, QrCode, Route, Telescope, UsersRound, Workflow,
};
const keyline: Record<(typeof keylineIcons)[number], (props: { size?: number }) => React.ReactNode> = {
  ArrowLeft, ArrowRight, ArrowUpRight, Bell, Mail, Menu, X,
};

const statuses = ["All", "In use", "Approved, not yet in use", "Proposed"] as const;

function Glyph({ entry }: { entry: VocabularyEntry }) {
  if (entry.source === "text") return <span aria-hidden="true" className="text-xl leading-none">{entry.icon}</span>;
  if (entry.source === "keyline") {
    const Icon = keyline[entry.icon as keyof typeof keyline];
    return <Icon size={24} />;
  }
  const Icon = lucide[entry.icon];
  return <Icon aria-hidden="true" focusable="false" size={24} strokeWidth={1.8} />;
}

export function IconsAndMarks() {
  const headingId = useId();
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");
  const rows = iconVocabulary.filter((entry) => status === "All" || entry.status === status);

  return (
    <section id="icons-and-marks" aria-labelledby={headingId} className="space-y-8">
      <div>
        <p className="editorial-eyebrow text-accent">Visual identity · icons</p>
        <h2 id={headingId} className="mt-2 font-display text-2xl">Icons and marks</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Everything in one place: the identity marks, the Keyline interface icons and the approved
          Lucide vocabulary. The brand guide&apos;s icon table is the source of truth; this page shows it.
          Marks carry the signature dot and open tile. Interface icons never do.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Identity marks</h3>
        <p className="mt-1 text-sm text-muted">Light and dark files from <code className="font-mono text-xs">public/brand/logos</code>. Minimum 16px; don&apos;t recolor or move the dot.</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-14 place-items-center rounded-lg bg-background text-accent"><Mark className="size-10" /></span>
              <span className="grid size-14 place-items-center rounded-lg bg-[#1b202b] text-[#d6b99d]"><Mark className="size-10" /></span>
            </div>
            <p className="mt-3 font-semibold">joy. sun</p>
            <p className="text-xs text-muted">Kristen Aing&apos;s mark. Drawn in code (<code className="font-mono">components/mark.tsx</code>), follows the text color.</p>
          </li>
          {brandMarks.map((mark) => (
            <li key={mark.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/brand/logos/${mark.file}.svg`} alt="" width={56} height={56} className="size-14 rounded-lg bg-[#f3efe6] p-2" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/brand/logos/${mark.file}-dark.svg`} alt="" width={56} height={56} className="size-14 rounded-lg bg-[#1b202b] p-2" />
              </div>
              <p className="mt-3 font-semibold">{mark.name}</p>
              <p className="text-xs text-muted">{mark.symbol}.{"note" in mark && mark.note ? ` ${mark.note}.` : ""}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Keyline interface icons</h3>
        <p className="mt-1 text-sm text-muted">Hand-drawn stroke icons in <code className="font-mono text-xs">components/icons</code> (MIT, @keyline registry), set to the 1.8 stroke. Don&apos;t add more here; use Lucide.</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {keylineIcons.map((name) => {
            const Icon = keyline[name];
            return (
              <li key={name} className="flex w-24 flex-col items-center gap-2 rounded-xl border border-border bg-card p-3 text-xs">
                <Icon size={24} />
                <code className="font-mono">{name}</code>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Icon vocabulary</h3>
        <p className="mt-1 text-sm text-muted">One icon per meaning, one meaning per icon. Check here before adding an icon, and add new meanings to the brand guide in the same PR.</p>
        <div role="group" aria-label="Filter icons by status" className="mt-3 flex flex-wrap gap-2">
          {statuses.map((option) => (
            <Button key={option} type="button" aria-pressed={status === option} variant={status === option ? "default" : "outline"} onClick={() => setStatus(option)}>
              {option}
            </Button>
          ))}
        </div>
        <div role="region" aria-label="Icon vocabulary, scroll horizontally when needed" tabIndex={0} className="mt-4 max-w-full overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-offset-2">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="p-3 text-left text-xs text-muted">{rows.length} of {iconVocabulary.length} meanings shown.</caption>
            <thead className="bg-surface-sage">
              <tr>
                <th scope="col" className="p-3">Icon</th>
                <th scope="col" className="p-3">Meaning</th>
                <th scope="col" className="p-3">Name</th>
                <th scope="col" className="p-3">Where</th>
                <th scope="col" className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((entry) => (
                <tr key={entry.meaning} className="border-t border-border">
                  <td className="p-3"><Glyph entry={entry} /></td>
                  <th scope="row" className="p-3 font-medium">{entry.meaning}</th>
                  <td className="p-3"><code className="font-mono text-xs">{entry.source === "keyline" ? `Keyline ${entry.icon}` : entry.icon}</code></td>
                  <td className="p-3 text-muted">{entry.where}</td>
                  <td className="p-3">{entry.status}{entry.note ? <span className="block text-xs text-muted">{entry.note}</span> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
