// The Funniest One-Line Excuse for Being Late — make.fun one-liner entry.
// Writes exactly one line (max 120 characters) to /output/entry.txt and
// echoes it to stdout. No trailing newline is written to the file.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm 23 minutes late, boss: my toddler hid my keys in the toilet, flushed twice, then charged a cookie for the map.";

if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`entry line out of gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
