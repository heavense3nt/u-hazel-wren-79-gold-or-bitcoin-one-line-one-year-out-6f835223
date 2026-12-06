// Entry #458 — "Gold or Bitcoin: One Line, One Year Out" (make.fun).
//
// One line, written from live prices checked on 6 Dec 2026: Bitcoin had just
// fallen about 27% in a week to a $40,833 low, its lowest since January 2024,
// while gold rose to about $3,795/oz; central banks bought a record 321 tonnes
// of gold in Q3 2026 (World Gold Council, +42% year on year). The pick is gold:
// as a store of value, surviving a crash matters before chasing a rebound.
//
// Node 22+, standard library only. Deterministic: every run writes the same
// bytes to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The entry line: 133 characters, one line, no trailing newline.
const ENTRY: string =
  "Gold: Bitcoin fell 27% in a week to $40,833 while gold rose; " +
  "a store of value must first survive, and central banks keep buying gold.";

// Where the text goes: MAKEFUN_OUTPUT_DIR when it names an absolute
// directory (used exactly as given, never joined onto anything else),
// otherwise the grader's /output directory.
function outputDir(): string {
  const fromEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "" && isAbsolute(fromEnv)) {
    return fromEnv;
  }
  return "/output";
}

// The gate the sealed scorer applies: 1 to 140 characters, one line of
// plain text, not only whitespace. Refuse to write anything that fails it,
// so a bad edit can never ship a disqualified entry.
function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} characters, gate needs 1-140`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  checkEntry(ENTRY);
  const dir: string = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

main();
