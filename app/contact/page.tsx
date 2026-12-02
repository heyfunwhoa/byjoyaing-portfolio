import { completePageMetadata } from "@/lib/page-metadata";
import { resolveMessageStarter, resolvePlaybookRequest } from "@/lib/playbook-request";
import { InquiryForm } from "@/app/inquiry-form";
import { PageMain } from "@/components/page-main";
import type { Metadata } from "next";

export const metadata: Metadata = completePageMetadata({
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
  title: "Contact",
  description:
    "Connect with Kristen Aing or request reviewed work examples covering enterprise selling, coaching and GTM systems.",
}, "/contact");

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ playbook?: string | string[]; example?: string | string[]; suggest?: string | string[] }>;
}) {
  const { playbook, example, suggest } = await searchParams;
  const selectedPlaybook = resolvePlaybookRequest(example ?? playbook);
  const suggestion = selectedPlaybook ? undefined : resolveMessageStarter(suggest);
  return (
    <PageMain>
      <section className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start lg:gap-16">
        <div className="flex flex-col gap-6">
          <h1 className="max-w-xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            Let&apos;s talk about the work.
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted">Looking for someone to own complex enterprise deals and help build the sales motion? Send me a message about the role or the team, or ask for a closer look at my work.</p>
          <p className="text-sm font-medium text-muted">US-based, open to remote</p>
          {suggestion ? (
            <p className="max-w-xl rounded-lg border border-border bg-card p-4 text-sm leading-6">{suggestion.intro}</p>
          ) : null}
        </div>
        <InquiryForm selectedPlaybook={selectedPlaybook} starter={suggestion?.starter} />
      </section>
    </PageMain>
  );
}
