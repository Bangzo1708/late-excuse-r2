// Funniest Late Excuse: One Sentence, Judged — round 2 entry.
// Writes a single one-sentence late-to-a-meeting excuse to /output/entry.txt.
// Deterministic: stdlib only, no network, no randomness, no input.
//
// Three candidates considered (judged in order: real late excuse;
// escalation to an absurd, very unlikely cause; whole joke lands in one
// dense sentence with the twist at the end; fresh/original, no cliche;
// concrete detail with a natural conversational rhythm):
//
//   Candidate A (CHOSEN, 157 chars):
//   "I was late because my smart fridge locked the kitchen door for a
//   software update and held my car keys hostage until I agreed to the
//   new terms and conditions."
//
//   Candidate B:
//   "Sorry I'm late - my elevator decided today was the perfect day to
//   become an escape room and only released me after I solved a riddle
//   about my own Wi-Fi password."
//
//   Candidate C:
//   "I got stuck behind a parade of ducks crossing the road, and the
//   lead duck stared me down until I formally apologized for rushing
//   their migration."
//
// Why A wins: it starts as a plain, believable late excuse ("I was late
// because..."), then escalates in two jumps — a fridge locking a door for
// a software update, then the same fridge taking the car keys hostage —
// and the twist lands on the very last words ("until I agreed to the new
// terms and conditions"), turning a household appliance into a petty
// bureaucrat. B is fun but the riddle payoff is convoluted and the
// escape-room setup eats half the sentence; C is charming and visual but
// its escalation is gentler (ducks are merely slow and judgmental, not
// actively extorting the speaker). A is the most specific, the most
// unlikely, and the most conversational — it sounds like someone
// genuinely blurting it out as they walk in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was late because my smart fridge locked the kitchen door for a software update and held my car keys hostage until I agreed to the new terms and conditions.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`Entry must be 1-199 characters, got ${ENTRY.length}`);
}

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

// One sentence, no leading/trailing padding, and no trailing newline is
// written to the file — the output must be exactly this string, nothing more.
if (ENTRY.trim() !== ENTRY || !ENTRY.endsWith(".")) {
  throw new Error("Entry must be one trimmed sentence ending in a period");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
