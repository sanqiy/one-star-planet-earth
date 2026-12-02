// One-Star Reviews of Planet Earth — make.fun bounty entry.
//
// The entry is a one-star review of Planet Earth, written as a single
// plain-text line. This program writes that line to /output/entry.txt,
// where a sealed scorer checks it is UTF-8 text of 1 to 159 characters,
// not only white space, and make.fun's house judge compares it pairwise
// against the other reviews, weighing whether it is really a review of
// the planet, how hard the joke lands, how specific and surprising the
// complaint is, how tightly it is written, and whether it still holds up
// on a second read.
//
// The review itself: the planet gets one star not for being ugly — the
// views are beautiful — but for the management. The heating (the climate)
// has been broken for 4.5 billion years, and checkout is the one bill
// every guest eventually pays in full: their entire life. A complaint
// any tenant would recognise, aimed at a landlord nobody can reach.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review. No trailing newline in the file.
const LINE =
  "One star. Beautiful planet, terrible management: the heating's been broken for 4.5 billion years and checkout costs your entire life.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 159) {
    throw new Error(`Review must be 1-159 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Review must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();
