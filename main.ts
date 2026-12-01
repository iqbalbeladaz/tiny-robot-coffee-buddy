// Tiny Robot Coffee Buddy — entry program (Node 22, standard library only).
//
// The finished picture lives next to this file as entry.png. When the
// grader runs this program it places that picture at the output path the
// harness expects, so the judge sees exactly the image in this repo.
//
// The program does no network access and no randomness: every run writes
// the same bytes. Locally you can point it at another folder with
// MAKEFUN_OUTPUT_DIR, e.g.:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picture = readFileSync(join(here, 'entry.png'));

// Guard: only deliver a whole PNG, so a corrupted asset can never reach
// the gate as a truncated file. PNG files open with these eight bytes.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!picture.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png is not a valid PNG (bad magic bytes)');
}
if (picture.length > 1_048_576) {
  throw new Error(`entry.png is ${picture.length} bytes, over the 1 MiB cap`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), picture);
console.log(`wrote entry.png (${picture.length} bytes) to ${outDir}`);
