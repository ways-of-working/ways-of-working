#!/usr/bin/env node
// Copies the Lily reference themes from @lilydesignsystem/themes into
// static/themes/ (gitignored), and fails if any slug in the picker bar's
// DEFAULT_THEMES has no stylesheet, so the theme picker never offers a theme
// that 404s.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { site } from './content.mjs';

const require = createRequire(import.meta.url);
const dist = path.join(path.dirname(require.resolve('@lilydesignsystem/themes/package.json')), 'dist');
const out = path.join(site, 'static/themes');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const css = readdirSync(dist).filter((f) => f.endsWith('.css'));
for (const f of css) copyFileSync(path.join(dist, f), path.join(out, f));

const bar = readFileSync(path.join(site, 'node_modules/@lilydesignsystem/svelte-picker-bar/dist/PickerBar.svelte'), 'utf8');
const list = /DEFAULT_THEMES: string\[\] = \[([\s\S]*?)\]/.exec(bar)?.[1] ?? '';
const slugs = [...list.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const missing = slugs.filter((s) => !css.includes(`${s}.css`));
if (!slugs.length || missing.length) {
	console.error(`copy-themes: DEFAULT_THEMES slugs without a stylesheet: ${missing.join(', ') || '(could not read DEFAULT_THEMES)'}`);
	process.exit(1);
}
console.log(`copy-themes: ${css.length} stylesheets -> static/themes/ (${slugs.length} offered by the picker)`);
