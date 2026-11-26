// The Printer Finally Answers — make.fun bounty entry.
// One line of text, spoken by a weary office printer to everyone staring at it.
// Node 22+, stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the printer's own voice — flat device logic, faintly
// passive-aggressive. It logs the receive/cancel loop the whole office
// performs, then states the verdict. No paper-jam line, no error-code
// riddle; the joke is that the machine kept score and the score is zero.
const ENTRY: string =
  "PRINT JOB RECEIVED. PRINT JOB CANCELLED. PRINT JOB RECEIVED. PRINT JOB CANCELLED. I have printed zero pages and it is somehow still my fault.";

const OUTPUT_DIR: string = "/output";
const OUTPUT_FILE: string = join(OUTPUT_DIR, "entry.txt");

function validate(line: string): void {
  // Competition rules: one line, 1 to 240 characters.
  if (line.length < 1 || line.length > 240) {
    throw new Error(`Entry must be 1-240 characters, got ${line.length}.`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be a single line.");
  }
  // Must survive a UTF-8 round trip unchanged.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("Entry is not valid UTF-8 text.");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
}

main();
