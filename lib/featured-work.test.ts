import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { featuredSideQuestSlides, featuredWorkSlides } from "./featured-work.ts";
import { kindBySlug } from "./portfolio-kind.ts";
import { publicStories } from "./public-stories.ts";
import { storyHighlights } from "./work/short-stories.ts";

const forbidden = [/\$/, /Head of Sales/i, /Joy Index/i, /\d{3}[-. ]\d{3}[-. ]\d{4}/];

test("featured Work slides are employer stories only", () => {
  const slides = featuredWorkSlides();
  assert.ok(slides.length >= 3);
  assert.deepEqual(
    slides.slice(0, 3).map((slide) => slide.id),
    publicStories.map((story) => story.id),
  );
  assert.equal(slides[0].href, "/experience#enterprise-sales");
  for (const slide of slides) {
    assert.equal(slide.collection, "Work");
    assert.equal(slide.source, "employer");
    assert.equal(slide.href.startsWith("/side-quests"), false);
    assert.ok(slide.summary.trim().length > 20);
    for (const pattern of forbidden) assert.doesNotMatch(`${slide.title} ${slide.summary}`, pattern);
  }
});

test("Side Quest slides stay on /side-quests and are not mixed into Work", () => {
  const quests = featuredSideQuestSlides();
  assert.ok(quests.length >= 3);
  for (const slide of quests) {
    assert.equal(slide.collection, "Projects");
    assert.equal(slide.source, "independent");
    assert.ok(slide.status);
    const slug = slide.href.replace("/work/", "");
    assert.equal(kindBySlug[slug], "side-quest");
  }
  const workIds = new Set(featuredWorkSlides().map((slide) => slide.id));
  for (const slide of quests) assert.equal(workIds.has(slide.id), false);
});

test("independent builds stay side quests", () => {
  assert.equal(kindBySlug["account-intelligence"], "side-quest");
  assert.equal(kindBySlug["detector-coverage-atlas"], "side-quest");
});

test("source guard: Work uses the bento explorer, homepage omits it, and lab carousel has no autoplay", () => {
  // Work merged into Experience (Dec 2026); the stories live in the shared Selected work section.
  const work = readFileSync(new URL("../components/editorial/selected-work.tsx", import.meta.url), "utf8");
  assert.match(work, /<WorkExplorer/);
  const explorer = readFileSync(new URL("../components/work-explorer.tsx", import.meta.url), "utf8");
  // Professional evidence stays professional: no independent builds.
  assert.doesNotMatch(work, /account-intelligence|detector-coverage-atlas/);
  assert.doesNotMatch(work, /Account Workshop|publisher documentation|corrected source/);
  assert.match(explorer, /Object.entries\(storyHighlights\)/);
  assert.deepEqual(Object.values(storyHighlights).map((story) => story.id), ["enterprise-sales", "people-leadership", "gtm-strategy"]);
  const carousel = readFileSync(new URL("../components/featured-work-carousel.tsx", import.meta.url), "utf8");
  assert.match(carousel, /@\/components\/ui\/carousel/);
  assert.match(readFileSync(new URL("../components/ui/carousel.tsx", import.meta.url), "utf8"), /aria-roledescription="carousel"/);
  assert.doesNotMatch(carousel, /Autoplay|autoplay|loop:\s*true/);
  assert.match(carousel, /prefers-reduced-motion/);
  assert.match(carousel, /basis-full pl-4 md:basis-1\/2 lg:basis-1\/3/);
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(home, /FeaturedWorkCarousel|featured-work-carousel/);
  assert.doesNotMatch(work, /FeaturedSideQuestStrip|featured-side-quest-strip/);
});

test("source guard: Side Quests mounts a snap strip, not Embla", () => {
  const quests = readFileSync(new URL("../app/side-quests/page.tsx", import.meta.url), "utf8");
  assert.match(quests, /<AtlasResources/);
  assert.doesNotMatch(quests, /featuredSideQuestSlides\(\)/);
  assert.match(quests, /<OrbitStudyIllustration variant="side-quests" \/>/);
  assert.doesNotMatch(quests, /FeaturedWorkCarousel|@\/components\/ui\/carousel|embla-carousel-react/);
  const strip = readFileSync(new URL("../components/featured-side-quest-strip.tsx", import.meta.url), "utf8");
  assert.match(strip, /snap-x snap-mandatory/);
  assert.match(strip, /bg-surface-sage/);
  assert.match(strip, /projectAction/);
  assert.doesNotMatch(strip, /ProjectStatusPill/);
  assert.match(strip, /aria-label="Featured builds"/);
  assert.match(strip, /Previous featured build/);
  assert.match(strip, /Next featured build/);
  assert.match(strip, /Problem:/);
  assert.doesNotMatch(strip, /Contribution:|Intended value:|Filter featured builds/);
  assert.match(strip, /prefers-reduced-motion/);
  assert.doesNotMatch(strip, /@\/components\/ui\/carousel|embla-carousel-react|data-slot="carousel-previous"|ProjectStatusPill/);
});

test("featured Side Quests are live independent builds, not paused ones", () => {
  const slides = featuredSideQuestSlides();
  assert.deepEqual(
    slides.map((slide) => slide.id),
    ["account-intelligence", "detector-coverage-atlas", "a-keys-day"],
  );
});
