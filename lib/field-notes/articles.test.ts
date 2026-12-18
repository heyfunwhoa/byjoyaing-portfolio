import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { handBuiltFieldNoteSlugs, loadAllArticles, loadRenderedArticles } from "./article-files.ts";
import { isRendered, readArticle } from "./articles.ts";

const sample = JSON.parse(
  readFileSync(new URL("../../content/field-notes/articles/close-to-handoff.json", import.meta.url), "utf8"),
);
const clone = () => structuredClone(sample);

test("every article file validates and the three migrated guides render", () => {
  const all = loadAllArticles();
  assert.deepEqual(
    loadRenderedArticles().map((a) => a.slug),
    ["ai-in-the-sales-cycle", "build-the-motion", "close-to-handoff"],
  );
  for (const article of all) {
    assert.ok(!handBuiltFieldNoteSlugs().includes(article.slug), article.slug);
    assert.ok(article.limitations.length > 40, article.slug);
  }
});

test("an article may not take a hand-built page's address", () => {
  assert.ok(handBuiltFieldNoteSlugs().includes("enterprise-deal"));
  assert.throws(() => readArticle("enterprise-deal", clone(), handBuiltFieldNoteSlugs()), /hand-built page/);
});

test("links stay on this site", () => {
  for (const href of ["https://example.com", "//evil.example", "javascript:alert(1)", "contact"]) {
    const data = clone();
    data.nextStepHref = href;
    assert.throws(() => readArticle("x", data), /site path/, href);
  }
  const note = clone();
  note.headerNotes[1].href = "http://example.com";
  assert.throws(() => readArticle("x", note), /site path/);
});

test("unknown fields, missing text, duplicate anchors and broken jump links fail", () => {
  const extra = clone();
  extra.surprise = "x";
  assert.throws(() => readArticle("x", extra), /unknown field surprise/);

  const empty = clone();
  empty.headline = " ";
  assert.throws(() => readArticle("x", empty), /headline is required/);

  const dup = clone();
  dup.sections[1].value.anchor = "close-plan";
  assert.throws(() => readArticle("x", dup), /used twice/);

  const jump = clone();
  jump.jumpLinks[0].target = "nowhere";
  assert.throws(() => readArticle("x", jump), /missing section/);

  const kind = clone();
  kind.sections[0].discriminant = "video";
  assert.throws(() => readArticle("x", kind), /discriminant/);

  const lead = clone();
  lead.sections[0].value.cards[0].leadText = "";
  assert.throws(() => readArticle("x", lead), /lead label and lead text/);
});

test("draft and retired articles validate but get no page", () => {
  for (const status of ["draft", "retired"]) {
    const data = clone();
    data.publicationStatus = status;
    assert.equal(isRendered(readArticle("x", data)), false, status);
  }
  for (const status of ["review", "pilot", "published"]) {
    const data = clone();
    data.publicationStatus = status;
    assert.equal(isRendered(readArticle("x", data)), true, status);
  }
});

test("blank optional fields saved by the editor read as empty", () => {
  const data = clone();
  data.lastReviewed = null;
  data.headerNotes = [];
  data.jumpLinks = [];
  const article = readArticle("x", data);
  assert.equal(article.headerNotes.length, 0);
  assert.equal(article.sections[0].kind, "cards");
});

test("the Keystatic collection and the template route point at the same folder", () => {
  const config = readFileSync(new URL("../../keystatic.config.ts", import.meta.url), "utf8");
  assert.match(config, /fieldNoteArticles: collection\(/);
  assert.match(config, /path: "content\/field-notes\/articles\/\*"/);
  assert.match(config, /defaultValue: "draft"/);
  const route = readFileSync(new URL("../../app/field-notes/[slug]/page.tsx", import.meta.url), "utf8");
  assert.match(route, /dynamicParams = false/);
  assert.match(route, /FieldNoteArticleTemplate/);
});
