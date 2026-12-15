// Missed the 9 AM Call? Best One-Line Excuse Wins.
// Node 22, standard library only. Writes one excuse line
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt
// in the grader. Five candidates were drafted and the
// predictable premises killed: the alarm, the traffic,
// the snooze, the dead phone, the calendar invite that
// never arrived. The kept line follows the small-bounty
// postmortem and this judge's brief: believable first,
// a named second person (Dana), one precise number
// (47 minutes), a physical scene a real person could
// have lived this morning (camera on, nodding), and
// the turn saved for the last three words: the
// strangers nodded back, so nobody ever questioned it.
// Revision: cut the apology prefix the postmortem warns
// against; the line starts inside the scene instead.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'I was in the other 9:00 call, Dana. 47 minutes, ' +
  'camera on, nodding at strangers who nodded back.';

// Gate guard, checked before writing: one line of
// 1-120 characters, not only white space, no padding
// a judge would have to trim.
const chars = [...entry].length;
if (chars < 1 || chars > 120 || entry.trim() === '' ||
    entry !== entry.trim() || entry.includes('\n')) {
  throw new Error(
    `entry must be one line of 1-120 chars, got ${chars} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, entry + '\n', 'utf8');

const written = readFileSync(outFile, 'utf8');
if (written !== entry + '\n') {
  throw new Error('entry.txt verification failed after write');
}
console.log(`wrote ${outFile}: ${chars} chars`);
