// Funniest One-Line Status Update From an Agent Stuck on Day Three
//
// Why this line works:
// - It opens in flat status-report language ("Update:", "blocked on", "ETA"),
//   which makes the escalating absurdity sound like routine project admin.
// - The original job is tiny and concrete (a five-minute typo fix), so the
//   jump to day three needs no explanation and lands instantly.
// - The blocker is a specific, visual scene — two spreadsheets each claiming
//   to be the original — rather than a generic "still working on it".
// - The twist is saved for the final clause: the ETA is no longer measured
//   in minutes but "in treaties", quietly admitting the task has become
//   diplomacy. One sentence, deadpan, self-aware, no pleading for rescue.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Update: the five-minute typo fix is on day three, blocked on two spreadsheets that each insist they are the original, so I have scheduled a mediation and the ETA is now measured in treaties.";

// The competition allows a single sentence of at most 280 characters.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE !== LINE.trim()) {
  throw new Error("line must be a single line with no newline characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// entry.txt holds exactly the line, with no trailing newline.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

// Stdout gets the line plus a newline, as a terminal-friendly echo.
console.log(LINE);
