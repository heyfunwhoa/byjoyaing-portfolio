import { completePageMetadata } from "@/lib/page-metadata";
import { resolvePlaybookRequest } from "@/lib/playbook-request";
import { resolveContactReason } from "@/lib/contact-reasons";
import { InquiryForm } from "@/app/inquiry-form";
import { PageMain } from "@/components/page-main";
import type { Metadata } from "next";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";

export const metadata: Metadata = completePageMetadata(
  {
    alternates: { canonical: "/contact" },
    openGraph: { url: "/contact" },
    title: "Contact",
    description:
      "Connect with Kristen Aing or request reviewed work examples covering enterprise selling, coaching and GTM systems.",
  },
  "/contact",
);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    playbook?: string | string[];
    example?: string | string[];
    reason?: string | string[];
  }>;
}) {
  const { playbook, example, reason } = await searchParams;
  const selectedPlaybook = resolvePlaybookRequest(example ?? playbook);
  const startingMessage = selectedPlaybook ? undefined : resolveContactReason(reason);
  return (
    <PageMain>
      <section className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start lg:gap-16">
        <div className="flex flex-col gap-6">
          <h1 className="max-w-xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            Let&apos;s talk about the work.
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted">
            Tell me about the role you’re hiring for, or ask for a walkthrough of a deal, a playbook or a project.
          </p>
          <p className="max-w-xl text-base leading-7">
            Open to Strategic Enterprise AE, Founding AE / GTM Lead and Head of Sales roles.
          </p>
          <p className="text-sm font-medium text-muted">
            US-based, open to remote
          </p>
          <div aria-hidden="true" className="hidden w-40 lg:block">
            <OrbitStudyIllustration variant="contact" />
          </div>
        </div>
        <InquiryForm selectedPlaybook={selectedPlaybook} startingMessage={startingMessage} />
      </section>
    </PageMain>
  );
}
