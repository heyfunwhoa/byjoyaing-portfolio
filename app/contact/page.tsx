import { completePageMetadata } from "@/lib/page-metadata";
import { resolvePlaybookRequest } from "@/lib/playbook-request";
import { resolveContactReason, resolveInquiryType } from "@/lib/contact-reasons";
import { InquiryForm } from "@/app/inquiry-form";
import { PageMain } from "@/components/page-main";
import type { Metadata } from "next";
import { OrbitStudyIllustration } from "@/components/orbit-study-illustration";
import { linkedinProfile } from "@/lib/portfolio/external-links";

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
  const startingType = selectedPlaybook ? "work-example" : resolveInquiryType(reason);
  return (
    <PageMain>
      <section className="grid gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16">
        <div className="flex flex-col gap-4 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 lg:flex lg:gap-6">
          <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-balance sm:text-5xl">
            Let&apos;s talk about the work.
          </h1>
          <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
            <p className="max-w-xl text-base leading-7 text-muted">
              Whether you&apos;re exploring an opportunity, interested in my projects, or simply want to compare notes, I&apos;d love to hear from you.
            </p>
            {/* The artwork sits in the middle of a square canvas, so this frame shows only the drawing. */}
            <div aria-hidden="true" className="pointer-events-none relative my-4 hidden aspect-[600/464] w-58 lg:block">
              <div className="absolute top-[-62%] left-[-38.7%] w-[170.7%]">
                <OrbitStudyIllustration variant="contact" />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-5 border-t border-border pt-3 text-sm font-medium">
              <a
                href={linkedinProfile.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span aria-hidden="true" className="size-[18px] shrink-0 bg-current" style={{ mask: "url(/logos/social/linkedin.svg) center / contain no-repeat", WebkitMask: "url(/logos/social/linkedin.svg) center / contain no-repeat" }} />
                Message me on LinkedIn
              </a>
              <p className="text-muted">US-based</p>
            </div>
          </div>
        </div>
        <InquiryForm selectedPlaybook={selectedPlaybook} startingMessage={startingMessage} startingType={startingType} />
      </section>
    </PageMain>
  );
}
