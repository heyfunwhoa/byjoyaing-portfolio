import { FlaskConical } from "lucide-react";

/**
 * Marks synthetic figures with one consistent label instead of repeating
 * "fixture, not a result" in prose. The icon is decorative; the text carries
 * the meaning.
 */
export function SampleDataNote({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`flex items-start gap-1.5 text-xs leading-5 text-muted ${className}`}>
      <FlaskConical
        aria-hidden="true"
        focusable="false"
        className="mt-0.5 size-3.5 shrink-0"
        strokeWidth={1.75}
      />
      <span>
        <span className="font-medium text-foreground">Sample data.</span>{" "}
        {children}
      </span>
    </p>
  );
}
