// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
//
// The scored work is the posts on X, not this file: up to four of our own
// posts from a single public account (@shanumdi), each one quoting or
// directly replying to a different post of @makefunai from the bounty pool,
// each carrying make.fun or @makefunai in its own words plus one of this
// account's play codes. The house reads the addresses from POSTS.json and
// the reposts, quotes and likes from X. Nothing written here is scored.
//
// This program only copies POSTS.json out of the repository root into the
// output directory, after checking the file is a JSON object of the shape
// {"posts": [...]} holding 1 to 4 non-empty string addresses. The check
// runs before anything is written, so a bad POSTS.json fails loudly with
// exit 1 instead of producing a silent empty output. It uses the standard
// library only, touches no network and no clock, and reads no file outside
// the repository, so repeated runs produce identical bytes.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const targetPath = join(OUTPUT_DIR, 'POSTS.json');

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`cannot read POSTS.json in ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf-8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object of the form {"posts": [...]}');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}
if (!posts.every((p) => typeof p === 'string' && p.length > 0)) {
  console.error('POSTS.json: every post address must be a non-empty string');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, raw);
