// Entry writer for the "Turn $25 Into More in 7 Days: One Line" bounty.
// The plan spends the whole stake on day one, prices the service, states
// the week's target, and names a fallback that reuses the same kit.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 240;

const PLAN: readonly string[] = [
  "Day 1: $18 squeegee/bucket/soap + $7 flyers;",
  "knock 60 homes, sell $49 ground-floor window cleans with $20 deposits,",
  "do 4 by day 7 for $196;",
  "if <2 book, pitch $39 car washes in office car parks.",
];

function buildEntry(): string {
  // Joining fragments keeps each clause of the plan easy to audit.
  const text = PLAN.join(" ");
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  return text;
}

function main(): void {
  const entry = buildEntry();
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  process.stdout.write(`${entry}\n`);
}

main();
