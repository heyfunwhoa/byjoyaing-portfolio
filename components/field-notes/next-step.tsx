import { ArrowRight } from "lucide-react";

export function FieldNoteNextStep({ href, children }: { href: string; children: string }) {
  return (
    <aside aria-label="Next step" className="my-8 rounded-xl border border-border bg-card p-5 sm:p-6">
      {/* Browser fragment navigation reveals the linked native playbook disclosure. */}
      <a href={href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">
        <span>{children}</span>
        <ArrowRight size={16} className="nudge-link shrink-0" aria-hidden="true" />
      </a>
    </aside>
  );
}
