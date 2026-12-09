import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best Excuse Wins (make.fun) — writes one line to <output>/entry.txt:
// the funniest excuse for missing a deadline, in a single sentence.
// The line is a fixed string: the run is fully deterministic (two runs
// produce byte-identical output), reads nothing from the network, and
// needs no input files or environment secrets.
//
// Why this line: it opens with an imperative verb + a concrete object
// ("Blame my phone"), then a specific, verifiable observation (autocorrect
// renamed the client to "Dear Kevin" in all 400 pages), then a second
// beat that escalates it (Kevin quit in 2019 — the person being addressed
// no longer works there). Sayable out loud, one sentence, nothing tacked on.

const ENTRY =
  "Blame my phone: it autocorrected the client's name to 'Dear Kevin' in all 400 pages, and Kevin quit in 2019.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, not
// only white space, exactly one line. Fail loudly instead of writing a
// line the gate would reject.
if (
  [...ENTRY].length < 1 ||
  [...ENTRY].length > 140 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error("entry violates the 1-140 character single-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
