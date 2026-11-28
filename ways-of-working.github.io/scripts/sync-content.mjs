#!/usr/bin/env node
// Copies the repository's Markdown into src/content/, so this directory builds
// on its own once `git subtree` splits it out:
//   ../README.md            -> src/content/index.md
//   ../doc/<slug>/index.md  -> src/content/doc/<slug>/index.md
//   ../README.png           -> static/README.png (the README's banner image)
// Runs only inside the parent repository; the copies are committed.
//   pnpm run content
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(site, '..');
const out = path.join(site, 'src/content');

if (!existsSync(path.join(repo, 'README.md')) || !existsSync(path.join(repo, 'doc'))) {
	console.error('sync-content: ../README.md or ../doc/ not found; run this inside the ways-of-working repository.');
	process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(path.join(out, 'doc'), { recursive: true });
copyFileSync(path.join(repo, 'README.md'), path.join(out, 'index.md'));
if (existsSync(path.join(repo, 'README.png'))) copyFileSync(path.join(repo, 'README.png'), path.join(site, 'static/README.png'));

let n = 0;
for (const e of readdirSync(path.join(repo, 'doc'), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
	const src = path.join(repo, 'doc', e.name, 'index.md');
	if (!e.isDirectory() || !existsSync(src)) continue;
	mkdirSync(path.join(out, 'doc', e.name), { recursive: true });
	copyFileSync(src, path.join(out, 'doc', e.name, 'index.md'));
	n++;
}
console.log(`sync-content: README.md and ${n} doc pages -> src/content/`);
