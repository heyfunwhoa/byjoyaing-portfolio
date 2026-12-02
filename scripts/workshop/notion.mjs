// Local-only adapter. HTTP methods and destinations are fixed here.
export function notionReadClient(token, fetcher = fetch) {
  if (!token)
    throw new Error("A Notion read-only integration token is required.");
  const headers = {
    Authorization: `Bearer ${token}`,
    "Notion-Version": "2025-09-03",
  };

  return async function get(path) {
    const response = await fetcher(`https://api.notion.com/v1/${path}`, {
      headers,
      method: "GET",
      redirect: "error",
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok)
      throw new Error(`Notion read failed (HTTP ${response.status}).`);
    return response.json();
  };
}

export async function readNotionPage(id, token, fetcher = fetch) {
  if (!/^[a-f0-9]{32}$/i.test(id.replaceAll("-", ""))) {
    throw new Error("A Notion page ID is required.");
  }
  const get = notionReadClient(token, fetcher);
  const page = await get(`pages/${id}`);
  const blocks = [];
  const visited = new Set();

  async function children(parent) {
    const cursors = new Set();
    let cursor;
    do {
      const suffix = cursor
        ? `&start_cursor=${encodeURIComponent(cursor)}`
        : "";
      const result = await get(
        `blocks/${parent}/children?page_size=100${suffix}`,
      );
      for (const block of result.results) {
        if (visited.has(block.id)) continue;
        visited.add(block.id);
        const richText = block[block.type]?.rich_text ?? [];
        const text = richText.map((fragment) => fragment.plain_text).join("");
        const links = richText.flatMap((fragment) =>
          fragment.href ? [fragment.href] : [],
        );
        const attachment = [
          "image",
          "file",
          "pdf",
          "video",
          "audio",
          "embed",
          "bookmark",
        ].includes(block.type)
          ? block[block.type]
          : undefined;
        blocks.push({
          id: block.id,
          text,
          links,
          ...(attachment && { attachment }),
        });
        // Child pages and databases are separate source records selected by the operator.
        if (
          block.has_children &&
          !["child_page", "child_database"].includes(block.type)
        ) {
          await children(block.id);
        }
      }
      cursor = result.has_more ? result.next_cursor : undefined;
      if (result.has_more && (!cursor || cursors.has(cursor))) {
        throw new Error("Notion returned an incomplete block traversal.");
      }
      cursors.add(cursor);
    } while (cursor);
  }

  await children(id);
  return {
    id: page.id,
    revision: page.last_edited_time,
    blocks,
    properties: page.properties ?? {},
  };
}
