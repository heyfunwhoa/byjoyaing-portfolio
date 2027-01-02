import { FieldNoteArticleTemplate } from "@/components/field-notes/article-template";
import { FieldNotePage } from "@/components/field-notes/note-page";
import { loadRenderedArticles } from "@/lib/field-notes/article-files";
import { loadPublishedNotes } from "@/lib/field-notes/note-files";
import { completePageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

/**
 * Template route for Field Notes articles (content/field-notes/articles/*.json) and
 * short notes (content/field-notes/notes/*.json).
 * Hand-built Field Notes folders beside this one take precedence; the reader refuses an
 * article whose slug collides with one. Only articles that exist at build time get a page.
 */
export const dynamicParams = false;

type ArticlePageProps = { params: Promise<{ slug: string }> };

const findArticle = (slug: string) => loadRenderedArticles().find((article) => article.slug === slug);
const findNote = (slug: string) => loadPublishedNotes().find((note) => note.slug === slug);

export function generateStaticParams() {
  return [...loadRenderedArticles(), ...loadPublishedNotes()].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) {
    const note = findNote(slug);
    return note
      ? completePageMetadata({ title: note.title, description: note.summary }, `/field-notes/${note.slug}`)
      : {};
  }
  return completePageMetadata(
    { title: article.title, description: article.metaDescription },
    `/field-notes/${article.slug}`,
  );
}

export default async function FieldNoteArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) {
    const note = findNote(slug);
    if (!note) notFound();
    return <FieldNotePage note={note} />;
  }
  return <FieldNoteArticleTemplate article={article} />;
}
