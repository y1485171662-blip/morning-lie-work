// One sentence: the lie you tell yourself in the morning.
// Original entry for make.fun — writes exactly one sentence to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) and echoes it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "I'm not hitting snooze, I tell myself; I'm just scheduling my ambition for nine minutes from now, when a better-rested future me will definitely handle everything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
console.log(sentence);
