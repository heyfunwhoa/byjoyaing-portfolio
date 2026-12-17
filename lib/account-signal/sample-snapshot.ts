import { readFileSync } from "node:fs";
import path from "node:path";
import type { PublicSnapshot } from "./types.ts";

/**
 * Synthetic sample snapshot for the research pipeline. "Acme Security" is a made-up company on
 * the reserved example.com domain, so the example never points at a real company.
 */
export const SAMPLE_SOURCE_URL = "https://docs.example.com/getting-started/what-is-acme-security/";

export const SAMPLE_RETRIEVED_AT = "2026-12-12T00:00:00.000Z";

export const SAMPLE_PROVENANCE =
  "Synthetic page written for this example. Acme Security is not a real company. The content hash is of this saved file.";

export function loadSampleSnapshot(): PublicSnapshot {
  const body = readFileSync(
    path.join(process.cwd(), "lib/account-signal/fixtures/sample-company-what-is.html"),
    "utf8",
  );
  return {
    url: SAMPLE_SOURCE_URL,
    retrievedAt: SAMPLE_RETRIEVED_AT,
    body,
    provenanceNote: SAMPLE_PROVENANCE,
  };
}
