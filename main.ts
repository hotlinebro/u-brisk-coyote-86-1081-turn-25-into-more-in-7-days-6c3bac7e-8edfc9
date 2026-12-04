// Turn $25 Into More in 7 Days: One Line
// Writes the single entry line to /output/entry.txt (deterministic, no input).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Spend $12 on bucket, soap and sponges, $8 on flyers, keep $5 gas: wash cars at $10 each; 6 cars by Sunday turns $25 into $60; no taker day one, wash one free for a photo review.";

// Self-check before writing: gate is 1-240 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} fails the 1-240 char gate`);
}
const BANNED = ["PXIO", "quoter", "swap", "claim", "$0"];
for (const w of BANNED) {
  if (ENTRY.toLowerCase().includes(w.toLowerCase())) {
    throw new Error(`entry contains banned word: ${w}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Verify the written bytes match the entry exactly (determinism guard).
const { readFileSync } = await import("node:fs");
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("written entry does not match ENTRY");
}
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
