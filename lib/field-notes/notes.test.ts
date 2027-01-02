import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { handBuiltFieldNoteSlugs } from "./article-files.ts";
import { loadAllNotes } from "./note-files.ts";
import { handBuiltNotes, listNotes, noteMonth, readingMinutes, readNote } from "./notes.ts";

const valid = {
  title: "A test note",
  date: "2027-01-15",
  topic: "Selling",
  summary: "One line.",
  body: "First paragraph.\n\nSecond paragraph.\nSame paragraph.",
  status: "published",
};

test("a note splits into paragraphs on empty lines", () => {
  const note = readNote("a-test-note", valid);
  assert.deepEqual(note.paragraphs, ["First paragraph.", "Second paragraph.\nSame paragraph."]);
  assert.equal(readingMinutes(note.paragraphs), 1);
  assert.equal(readingMinutes([Array(660).fill("word").join(" ")]), 3);
});

test("invalid notes fail instead of publishing", () => {
  const bad = (change: Record<string, unknown>, message: RegExp) =>
    assert.throws(() => readNote("a-test-note", { ...valid, ...change }), message);
  for (const key of ["title", "summary", "body"]) bad({ [key]: "  " }, new RegExp(`${key} is required`));
  bad({ date: "2027-02-30" }, /real date/);
  bad({ date: "2027-13-01" }, /real date/);
  bad({ date: null }, /real date/);
  bad({ topic: "Gossip" }, /topic must be one of/);
  bad({ status: "live" }, /status must be one of/);
  bad({ customer: "Example" }, /unknown field customer/);
  assert.throws(() => readNote("Bad Slug", valid), /lowercase/);
  assert.throws(() => readNote("rotation-audit", valid, handBuiltFieldNoteSlugs()), /already uses this address/);
});

test("the index shows published notes only, newest first", () => {
  const newest = readNote("newest", { ...valid, title: "Newest" });
  const draft = readNote("draft", { ...valid, date: "2027-02-01", status: "draft" });
  const retired = readNote("retired", { ...valid, date: "2027-02-01", status: "retired" });
  const hrefs = listNotes([draft, retired, newest]).map((note) => note.href);
  assert.deepEqual(hrefs, ["/field-notes/newest", "/field-notes/rotation-audit", "/field-notes/developer-workstations"]);
  assert.equal(noteMonth("2027-01-01"), "January 2027");
});

test("hand-built notes still have their pages and every saved note is valid", () => {
  for (const note of handBuiltNotes) {
    const file = new URL(`../../app${note.href}/page.tsx`, import.meta.url);
    assert.ok(existsSync(file), note.href);
    assert.ok(readFileSync(file, "utf8").includes(note.title), `${note.href} title drifted from the index`);
  }
  assert.doesNotThrow(() => loadAllNotes());
});
