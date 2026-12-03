// Writes entry.txt verbatim to /output/entry.txt, after guarding the contest
// limits: a single line of plain text, at most 25 words and 160 characters,
// with no links. Deterministic: the same input always yields the same bytes.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
