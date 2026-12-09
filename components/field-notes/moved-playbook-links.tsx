import { marketingPlaybooks } from "@/lib/field-notes/marketing-playbooks";
import { salesPlaybooks } from "@/lib/field-notes/sales-playbooks";
import { FollowMovedPlaybook } from "./follow-moved-playbook";

const bookmarks = [
  ...[...salesPlaybooks, ...marketingPlaybooks].map(({ id, title }) => ({
    from: `playbook-${id}`, to: `playbook-${id}`, label: title,
  })),
  { from: "sales-playbooks", to: "sales-playbooks", label: "Sales playbooks" },
  { from: "marketing-playbooks", to: "marketing-playbooks", label: "Marketing playbooks" },
  { from: "interactive-planning", to: "interactive-planning", label: "Planning calculators" },
  { from: "interactive-planning-heading", to: "interactive-planning", label: "Planning calculators" },
  { from: "sales-playbooks-heading", to: "sales-playbooks", label: "Sales playbooks" },
  { from: "marketing-playbooks-heading", to: "marketing-playbooks", label: "Marketing playbooks" },
  { from: "more-sales-playbooks-heading", to: "sales-playbooks", label: "Sales playbooks" },
  { from: "more-marketing-playbooks-heading", to: "marketing-playbooks", label: "Marketing playbooks" },
];

// A fragment never reaches the server. Leave a usable link at its old location
// even when the reader has JavaScript disabled.
export function MovedPlaybookLinks() {
  return <>
    {bookmarks.map(({ from, to, label }) => (
      <a key={from} id={from} data-moved-playbook href={`/field-notes/playbooks#${to}`} className="hidden min-h-11 items-center text-accent underline target:inline-flex">
        Open {label} in the Playbook Library
      </a>
    ))}
    <FollowMovedPlaybook />
  </>;
}
