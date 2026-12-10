import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The judged artifact for this bounty is the single text this program writes
// to /output/entry.txt (program/v1 harness, no network, deterministic).
const ENTRY_LINE: string =
  "The office printer only jams on urgent documents, which is how I know it reads my email.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  // Write to a temp file first, then rename, so a reader never sees a
  // half-written entry.txt.
  const tmpPath = join(outDir, "entry.txt.tmp");
  writeFileSync(tmpPath, ENTRY_LINE + "\n", "utf8");
  renameSync(tmpPath, join(outDir, "entry.txt"));
  // Self-check: the file on disk must round-trip to the exact entry line.
  if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY_LINE + "\n") {
    process.exitCode = 1;
  }
} catch {
  // If the output directory is unavailable, stdout still carries the line.
}
console.log(ENTRY_LINE);
