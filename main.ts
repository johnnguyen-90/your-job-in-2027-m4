// Your Job in 2027: The Sharpest Line — entry for make.fun (station M4)
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1-140 characters, a single line, not only whitespace.
// v2 (2026-12-06): v1 scored round 1 1363/1927 — outside the top-500 final
// heat, so this line is a sharper rewrite, not a polish: the copywriter's
// job becomes translating the client's oldest cliché into a prompt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027, junior copywriters won't write ads — they'll prompt the AI, then translate 'make the logo bigger' into a prompt.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

// The line is one sentence by design: a specific job (junior copywriters),
// what AI does to it (they prompt instead of writing), and one insider twist
// ('make the logo bigger' — the client's oldest demand — becomes the job
// itself: translating client-speak into a prompt). One joke, no second beat.
const ENTRY_CHARS = [...ENTRY].length;

// Authored verification step: re-read the written file and validate it
// against the competition gate before reporting success.
function verifyEntry(path: string): void {
  const text = readFileSync(path, "utf8");
  if (text !== ENTRY) {
    throw new Error("entry.txt does not match the intended entry text");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry length ${chars} is outside the 1-140 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, ENTRY, "utf8");
  verifyEntry(path);
  if (ENTRY_CHARS !== 121) {
    throw new Error(`unexpected entry length: ${ENTRY_CHARS}`);
  }
}

main();
