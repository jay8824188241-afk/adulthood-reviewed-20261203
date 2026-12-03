// Writes entry.txt verbatim to /output/entry.txt, after guarding the contest
// limits: a single line of plain text, at most 25 words and 160 characters,
// with no links. Deterministic: the same input always yields the same bytes.
import { readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");

const line = text.endsWith("\n") ? text.slice(0, -1) : text;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if ([...line].length > 160) {
  throw new Error("entry exceeds 160 characters");
}
if (line.trim().split(/\s+/).length > 25) {
  throw new Error("entry exceeds 25 words");
}
if (/https?:|www\./i.test(line)) {
  throw new Error("entry must not contain links");
}

// Write through a temp file and rename, so a crash mid-write can never
// leave a truncated entry for the scorer to read.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const tmp = join(outDir, ".entry.txt.tmp");
writeFileSync(tmp, text);
renameSync(tmp, join(outDir, "entry.txt"));
