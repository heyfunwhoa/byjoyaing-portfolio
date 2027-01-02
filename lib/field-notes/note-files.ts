import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { handBuiltFieldNoteSlugs, loadAllArticles } from "./article-files.ts";
import { readNote, type FieldNote } from "./notes.ts";

/** Build-time only, like article-files.ts. The folder is absent until the first note is written. */
const noteDir = join(process.cwd(), "content", "field-notes", "notes");

/** Every note file, validated. Throws on the first invalid file so the build stops. */
export function loadAllNotes(): FieldNote[] {
  if (!existsSync(noteDir)) return [];
  const taken = [...handBuiltFieldNoteSlugs(), ...loadAllArticles().map((article) => article.slug)];
  return readdirSync(noteDir)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => readNote(name.slice(0, -".json".length), JSON.parse(readFileSync(join(noteDir, name), "utf8")), taken));
}

export const loadPublishedNotes = (): FieldNote[] => loadAllNotes().filter((note) => note.status === "published");
