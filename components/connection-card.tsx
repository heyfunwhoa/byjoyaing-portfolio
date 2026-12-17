import { Download, QrCode, UserPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandAvatar } from "@/components/brand-avatar";
import { PageMain } from "@/components/page-main";
import { blankWorkCard, currentEmployer } from "@/lib/connect/employer";
import { socialProfiles } from "@/lib/portfolio/external-links";

// Fixed destination from the existing public-profile registry; never use query input.
const linkedin = socialProfiles.find((profile) => profile.id === "linkedin")!;

export function ConnectionCard({
  variant = "personal",
}: {
  variant?: "personal" | "work";
}) {
  // The work card is employer-neutral until lib/connect/employer.ts names a company.
  const work = variant === "work";
  const employer = work ? currentEmployer : null;
  const path = work ? "/connect/work" : "/connect";
  const qrPath = `${path}/qr.png`;

  return (
    <PageMain>
      <section
        data-connect-page
        data-connect-variant={variant}
        aria-labelledby="connect-heading"
        className="mx-auto flex w-full max-w-md flex-col items-center gap-4 py-8 text-center sm:py-12"
      >
        <div className="w-24 sm:w-28">
          <BrandAvatar decorative />
        </div>
        {work ? null : (
          <p className="font-display text-lg text-accent">joy.</p>
        )}
        <h1
          id="connect-heading"
          className="font-display text-4xl leading-tight tracking-tight"
        >
          Kristen Aing
        </h1>
        <p className="text-base font-medium">
          {employer
            ? `${employer.title} · ${employer.name}`
            : work
              ? blankWorkCard.title
              : "Revenue & GTM Leader · Hands-on Operator"}
        </p>
        <p className="text-base leading-7 text-muted">
          {work ? blankWorkCard.message : "Great meeting you. Let’s keep the conversation going."}
        </p>
        {employer ? (
          <section
            aria-labelledby="employer-message"
            className="w-full rounded-xl border border-border bg-card p-5 text-left"
          >
            <h2 id="employer-message" className="text-xl font-semibold tracking-tight">
              {employer.name}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{employer.pitch}</p>
            <a
              href={employer.siteUrl}
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
            >
              Explore {employer.name} ↗
            </a>
          </section>
        ) : null}
        <div className="flex w-full flex-col gap-3 pt-2">
          <a
            href={linkedin.href}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 font-medium text-background hover:opacity-90"
            rel="noreferrer noopener"
            referrerPolicy="no-referrer"
            aria-describedby="linkedin-explanation linkedin-destination"
          >
            Continue to LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <p id="linkedin-destination" className="text-sm break-all text-muted">
            linkedin.com/in/kristenaing
          </p>
          <p id="linkedin-explanation" className="text-sm leading-6 text-muted">
            Opens my profile. You decide whether to send a connection request.
          </p>
          <a
            href="/kristen-aing.vcf"
            download="kristen-aing.vcf"
            aria-describedby="save-contact-explanation"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 font-medium text-accent"
          >
            <UserPlus aria-hidden="true" focusable="false" strokeWidth={1.8} className="size-4 shrink-0" />
            Save contact
          </a>
          <p id="save-contact-explanation" className="text-sm leading-6 text-muted">
            Adds my name, website and LinkedIn to your phone&apos;s contacts.
          </p>
        </div>
        {employer?.contactUrl ? (
          <div className="w-full">
            <a
              href={employer.contactUrl}
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-border px-4 py-3 font-medium text-accent"
            >
              Contact the {employer.name} team ↗
            </a>
            <p className="mt-2 text-xs leading-5 text-muted">
              Opens the company’s contact page. For a personal connection with
              me, use LinkedIn above.
            </p>
          </div>
        ) : null}
        <details className="group w-full rounded-xl border border-border bg-card text-left">
          <summary className="min-h-12 cursor-pointer rounded-xl px-5 py-3 text-center font-medium">
            <QrCode aria-hidden="true" focusable="false" strokeWidth={1.8} className="mr-2 inline-block size-4 align-[-0.15em]" />
            Show my QR code
          </summary>
          <div className="flex flex-col items-center gap-3 px-4 pb-5 text-center">
            <p className="text-sm leading-6 text-muted">
              {work
                ? "Scan to open my work connection card."
                : "Let someone scan this to open my connection page."}
            </p>
            <Image
              src={qrPath}
              alt={`QR code linking to kristenaing.com${path}`}
              width={740}
              height={740}
              unoptimized
              className="h-auto w-full max-w-72 bg-white"
            />
            <p className="text-sm break-all text-muted">
              {`kristenaing.com${path}`}
            </p>
            <a
              href={qrPath}
              download={work ? "kristen-aing-work-qr.png" : "kristen-aing-qr.png"}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 font-medium text-accent underline underline-offset-4"
            >
              <Download aria-hidden="true" focusable="false" strokeWidth={1.8} className="size-4 shrink-0" />
              Save QR image
            </a>
          </div>
        </details>
        {work ? (
          <p className="text-xs leading-5 text-muted">
            Kristen’s professional contact card, hosted on her personal website.
          </p>
        ) : (
          <Link
            href="/experience"
            className="group inline-flex min-h-11 items-center rounded-md px-3 text-sm text-accent underline underline-offset-4"
          >
            Explore my work{" "}
            <span aria-hidden="true" className="nudge-link ml-2 inline-block">
              →
            </span>
          </Link>
        )}
        <p className="text-sm text-muted italic">
          {employer ? employer.name : "Curious by nature. Builder by instinct."}
        </p>
      </section>
    </PageMain>
  );
}
