// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (edition boost-x-daily-20261202-0600). The scored content is the four X
// posts listed in POSTS.json; this program only has to deliver that file to
// the output directory and exit 0. Node standard library only, deterministic.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const from = join(sourceDir, 'POSTS.json');
const to = join(outputDir, 'POSTS.json');

if (!existsSync(from)) {
  console.error('POSTS.json not found in ' + sourceDir);
  process.exit(1);
}

try {
  copyFileSync(from, to);
} catch (err) {
  console.error('could not copy POSTS.json: ' + err.message);
  process.exit(1);
}
