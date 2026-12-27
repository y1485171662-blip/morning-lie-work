// One Sentence: The Lie You Tell Yourself Every Morning (Node 22, standard library only).
// Writes entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "After the third snooze I tell myself I'll just check my phone for one minute in bed, knowing that minute has a family, a mortgage, and plans to stay till noon.";

if (line.length < 1 || line.length > 240) {
  throw new Error(`entry must be 1 to 240 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/240 characters`);
console.log(line);
