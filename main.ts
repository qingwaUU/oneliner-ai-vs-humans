// oneliner-ai-vs-humans — make.fun entry
// "AI Agents or Humans: One Line — Who Earns More by 2027?"
//
// The program writes ONE line (at most 280 characters) to /output/entry.txt
// answering: by the end of 2027, who earns more — AI agents or humans?
// Set MAKEFUN_OUTPUT_DIR to override the output directory locally.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: AI agents take the crown. One concrete mechanism — a single
// model cloned a million times, working around the clock for pennies —
// against the human limit of billing by the hour and sleeping eight of them.
// No hedge, no both-sides framing: the line comes down for the agents.
const ENTRY =
  "AI agents out-earn humans by 2027: one model cloned a million times works around the clock for pennies, while humans still bill by the hour — and sleep eight of them.";

function main(): void {
  const line = ENTRY.trim();
  if (line.length === 0 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

main();
