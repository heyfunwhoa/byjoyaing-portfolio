/**
 * A quiet, non-interactive label for work that is not public yet.
 * Uses the dashed "Idea" style from StatusBadge so no new token is added.
 */
export function ComingSoonTag({ label = "Coming soon" }: { label?: string }) {
  return (
    <span className="mt-4 inline-flex w-fit items-center rounded-md border border-dashed border-foreground/40 bg-transparent px-2 py-1 text-xs font-medium tracking-wide text-foreground">
      {label}
    </span>
  );
}
