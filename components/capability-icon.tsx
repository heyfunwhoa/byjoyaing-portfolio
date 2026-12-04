import { BrainCircuit, ChartLine, Gauge, GraduationCap, Workflow, type LucideIcon } from "lucide-react";

/** Decorative symbol for each capability; the title beside it carries the meaning. */
const capabilityIcons: Record<string, LucideIcon> = {
  "revenue-strategy": ChartLine,
  "gtm-engineering": Workflow,
  "revenue-operations": Gauge,
  "ai-product": BrainCircuit,
  "sales-enablement": GraduationCap,
};

export function CapabilityIcon({ slug, className = "size-6" }: { slug: string; className?: string }) {
  const Icon = capabilityIcons[slug];
  if (!Icon) return null;
  return <Icon aria-hidden="true" focusable="false" strokeWidth={1.75} className={`shrink-0 text-accent ${className}`} />;
}
