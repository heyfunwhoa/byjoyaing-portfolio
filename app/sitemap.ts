import { publicSiteOrigin } from "@/lib/site-origin";
import { capabilityViews } from "@/lib/capabilities";
import { indexableStaticPaths } from "@/lib/indexing";
import { loadRenderedArticles } from "@/lib/field-notes/article-files";
import { loadPublishedNotes } from "@/lib/field-notes/note-files";
import { projects } from "@/lib/portfolio";
import { isListedProject } from "@/lib/portfolio-registry";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([
    ...indexableStaticPaths,
    // Field Notes articles from the template; existing ones are already listed above.
    ...loadRenderedArticles().map((article) => `/field-notes/${article.slug}`),
    ...loadPublishedNotes().map((note) => `/field-notes/${note.slug}`),
    ...capabilityViews.map((view) => `/capabilities/${view.slug}`),
    ...projects.filter((project) => isListedProject(project.slug)).map((project) => `/work/${project.slug}`),
  ]);
  return [...paths].map((path) => ({
    url: new URL(path, publicSiteOrigin).href,
  }));
}
