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

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "respawn";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// A one-word entry must be exactly one word: non-blank, at most 160
// characters, a single line, with no leading or trailing whitespace,
// and it must survive a UTF-8 encode/decode round trip intact.
function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.length > 160) {
    throw new Error(`entry is ${line.length} characters, over the 160-character limit`);
  }
  if (line.trim() !== line) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (/\s/.test(line)) {
    throw new Error("entry must be a single word with no whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const roundTripped = Buffer.from(line, "utf8").toString("utf8");
  if (roundTripped !== line) {
    throw new Error("entry does not survive a UTF-8 round trip");
  }
}

// Write the entry and read it back to prove the file on disk matches
// the word byte-for-byte before reporting success.
function writeEntry(line: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
  const onDisk = readFileSync(OUTPUT_FILE, "utf8");
  if (onDisk !== line) {
    throw new Error(
      `verification failed: /output/entry.txt holds ${JSON.stringify(onDisk)}, expected ${JSON.stringify(line)}`,
    );
  }
}

try {
  validateLine(WORD);
  writeEntry(WORD);
  console.log(`Wrote ${JSON.stringify(WORD)} (${WORD.length} chars) to ${OUTPUT_FILE}`);
} catch (err) {
  console.error(`Failed to write entry: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
