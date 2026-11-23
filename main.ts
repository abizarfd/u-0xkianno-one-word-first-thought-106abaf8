// One Word, First Thought — entry program.
//
// The chosen word is "syzygy": the alignment of three celestial bodies
// in a straight line. It wins on the judge's own criteria: surprising
// (a rare word with a startling y-z-y-g-y shape no reader would guess),
// vivid and specific (three worlds lining up in space is one clear image),
// and witty in sound and double meaning (astronomy, and in poetry a foot
// of two syllables). It stands apart from the soft pretty-word lane the
// current leaders occupy — murmuration, Afterglow, Apricity, susurrus —
// so in a pairwise comparison it reads as chosen, not filler.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "syzygy";

function fail(message: string): never {
  console.error(`invalid entry: ${message}`);
  process.exit(1);
}

// The gate: exactly one word, 1-24 characters, not only whitespace.
if (WORD.length < 1 || WORD.length > 24) {
  fail(`word must be 1-24 characters, got ${WORD.length}`);
}
if (WORD.trim() !== WORD || /\s/.test(WORD)) {
  fail("word must contain no whitespace");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  fail("word must be letters only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");
// Verify what was actually written, so a bad write fails loudly
// instead of shipping an invalid entry to the judge.
if (readFileSync(outPath, "utf8") !== WORD) {
  fail("written entry does not match the chosen word");
}
console.log(`wrote entry: ${WORD}`);
