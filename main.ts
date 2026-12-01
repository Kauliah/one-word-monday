// One Word Monday — main.ts
//
// The task: answer one question — what is your Monday, in exactly one
// word? — and write that single word to /output/entry.txt.
//
// The word: "respawn".
//
// Why this word: Monday is the week's respawn point. The weekend ends,
// the save file loads again, and you are back in the game — same map,
// fresh run, no extra lives. It lands the feeling at once (everyone
// knows what a respawn is), it is not the first obvious word anyone
// reaches for (not "ugh", "tired", "coffee" or "again"), it carries a
// grin instead of a groan, and it needs no explanation to work.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 16
// characters, not only white space. "respawn" is 7 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "respawn";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, WORD, "utf8");

console.log(`Wrote ${JSON.stringify(WORD)} (${WORD.length} chars) to ${OUTPUT_FILE}`);
