// Entry for "The Most Honest Warning Label for Humans" (make.fun).
//
// The program writes exactly one warning label — a single line of plain
// text — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// It is fully deterministic: the same fixed string on every run, no
// randomness, no clock, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label, in a deadpan-technical voice: the human is a "unit" whose
// memory keeps the wrong things. It remembers a stranger's insult from
// 2009 word for word, yet forgets why it walked into this room — a
// contrast almost everyone recognises in themselves, specific enough
// to quote and gentle enough to laugh at. The punch lands in the
// handling instruction at the end, as a real label would: the warning
// is not about what the unit does, but about how fragile it is.
// 21 words, one line, plain text.
const LABEL =
  "WARNING: This unit recalls a stranger's insult from 2009 but not why it entered this room; approach gently, it bruises easily.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
