// Self-Incriminating Bug Lines — one-line entry for make.fun.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sets it to /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const line =
  "Bug: app deleted all 4,000 photos right after I tapped 'Delete all 4,000 photos', confirmed twice, typed DELETE, and emptied Trash — very suspicious timing";

if (line.length === 0 || line.length > LIMIT || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-${LIMIT} characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
console.log(line);
