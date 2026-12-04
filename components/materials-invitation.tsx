import Link from "next/link";
import { contactHref } from "@/lib/contact-reasons";

export type FieldWorkLink = { href: string; label: string };

/**
 * The next step after a public page that already stands alone.
 * This is not a sign-in and does not imply a reviewer portal is live.
 * On a build, `fieldWork` names the professional work behind it, so builders
 * reach the selling story and hiring readers see why the build exists.
 */
export function MaterialsInvitation({
  tone = "build",
  fieldWork,
}: {
  tone?: "work" | "build";
  fieldWork?: FieldWorkLink;
}) {
  const work = tone === "work";
  const linkClass =
    "group editorial-link inline-flex min-h-11 items-center text-sm font-semibold text-accent underline";

  return (
    <aside aria-label="Next step" className="py-2">
      <p className="editorial-eyebrow text-accent">Next step</p>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        {work
          ? "What is on this page is the public account. Sanitized notes or a closer walkthrough can be requested for a specific conversation. Customer and employer material that is not approved stays offline."
          : "This page describes what exists today, including samples and limits. Sources and anything not published here are a conversation, not a login."}
      </p>
      {fieldWork ? (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          The field work behind this:{" "}
          <Link href={fieldWork.href} className="font-medium text-accent underline underline-offset-4">
            {fieldWork.label}
          </Link>
          .
        </p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-x-6">
        <Link href={work ? contactHref("role") : contactHref("project")} className={linkClass}>
          {work ? "Talk about a role like this" : "Ask about this build"}
          <span aria-hidden="true" className="nudge-link ml-2 inline-block">→</span>
        </Link>
        {work ? (
          <Link href="/private-work" className={linkClass}>
            How additional materials are shared
            <span aria-hidden="true" className="nudge-link ml-2 inline-block">→</span>
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
