import { writeFile } from "node:fs/promises";
import { outsideCheckout, readPrivate } from "../workshop/private-path.mjs";
import type { Garage } from "./model.ts";
import { readGarageRows } from "./notion.ts";
import { planGarage } from "./planner.ts";

type Input = Garage & {
  notion?: {
    services: Parameters<typeof readGarageRows>[0];
    tasks: Parameters<typeof readGarageRows>[1];
  };
};

async function run() {
  const [inputPath, outputPath, ...other] = process.argv.slice(2);
  if (!inputPath || !outputPath || other.length)
    throw new Error("Usage: cli.ts INPUT REPORT");
  const destination = await outsideCheckout(outputPath);
  const input: Input = await readPrivate(inputPath);
  const rows = input.notion
    ? await readGarageRows(
        input.notion.services,
        input.notion.tasks,
        process.env.WORKSHOP_NOTION_TOKEN ?? "",
      )
    : { services: [], tasks: [] };
  const result = planGarage({
    ...input,
    services: [...input.services, ...rows.services],
    tasks: [...input.tasks, ...rows.tasks],
  });
  await writeFile(destination, JSON.stringify(result, null, 2) + "\n", {
    flag: "wx",
    mode: 0o600,
  });
  console.log("Private garage report saved.");
}

try {
  await run();
} catch {
  console.error(
    "Garage planning failed. Check private file locations, required fields, and Notion access.",
  );
  process.exitCode = 1;
}
