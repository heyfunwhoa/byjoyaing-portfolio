import { readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";

export async function outsideCheckout(candidate) {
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

export async function readPrivate(candidate) {
  const file = await realpath(candidate);
  return JSON.parse(await readFile(await outsideCheckout(file), "utf8"));
}
