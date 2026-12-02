import { createHash } from "node:crypto";
import {
  mkdir,
  readFile,
  realpath,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readNotionPage } from "./notion.mjs";
import {
  approveDraft,
  digest,
  prepareDraft,
  renderMarkdown,
} from "./pipeline.mjs";

const repository = fileURLToPath(new URL("../../", import.meta.url));
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

async function outsideCheckout(candidate) {
  const absolute = path.resolve(candidate);
  const parent = await realpath(path.dirname(absolute));
  for (let directory = parent; ; directory = path.dirname(directory)) {
    const git = await stat(path.join(directory, ".git")).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    });
    const gitHead = git?.isDirectory()
      ? await stat(path.join(directory, ".git", "HEAD")).catch((error) => {
          if (error.code !== "ENOENT") throw error;
        })
      : undefined;
    if (git?.isFile() || gitHead)
      throw new Error(
        "Workshop inputs and outputs belong outside Git checkouts.",
      );
    if (directory === path.dirname(directory)) break;
  }
  return path.join(parent, path.basename(absolute));
}

async function readPrivate(candidate) {
  const file = await realpath(candidate);
  return JSON.parse(await readFile(await outsideCheckout(file), "utf8"));
}

async function writeNew(candidate, content) {
  await writeFile(await outsideCheckout(candidate), json(content), {
    flag: "wx",
    mode: 0o600,
  });
}

async function exportPackage(bundle, destination) {
  const parent = await outsideCheckout(path.join(destination, "placeholder"));
  const dir = path.join(
    path.dirname(parent),
    `${bundle.packageId}-v${bundle.version}`,
  );
  const files = new Map();
  files.set("package.json", json(bundle));
  files.set(
    "keystatic/workshop-evidence/" + bundle.packageId + ".json",
    json({
      title: bundle.packageId,
      schemaVersion: bundle.schemaVersion,
      version: bundle.version,
      claims: bundle.claims.map(({ reference, ...claim }) => ({
        ...claim,
        reference: reference
          ? { discriminant: true, value: reference }
          : { discriminant: false },
      })),
    }),
  );
  for (const record of bundle.records) {
    for (const asset of record.assets) {
      const location = path.join(repository, "public", asset.path);
      const actual = await realpath(location);
      if (
        actual !== location ||
        hash(await readFile(actual)) !== asset.sha256
      ) {
        throw new Error(
          "An approved public asset is missing, linked, or has changed.",
        );
      }
    }
    files.set(`keystatic/workshop-articles/${record.slug}.json`, json(record));
    files.set(
      `markdown/${record.slug}.md`,
      renderMarkdown(
        record,
        bundle.claims.filter(({ id }) => record.claimIds.includes(id)),
      ),
    );
  }
  const manifest = [...files].map(([file, contents]) => ({
    file,
    sha256: hash(contents),
  }));
  files.set("manifest.json", json({ schemaVersion: 1, files: manifest }));

  // A version is immutable. Clean up a failed write without disturbing an existing version.
  await mkdir(dir, { mode: 0o700 });
  try {
    for (const [file, contents] of files) {
      const target = path.join(dir, file);
      await mkdir(path.dirname(target), { recursive: true, mode: 0o700 });
      await writeFile(target, contents, { flag: "wx", mode: 0o600 });
    }
  } catch (error) {
    await rm(dir, { recursive: true, force: true });
    throw error;
  }
}

const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function run([command, ...args]) {
  if (command === "retrieve" && args.length === 1) {
    await outsideCheckout(args[0]);
    const source = await readNotionPage(
      process.env.WORKSHOP_NOTION_PAGE_ID ?? "",
      process.env.WORKSHOP_NOTION_TOKEN,
    );
    await writeNew(args[0], source);
    console.log("Private Notion snapshot saved.");
  } else if (command === "draft" && args.length === 3) {
    const draft = prepareDraft(
      await readPrivate(args[0]),
      await readPrivate(args[1]),
    );
    await writeNew(args[2], { ...draft, reviewDigest: digest(draft) });
    console.log(
      `Prepared ${draft.records.length} draft records. Collapsed ${draft.duplicates.length} duplicates.`,
    );
  } else if (command === "export" && args.length === 4) {
    const draft = prepareDraft(
      await readPrivate(args[0]),
      await readPrivate(args[1]),
    );
    await exportPackage(
      approveDraft(draft, await readPrivate(args[2])),
      args[3],
    );
    console.log("Versioned public-safe artifacts prepared for manual import.");
  } else {
    throw new Error(
      "Usage: retrieve SNAPSHOT | draft SNAPSHOT BRIEF DRAFT | export SNAPSHOT BRIEF APPROVAL OUT_DIR",
    );
  }
}

try {
  await run(process.argv.slice(2));
} catch (error) {
  // Standard validation messages are safe. System/network errors may include private filenames.
  console.error(
    error.constructor === Error && !error.code
      ? error.message
      : "Workshop operation failed. Check inputs and access.",
  );
  process.exitCode = 1;
}
