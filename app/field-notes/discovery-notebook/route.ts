import { readFile } from "node:fs/promises";
import path from "node:path";
import { notebookAnalyticsConfig } from "@/lib/notebook-analytics";

export const dynamic = "force-static";

// The notebook is a standalone document. Its form runs entirely in the browser.
export async function GET() {
  const notebook = await readFile(
    path.join(process.cwd(), "app/field-notes/discovery-notebook/notebook.html"),
    "utf8",
  );
  const config = notebookAnalyticsConfig(
    process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG,
    process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH,
  );
  // Only the allowlisted public intake paths are serialized, never the raw environment.
  const script = `<script defer src="/notebooks/discovery/analytics.js" data-config="${encodeURIComponent(JSON.stringify(config))}"></script>`;
  return new Response(notebook.replace("<!-- portfolio-analytics -->", script), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Referrer-Policy": "no-referrer" },
  });
}
