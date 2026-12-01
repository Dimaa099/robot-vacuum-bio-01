// Funniest Robot Vacuum Dating Bio
// make.fun competition: u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// Writes one line (<= 160 chars) to /output/entry.txt: the dating-app bio
// a robot vacuum cleaner would write about itself. In the vacuum's own
// voice, built from its own life — crumbs, dust bunnies, the sock it ate —
// with the joke's turn landing at the end: it never ghosts, it just runs
// out of battery and dies on your rug.
import { mkdirSync, writeFileSync } from "node:fs";

const BIO =
  "I eat your crumbs, chase your dust bunnies, and once swallowed a sock whole. Swipe right — I never ghost. I just run out of battery and die on your rug.";

// The gate allows 1-160 characters of UTF-8 text: refuse to write an
// over-long line rather than ship an invalid entry.
if ([...BIO].length > 160 || BIO.trim().length === 0) {
  throw new Error(`Bio is ${[...BIO].length} chars; must be 1-160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO + "\n", "utf8");
console.log(`Wrote ${BIO.length} chars to /output/entry.txt`);
