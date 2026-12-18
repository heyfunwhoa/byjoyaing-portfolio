import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { isRendered, readArticle, type FieldNoteArticle } from "./articles.ts";

/** Build-time only: the article route is fully static (dynamicParams = false). */
const root = process.cwd();
const articleDir = join(root, "content", "field-notes", "articles");
const routeDir = join(root, "app", "field-notes");

/** Hand-built Field Notes pages. An article may not take one of these addresses. */
export function handBuiltFieldNoteSlugs(): string[] {
  return readdirSync(routeDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("["))
    .map((entry) => entry.name);
}

/** Every article file, validated. Throws on the first invalid file so the build stops. */
export function loadAllArticles(): FieldNoteArticle[] {
  const reserved = handBuiltFieldNoteSlugs();
  return readdirSync(articleDir)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) =>
      readArticle(
        name.slice(0, -".json".length),
        JSON.parse(readFileSync(join(articleDir, name), "utf8")),
        reserved,
      ),
    );
}

/** Articles that get a page: everything except draft and retired. */
export function loadRenderedArticles(): FieldNoteArticle[] {
  return loadAllArticles().filter(isRendered);
}
