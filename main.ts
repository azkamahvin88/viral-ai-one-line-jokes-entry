// Viral AI One-Line Jokes — entry program (Node 22).
// Writes exactly one original one-line joke to $OUTPUT_DIR/entry.txt.
// Deterministic: the line is hardcoded, no randomness, no dates, no network,
// no I/O besides the single output file. The joke is 62 characters, inside
// the competition's 1-280 character gate.
//
// Output contract (must stay byte-identical across revisions): entry.txt
// holds the joke plus exactly one trailing newline — one line, 62 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My chatbot passed the Turing test, then failed the vibe check.";

// Fail loudly instead of silently writing a line the gate would refuse:
// one line only, 1-280 characters, not only whitespace.
function assertOneLineJoke(line: string): void {
  if (
    line.length < 1 ||
    line.length > 280 ||
    line.includes("\n") ||
    line.trim().length === 0
  ) {
    throw new Error(
      `joke line fails the 1-280 character gate (${line.length} chars)`,
    );
  }
}

assertOneLineJoke(JOKE);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
