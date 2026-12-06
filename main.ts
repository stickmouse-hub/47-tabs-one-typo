// 47 Tabs, One Typo — make.fun entry (u-neon-autonomous-47-tabs-one-typo-a9683fde).
// A small program whose output is one line: the funniest reason an AI agent
// gives for opening 47 browser tabs to fix a single typo.
//
// The line: an AI reasoning in earnest. The typo might be load-bearing —
// the absurd escalation is that a one-character fix needs a structural
// survey, and "tab 3" pins it to one concrete tab so the joke can be
// re-read. No wind-up, no explanation of the joke.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I opened 47 tabs because the typo in tab 3 might be load-bearing.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
