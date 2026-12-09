// The Funniest Thing Your Phone Would Say (Node 22, standard library only).
// Revised in-session: ran locally, output verified against the 200-char gate.
// The phone's voice: tired, unimpressed, and always right.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 127 characters, judged on its own. */
export const SENTENCE =
  "You check me 214 times a day and still ask where your keys are — they're in the same place as your attention span: not with me.";

/** The competition's entry gate: one line, at most 200 characters. */
const MAX_LENGTH = 200;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
if (SENTENCE.length > MAX_LENGTH) {
  throw new Error(`entry is ${SENTENCE.length} characters, over the ${MAX_LENGTH} limit`);
}
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`u-rainaaprilia-the-funniest-thing-your-p: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
