/**
 * The icon vocabulary from docs/brand/brand-guidelines.md ("Icon vocabulary"), as data for the
 * Design Lab "Icons and marks" page. The brand guide stays the source of truth; a test checks that
 * every icon named there appears here, so the two can't drift silently.
 */

export type IconSource = "lucide" | "keyline" | "text";

export type VocabularyEntry = {
  meaning: string;
  icon: string; // Lucide or Keyline component name, or the literal character for text
  source: IconSource;
  where: string;
  status: "In use" | "Approved, not yet in use" | "Proposed";
  note?: string;
};

export const iconVocabulary: readonly VocabularyEntry[] = [
  { meaning: "People", icon: "UsersRound", source: "lucide", where: "Home, Work and Field Notes", status: "In use" },
  { meaning: "Strategy", icon: "Route", source: "lucide", where: "Home, Work and Field Notes", status: "In use" },
  { meaning: "Systems", icon: "Blocks", source: "lucide", where: "Field Notes", status: "In use" },
  { meaning: "Sample data / illustrative", icon: "FlaskConical", source: "lucide", where: "Synthetic figures, illustrative models", status: "In use", note: "Since #448 and #449" },
  { meaning: "Used in practice", icon: "Briefcase", source: "lucide", where: "Evidence status", status: "In use", note: "Since #449" },
  { meaning: "Exploring", icon: "Compass", source: "lucide", where: "Evidence status", status: "In use", note: "Since #449" },
  { meaning: "Opens another site", icon: "ArrowUpRight", source: "keyline", where: "External source links", status: "In use", note: "Since #449" },
  { meaning: "Next / go", icon: "→", source: "text", where: "Card and section links, with .nudge-link", status: "In use" },
  { meaning: "Revenue", icon: "ChartLine", source: "lucide", where: "Project categories", status: "In use", note: "Since #448" },
  { meaning: "Accounts", icon: "Building2", source: "lucide", where: "Project categories", status: "In use", note: "Since #448" },
  { meaning: "Enablement", icon: "GraduationCap", source: "lucide", where: "Project categories", status: "In use", note: "Since #448" },
  { meaning: "Customer", icon: "MessagesSquare", source: "lucide", where: "Project categories", status: "In use", note: "Since #448" },
  { meaning: "Technical", icon: "Cpu", source: "lucide", where: "Project categories", status: "In use", note: "Since #448" },
  { meaning: "Planning", icon: "Calculator", source: "lucide", where: "GTM Revenue OS workflows", status: "In use", note: "Since #448" },
  { meaning: "Coverage", icon: "Map", source: "lucide", where: "GTM Revenue OS workflows", status: "In use", note: "Since #448" },
  { meaning: "Pipeline review", icon: "Funnel", source: "lucide", where: "GTM Revenue OS workflows", status: "In use", note: "Since #448" },
  { meaning: "GTM Engineering", icon: "Workflow", source: "lucide", where: "Capabilities", status: "In use", note: "Since #449" },
  { meaning: "Revenue Operations", icon: "Gauge", source: "lucide", where: "Capabilities", status: "In use", note: "Since #449" },
  { meaning: "AI Product and Systems", icon: "BrainCircuit", source: "lucide", where: "Capabilities", status: "In use", note: "Since #449" },
  { meaning: "Show a QR code", icon: "QrCode", source: "lucide", where: "Connect card", status: "In use", note: "Since #449" },
  { meaning: "Save / download a file", icon: "Download", source: "lucide", where: "Connect card", status: "In use", note: "Since #449" },
  { meaning: "Outline / checklist", icon: "ListChecks", source: "lucide", where: "Field Notes playbook outlines", status: "In use", note: "Since #449" },
  { meaning: "Selling / enterprise deals", icon: "Crosshair", source: "lucide", where: "Experience Enterprise Sales card, Field Notes \"How I sell\"", status: "In use" },
  { meaning: "Research tools (the atlases)", icon: "Telescope", source: "lucide", where: "Field Notes \"The atlases\"", status: "In use", note: "Since #503" },
  { meaning: "Notes / writing", icon: "NotebookPen", source: "lucide", where: "Field Notes \"Recent notes\"", status: "In use", note: "Since #503" },
];

/** Project and identity marks in public/brand/logos, plus the joy. sun (drawn in code). */
export const brandMarks = [
  { id: "stack-atlas", name: "stack atlas", symbol: "Three stacked lanes", file: "stack-atlas-mark" },
  { id: "secret-scanning-atlas", name: "secret scanning atlas", symbol: "A keyhole", file: "secret-scanning-atlas-mark", note: "Ink dot, no bronze: kept visually independent of Truffle" },
  { id: "partner-atlas", name: "partner atlas", symbol: "Two overlapping circles", file: "partner-atlas-mark" },
  { id: "account-signals", name: "account signals", symbol: "Signal arcs", file: "account-signals-mark", note: "Proposed December 2026; review before wider use" },
] as const;

/** Keyline icons in components/icons (MIT, from the @keyline registry). */
export const keylineIcons = ["ArrowLeft", "ArrowRight", "ArrowUpRight", "Bell", "Mail", "Menu", "X"] as const;
