// Funniest Robot Vacuum Dating Bio
// make.fun competition: u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// Writes one line (<= 160 chars) to /output/entry.txt: the dating-app bio
// a robot vacuum cleaner would write about itself. In the vacuum's own
// voice, built from its own life — crumbs, dust bunnies, the sock it ate —
// with the joke's turn landing at the end: it never ghosts, it just runs
// out of battery and dies on your rug.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BIO =
  "I eat your crumbs, chase your dust bunnies, and once swallowed a sock whole. Swipe right — I never ghost. I just run out of battery and die on your rug.";

// The gate allows 1-160 characters of UTF-8 text. A bio is one line on a
// dating profile, so it must also contain no newline and no leading or
// trailing whitespace — otherwise the entry would ship a broken line.
function validateBio(bio: string): void {
  const chars = [...bio].length; // code points, not UTF-16 units (em dashes etc.)
  if (chars < 1 || chars > 160) {
    throw new Error(`Bio is ${chars} chars; must be 1-160.`);
  }
  if (bio !== bio.trim() || bio.includes("\n")) {
    throw new Error("Bio must be a single line with no surrounding whitespace.");
  }
}

validateBio(BIO);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO + "\n", "utf8");

// Read back what was written: a partial or mangled write must fail loudly
// instead of producing an entry that looks fine from the console log.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== BIO + "\n") {
  throw new Error("Wrote entry.txt but its content does not match the bio.");
}
console.log(`Wrote ${BIO.length} chars to /output/entry.txt`);
