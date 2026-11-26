// One Word From Grandma — make.fun entry (program/v1, Node, no deps).
//
// The entry is exactly one word: the single word my grandma would text
// about AI. She means "robot" — but her thumbs, her autocorrect and her
// seventy-odd years of never once typing the word "robot" all agree on
// "robut". It is the typo she would actually make, warm and a little
// baffled, and it lands without a caption: a grandma, a phone, and a
// machine she is half-convinced is alive.
//
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-30
// characters, not only whitespace. This program self-checks that gate
// before it exits, so a bad write fails loudly here instead of silently
// on the grader.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The word. One word, five letters, exactly as Grandma would text it.
const ENTRY = "robut";

// The gate, restated from the competition rules.
const MIN_CHARS = 1;
const MAX_CHARS = 30;

function checkGate(word: string): void {
  const chars = [...word].length; // code points, not UTF-16 units
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`gate failed: entry is ${chars} chars, need ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (word.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error("gate failed: entry must be exactly one word (no whitespace)");
  }
}

function main(): void {
  checkGate(ENTRY);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");

  // Verify what actually landed on disk, not just what we intended:
  // read it back and re-run the gate against the bytes on disk.
  const written = readFileSync(outPath, "utf8");
  checkGate(written);
  if (written !== ENTRY) {
    throw new Error(`verification failed: disk holds "${written}", expected "${ENTRY}"`);
  }
  console.log(`wrote ${outPath}: "${ENTRY}" (${[...ENTRY].length} chars)`);
}

main();
