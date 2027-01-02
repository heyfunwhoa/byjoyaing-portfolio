import { expect, test } from "@playwright/test";
import { existsSync, readdirSync, readFileSync, rmSync } from "node:fs";

// Writes one note through the editor, checks draft and published behavior, then deletes it.
test("write a short note as a draft, publish it, and see it lead Field Notes", async ({ page, context }) => {
  const dir = "content/field-notes/notes";
  const slug = "local-editor-check";
  const path = `${dir}/${slug}.json`;
  const read = () => JSON.parse(readFileSync(path, "utf8"));
  expect(existsSync(path)).toBe(false);
  try {
    // Create does nothing until the editor has read the worktree.
    const tree = page.waitForResponse((response) => response.url().endsWith("/api/keystatic/tree"));
    await page.goto("/keystatic/collection/fieldNoteNotes/create");
    await tree;
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Local editor check");
    await expect(page.getByRole("textbox", { name: "Page address (/field-notes/…)" })).toHaveValue(slug);
    await page.getByRole("textbox", { name: "One line" }).fill("A fictional note for this test.");
    await page.getByRole("textbox", { name: "Your note" }).fill("First paragraph.\n\nSecond paragraph.");
    await page.getByRole("button", { name: "Create", exact: true }).click();
    await expect.poll(() => existsSync(path)).toBe(true);
    expect(read()).toMatchObject({ title: "Local editor check", topic: "Selling", status: "draft" });
    expect(read().date).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    const reader = await context.newPage();
    expect((await reader.goto(`/field-notes/${slug}`))?.status()).toBe(404);
    await reader.goto("/field-notes");
    await expect(reader.locator("#notes-from-the-field")).not.toContainText("Local editor check");

    await page.goto(`/keystatic/collection/fieldNoteNotes/item/${slug}`);
    await page.getByRole("button", { name: /Status/ }).click();
    await page.getByRole("option", { name: "published" }).click();
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect.poll(() => read().status).toBe("published");

    await reader.goto("/field-notes");
    const latest = reader.locator("#notes-from-the-field").getByRole("article");
    await expect(latest.getByRole("link", { name: "Local editor check" })).toBeVisible();
    await expect(latest.getByRole("link")).toHaveAttribute("href", `/field-notes/${slug}`);
    // The dev server remembers the page list for a moment, so the first request can still be a 404.
    await expect.poll(async () => (await reader.goto(`/field-notes/${slug}`))?.status()).toBe(200);
    await expect(reader.getByRole("heading", { level: 1 })).toHaveText("Local editor check");
    await expect(reader.getByRole("article").getByText("Second paragraph.", { exact: true })).toBeVisible();
  } finally {
    rmSync(path, { force: true });
    if (existsSync(dir) && !readdirSync(dir).length) rmSync(dir, { recursive: true });
  }
});
