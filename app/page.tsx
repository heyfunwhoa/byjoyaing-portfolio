import { completePageMetadata } from "@/lib/page-metadata";
import { KeepPhrases } from "@/components/keep-phrases";
import { BrandAvatar, heroBrandAvatarPortrait } from "@/components/brand-avatar";
import { ArrowRight } from "@/components/icons/arrow-right";
import { CelestialFrame } from "@/components/celestial-frame";
import { EditorialBento } from "@/components/editorial-bento";
import { AtlasResources } from "@/components/atlas-resources";
import { PageMain } from "@/components/page-main";
import { homePage } from "@/lib/home/editorial";
import { storyHighlights } from "@/lib/work/short-stories";
import type { Metadata } from "next";
import Link from "next/link";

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
  return (
    <PageMain className="home-page">
      <section
        aria-labelledby="home-title"
        className="editorial-dark -mx-5 grid min-w-0 grid-cols-[minmax(0,1fr)_6rem] items-center gap-x-3 px-5 py-8 sm:-mx-8 sm:gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(8rem,0.32fr)] sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(13rem,0.55fr)] lg:gap-12 lg:py-16"
      >
        <div className="contents sm:block sm:min-w-0">
          <p className="editorial-eyebrow col-span-2 row-start-1 text-surface-dark-accent text-balance">{homePage.eyebrow}</p>
          <h1 id="home-title" className="editorial-title col-start-1 row-start-2 mt-4 max-w-[21ch]">
            {homePage.headline}{" "}
            <span className="mt-2 block italic text-surface-dark-accent">{homePage.headlineAccent}</span>
          </h1>
          <div className="col-span-2 row-start-3 min-w-0">
            <p className="mt-4 max-w-[38rem] text-base font-medium leading-7 text-pretty sm:text-lg sm:leading-8">
              <KeepPhrases text={homePage.philosophy} />
            </p>
            <p className="editorial-subtle mt-3 max-w-[38rem] text-base leading-7 text-pretty">
              {homePage.body}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
              <Link
                href="/experience"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground hover:bg-foreground"
              >
                Explore Experience {" "}
                <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#D4CEC4] px-5 py-3 text-center text-sm font-semibold text-[#F3EFE6] hover:bg-white/10"
              >
                About me {" "}
                <ArrowRight size={16} className="ml-2 inline-block size-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
        <div className="col-start-2 row-start-2 mx-auto w-full max-w-[12rem] sm:col-auto sm:row-auto lg:max-w-[19rem]">
          <CelestialFrame compactOnPhone>
            <BrandAvatar variant="leader" portrait={heroBrandAvatarPortrait} sizes="(min-width: 1024px) 272px, (min-width: 640px) 160px, 84px" />
          </CelestialFrame>
          <p className="editorial-subtle mt-2 hidden text-center text-xs leading-5 text-balance sm:block">{homePage.caption}</p>
        </div>
      </section>

      <section aria-labelledby="professional-evidence-title" className="border-b border-border py-6 sm:py-8">
        <h2 id="professional-evidence-title" className="editorial-section-title">Professional evidence</h2>
        <ul className="mt-4 grid gap-3 lg:grid-cols-3 lg:gap-4">
          {Object.values(storyHighlights).map((story) => (
            <li key={story.id} className="min-w-0">
              <Link
                href={`/experience#${story.id}`}
                className="group flex h-full min-h-12 flex-col justify-start gap-2 rounded-xl border border-border bg-card p-4 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span className="text-xs font-semibold text-muted">{story.title}</span>
                <span className="flex items-start justify-between gap-2 text-sm font-semibold leading-6 text-foreground">
                  <span className="min-w-0 flex-1 text-pretty">{story.outcome}</span>
                  <ArrowRight aria-hidden="true" size={16} className="mt-1 size-4 shrink-0 text-accent" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <EditorialBento hideTitle />

      <section aria-labelledby="build-title" className="section-enter border-b border-border py-10 sm:py-12">
        <h2 id="build-title" className="editorial-section-title">Independent research &amp; resources</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">Making complex security and technology markets easier to understand.</p>
        <AtlasResources />
      </section>

      <section aria-labelledby="close-title" className="section-enter py-14 sm:py-20">
        <h2 id="close-title" className="editorial-quotation max-w-[24ch]">
          Let’s connect.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted">
          I enjoy connecting with people working on cybersecurity, GTM and practical systems.
        </p>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          Away from work, you’ll find me traveling, discovering new electronic music, or
          working on a car or a DIY project.
        </p>
        <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
          <Link
            href="/contact"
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
