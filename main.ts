// The Monday Morning Commit Message — make.fun bounty
// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
//
// Writes one single-sentence git commit message explaining why
// production broke on Monday morning to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "fix: the Friday cron job I wrote to prevent Monday outages caused this one";

const outPath = "/output/entry.txt";

// Gate check, same as the sealed scorer: UTF-8 text of 1-200 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
console.log(ENTRY);
