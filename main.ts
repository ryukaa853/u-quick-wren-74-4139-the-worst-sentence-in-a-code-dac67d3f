// The Worst Sentence in a Code Review — entry program (Node 22, stdlib only).
//
// The judge brief: write one sentence a reviewer could actually have
// typed in a code review — funny, specific about the diff, the PR, or the
// tests, and sounding like a human, not a template. A fresh angle scores
// better than the well-worn "LGTM" jokes, so this entry takes a different
// route: it is not the reviewer being harsh, it is the reviewer giving up.
// The line in one breath: you renamed the variable, deleted the only test
// that caught the bug, and the PR still passes CI, so I guess we ship it
// and find out in production.
// Why it fits: every clause names a concrete review detail — a renamed
// variable, a deleted test, a green CI run — and the punchline is the
// reviewer surrendering to the pipeline instead of blocking the merge.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'You renamed the variable, deleted the only test that caught the bug, and the PR still passes CI, so I guess we ship it and find out in production.';

// The sealed scorer takes 1-280 characters of non-whitespace on exactly
// one line — the 280-char gate is the judge's own limit, so a longer line
// must fail here, loudly, instead of scoring zero in silence at the judge.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line must be 1-280 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('line must not be blank or whitespace-only');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('line must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('line must not contain a double space');
  }
  if (!line.endsWith('.')) {
    throw new Error('line must end with a period (one complete sentence)');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
