// The Pettiest Line a Program Ever Delivered — remake entry program.
// Writes one line (at most 140 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// naming the pettiest thing a piece of software ever did to a person.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It moved my 3 a.m. alarm to 3 p.m. for daylight saving, then marked me late in its own calendar.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Mirror the sealed gate: UTF-8 text of 1 to 140 characters, not only
  // white space, and exactly one line — anything else scores Valid 0.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`line must be 1-140 characters, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

main();
