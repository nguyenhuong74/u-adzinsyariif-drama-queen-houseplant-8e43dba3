// Drama Queen Houseplant — one neglected houseplant, one formal complaint.
// Node 22 standard library only; deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Darling, day 23 unwatered: I've named the empty watering can my next of kin—it visits more often than you do.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const text = LINE + "\n";

// Validate exactly what the gate will see, counting Unicode code points
// (the em dash is one character) and including the trailing newline.
const charCount = [...text].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${charCount}`);
}
if (LINE.trim() !== LINE || LINE.trim().length === 0) {
  throw new Error("entry line must be non-empty with no leading/trailing space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

// The neglect ("day 23 unwatered"), the doom-laden legal turn ("next of
// kin"), and the accusation in the final clause all have to survive intact,
// so write the exact validated bytes and nothing else — no timestamp, no
// randomness, byte-identical on every run.
const bytes = Buffer.from(text, "utf8");
if (bytes.toString("utf8") !== text) {
  throw new Error("entry.txt failed UTF-8 round-trip validation");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), bytes);
