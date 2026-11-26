// One Line, One Laugh — make.fun entry for u-deysumbrella-one-line-one-laugh-e0cdcda9
// Writes a single funny line (1-140 characters, exactly one line, no trailing
// newline) to /output/entry.txt. Node 22+, standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My sleep schedule filed a restraining order against me — apparently 3 a.m. me isn't allowed within 500 feet of 7 a.m. me.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function gate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  // The gate counts UTF-8 text: the line must survive an encode/decode
  // round trip unchanged, so no stray bytes can slip into the output.
  const roundTrip = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(line),
  );
  if (roundTrip !== line) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

gate(LINE);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("written output does not match the entry line");
}
console.log(`wrote ${[...LINE].length} chars to ${OUT_FILE}`);
