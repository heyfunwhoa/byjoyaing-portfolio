import { completePageMetadata } from "@/lib/page-metadata";
import { KeepPhrases } from "@/components/keep-phrases";
import { BrandAvatar, homeBrandAvatarPortrait } from "@/components/brand-avatar";
import { ArrowRight } from "@/components/icons/arrow-right";
import { CelestialFrame } from "@/components/celestial-frame";
import { EditorialBento } from "@/components/editorial-bento";
import { Marginalia } from "@/components/marginalia";
import { PageMain } from "@/components/page-main";
import { homePage } from "@/lib/home/editorial";
import { directoryProjects } from "@/lib/project-directory";
import { statusCopy } from "@/lib/portfolio";
import type { Metadata } from "next";
import Link from "next/link";
import { contactHref } from "@/lib/contact-reasons";

export const metadata: Metadata = completePageMetadata(
  {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
  title: {
    absolute: "Kristen Aing | Cybersecurity Sales & GTM Leadership",
  },
  description: homePage.metaDescription,
},
  "/",
);

export default function Home() {
  const sideQuest = directoryProjects.find((project) => project.slug === "detector-coverage-atlas",
  );
  if (!sideQuest) {
    throw new Error("Missing detector-coverage-atlas");
  }

  return (
    <PageMain>
      <section
        aria-labelledby="home-title"
        className="editorial-dark -mx-5 grid min-w-0 items-center gap-8 px-5 py-12 sm:-mx-8 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.45fr)_minmax(13rem,0.55fr)] lg:gap-12 lg:py-20"
      >
        <div className="min-w-0">
          <p className="editorial-eyebrow text-surface-dark-accent">{homePage.eyebrow}</p>
          <h1 id="home-title" className="editorial-title mt-5 max-w-[15ch]">
            {homePage.headline}
            <span className="mt-2 block italic text-surface-dark-accent">{homePage.headlineAccent}</span>
          </h1>
          <p className="mt-5 max-w-[38rem] text-base font-medium leading-7 sm:text-lg sm:leading-8">
            <KeepPhrases text={homePage.philosophy} />
          </p>
          <p className="editorial-subtle mt-3 max-w-[38rem] text-base leading-7">
            {homePage.body}
          </p>
          <p className="editorial-subtle mt-3 max-w-[38rem] text-sm leading-6">
            Open to Strategic Enterprise AE, Founding AE / GTM Lead and Head of Sales roles.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
            <Link
              href="/work"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground hover:bg-foreground"
            >
              Explore Work {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
            <Link
              href="/experience"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#D4CEC4] px-5 py-3 text-center text-sm font-semibold text-[#F3EFE6] hover:bg-white/10"
            >
              View Experience {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[10rem] sm:max-w-[15rem] lg:max-w-[19rem]">
          <CelestialFrame>
            <BrandAvatar variant="leader" portrait={homeBrandAvatarPortrait} />
          </CelestialFrame>
          <p className="editorial-subtle mt-3 text-center text-xs leading-5">{homePage.caption}</p>
        </div>
      </section>

      <section aria-labelledby="selected-work-title" className="section-enter border-b border-border py-10 sm:py-12">
        <h2 id="selected-work-title" className="editorial-section-title">From the field</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article aria-labelledby="experience-title" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 id="experience-title" className="font-display text-xl">Winning a manufacturing customer</h3>
            <p className="mt-3 text-base leading-7 text-muted">
              At Truffle Security, I worked with a manufacturer’s security, R&amp;D and engineering teams.
              They signed with us in three to six months and later expanded.
            </p>
            <Link href="/work#enterprise-sales" className="editorial-link mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline">
              Read the deal story <ArrowRight size={16} className="ml-2 size-4 shrink-0" />
            </Link>
          </article>
          <article aria-labelledby="leadership-title" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 id="leadership-title" className="font-display text-xl">Playbooks the team used</h3>
            <p className="mt-3 text-base leading-7 text-muted">
              Rapid7’s portfolio team used the threat intelligence playbooks I wrote.
              At Truffle Security, I turned recurring buyer questions into discovery and evaluation guides our sales team adopted.
            </p>
            <Link href="/work#gtm-strategy" className="editorial-link mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline">
              See the playbooks in practice <ArrowRight size={16} className="ml-2 size-4 shrink-0" />
            </Link>
          </article>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <Link href="/work#people-leadership" className="editorial-link inline-flex min-h-11 items-center text-sm font-semibold text-accent underline">
            See how I coach sellers
          </Link>
          <Link href="/field-notes/build-the-motion" className="editorial-link inline-flex min-h-11 items-center text-sm font-semibold text-accent underline">
            How I’d choose the first sales hire
          </Link>
        </div>
      </section>

      <EditorialBento eyebrow="Beyond the case studies" title="How I think and what I build." />

      <section aria-labelledby="build-title" className="section-enter border-b border-border py-10 sm:py-12">
        <p className="editorial-eyebrow text-accent">A side quest</p>
        <div className="mt-3 max-w-2xl">
          <p className="editorial-eyebrow text-muted">{statusCopy[sideQuest.status]}</p>
          <h2 id="build-title" className="mt-2 font-display text-2xl leading-tight">
            {sideQuest.title}
          </h2>
          <p className="mt-3 text-base leading-7">{sideQuest.summary}</p>
          <Marginalia>A personal build, not employer work. See the walkthrough for its scope and limitations.</Marginalia>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            <Link
              href={sideQuest.caseStudyUrl}
              className="editorial-link inline-flex min-h-11 items-center text-sm font-semibold text-accent underline"
            >
              Read the sample {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
            <Link
              href="/side-quests"
              className="editorial-link inline-flex min-h-11 items-center text-sm font-semibold text-accent underline"
            >
              All Side Quests {" "}
              <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="close-title" className="section-enter py-14 sm:py-20">
        <p className="editorial-eyebrow text-accent">A note</p>
        <h2 id="close-title" className="editorial-quotation mt-4 max-w-[24ch]">
          Let’s talk about the role.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted">
          If you’re building a sales team, I’d like to hear who you’re selling to and what you need your next hire to own.
        </p>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          Away from work, you’ll find me traveling, discovering new electronic music, or
          working on a car or a DIY project.
        </p>
        <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
          <Link
            href={contactHref("role")}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground hover:bg-foreground"
          >
            Get in touch {" "}
            <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
          </Link>
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 min-[420px]:px-1"
          >
            About Me
          </Link>
        </div>
      </section>
    </PageMain>
  );
}
