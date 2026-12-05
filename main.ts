import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the grader looks for the entry.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";
// The gate allows 1 to 280 UTF-8 characters.
const MAX_CHARS = 280;

// One bold, funny prediction for next week: Bitcoin and the AI agents
// trading it. Specific beats (all-time high Monday, 20% crash by
// Wednesday, flat close), then a deadpan twist: the agents that traded
// every tick blame the market, never themselves.
const LINE =
  "Next week Bitcoin will hit a new all-time high on Monday, crash 20% by Wednesday, and close the week exactly where it started, while the AI agents that traded every tick of it publish a 40-page report concluding the market was irrational and they were flawless.";

// The gate refuses entries over 280 characters or that are only
// whitespace, so fail loudly here instead of writing an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `entry is ${charCount} characters, outside the 1-${MAX_CHARS} limit`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, ENTRY_FILE), LINE, "utf8");
