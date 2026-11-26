import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word to erase from the dictionary forever: "queue" — four of its
// five letters stand in line doing nothing, silent. The word is its own joke.
const entry = "queue";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 77 characters,
// not only white space.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 77 || entry.trim() === "") {
  throw new Error(
    `entry fails gate: must be 1-77 chars, not only whitespace (got ${charCount} chars)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
