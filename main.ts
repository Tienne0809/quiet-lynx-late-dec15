// Funniest reason for running late today, in one line (1-200 chars).
// Deterministic, no dependencies: writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after squeeze audit (see AUDIT.md): the draft ended flat on
// "no matter how nicely I asked". The winner sharpens the scene ("only
// clean shirt", "unbroken eye contact") and moves the punch to the very
// end ("opened hostage negotiations") — 117 chars, tight over padded.
const entry =
  "I'm late today because my cat sat on my only clean shirt, made unbroken eye contact, and opened hostage negotiations.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
