// One-Star Earth: An Alien's Verdict
// Writes a single two-sentence one-star review of planet Earth,
// as filed by a disappointed alien tourist, to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 250 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The hotel charged extra for breathable air, the ground transport runs on fossilised sunlight and stops for no one, and checkout informed me my return flight departs in eleven thousand years. One star; I will not be reincarnating here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");

// Write-back verification: the file on disk must match the review
// character for character, and stay inside the 1-250 character gate.
const written = readFileSync(outPath, "utf8");
if (written !== REVIEW) {
  throw new Error("entry.txt does not match the review text");
}
if (written.length < 1 || written.length > 250) {
  throw new Error(`entry.txt is ${written.length} characters, outside the 1-250 gate`);
}
const sentences = written.split(".").filter((s) => s.trim().length > 0).length;
if (sentences > 2) {
  throw new Error(`entry.txt has ${sentences} sentences, over the two-sentence limit`);
}
console.log(`Wrote ${written.length} characters, ${sentences} sentences to ${outPath}`);
