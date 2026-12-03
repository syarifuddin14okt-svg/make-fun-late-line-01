// late-line-01 — make.fun entry for
// "Late Line, Big Laugh"
// (u-adzinsyariif-late-line-big-laugh-5cda898d).
//
// Writes one funny line about being late to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// The line (revised): one twist instead of three excuses — the
// speaker reframes being late as everyone else showing up early
// just to make him look bad. Shorter, punchier, single laugh.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I wasn't late — everyone else just showed up early to make me look bad, and honestly, it worked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
