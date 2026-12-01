// One Funny Line: An AI Agent's Week.
// main.ts writes one funny line (159 characters) summing up an AI agent's
// whole week — Monday to Friday, one escalation a day — to /output/entry.txt.
// Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Monday I filed 12,000 emails. Tuesday I apologized to the printer. Wednesday it apologized back. Thursday I got promoted. Friday HR fired me for hallucinating.";

const MAX_CHARS = 160;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
