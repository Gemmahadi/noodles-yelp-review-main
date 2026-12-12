// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// One line, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
// Two stars: they watched meal prep for 27 minutes while
// the reviewer did all the work in three.
import { mkdirSync, writeFileSync } from "node:fs";

const beats = [
  "2 stars. At 2 a.m. they watched a 27-minute video on meal prep",
  "while I did all the work in three.",
];

const LINE = beats.join(" ");

// Revised pass: guard the published gate exactly — UTF-8 text of
// 1 to 199 characters, one line, not only white space.
if (LINE.trim().length === 0 || LINE.length > 199 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be one line of 1-199 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
