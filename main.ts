// The Most Honest Warning Label for Humans — entry program.
//
// Word choice: no sleep/scroll gag and no "five more minutes" line (both
// are the obvious moves every other entry will make). Instead the label
// goes deadpan-technical ("This unit") and lands the contrast everyone
// recognises in themselves: a brain that keeps every lyric from 2009
// yet cannot recall why it walked into this room. Specific year, real
// defect, strongest image ("walked into this room") last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: This unit remembers every lyric from 2009 but cannot recall why it walked into this room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
