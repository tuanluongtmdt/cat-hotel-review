import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: a cat's hotel review of its human. The human is the hotel:
// the bed, the food and the staff are all judged in a single line, and
// the punch is the staff opening doors the guest never intended to use.
const line =
  "Five stars: the bed is pre-warmed, the food appears before I finish glaring at the bowl, and the staff opens every door I never intended to walk through.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the one line, so its
// character count is the line's character count.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
