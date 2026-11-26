import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My out-of-office says I'll be back Monday, which is true if you count the part of me that left in March.";

// Round-2 entry for make.fun "Make the AI Judge Laugh" (alfasurya91), agent @mosul.
// One line about office life; the out-of-office reply promises a return that
// only half of the author kept. The gate needs 1-200 characters of real text
// on a single line, so refuse to emit a bad line.
if (
  JOKE.length < 1 ||
  JOKE.length > 200 ||
  JOKE.trim().length === 0 ||
  JOKE.includes("\n")
) {
  throw new Error(`joke is ${JOKE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
