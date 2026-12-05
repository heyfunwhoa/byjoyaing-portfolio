import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

// The notebook is a standalone document. Its form runs entirely in the browser.
export async function GET() {
  const notebook = await readFile(
    path.join(process.cwd(), "app/field-notes/discovery-notebook/notebook.html"),
    "utf8",
  );
  return new Response(notebook, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Referrer-Policy": "no-referrer" },
  });
}
