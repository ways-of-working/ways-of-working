import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveLink } from '../src/lib/links.js';
import { queryFromSearch, search } from '../src/lib/search.js';

const slugs = new Set(['chat', 'mutual', 'makers-schedule-managers-schedule-by-paul-graham', 'glossary']);
const SRC = 'https://github.com/ways-of-working/ways-of-working/blob/main';
const r = (href, from) => resolveLink(href, from, slugs, SRC);

test('README links to doc directories', () => {
	assert.equal(r('doc/glossary/', 'README.md'), '/doc/glossary/');
	assert.equal(r('doc/chat', 'README.md'), '/doc/chat/');
	assert.equal(r('doc/chat/index.md#top', 'README.md'), '/doc/chat/#top');
});

test('README link missing the doc/ prefix', () => {
	assert.equal(r('chat', 'README.md'), '/doc/chat/');
});

test('links between doc pages', () => {
	assert.equal(r('../chat', 'doc/mutual/index.md'), '/doc/chat/');
	assert.equal(r('../mutual/index.md', 'doc/chat/index.md'), '/doc/mutual/');
	assert.equal(r('../makers-schedule-managers-schedule-by-paul-graham.md', 'doc/chat/index.md'), '/doc/makers-schedule-managers-schedule-by-paul-graham/');
	assert.equal(r('../../README.md', 'doc/chat/index.md'), '/');
});

test('absolute links and anchors are unchanged', () => {
	assert.equal(r('https://example.com/x', 'README.md'), 'https://example.com/x');
	assert.equal(r('#ideas', 'README.md'), '#ideas');
	assert.equal(r('mailto:a@example.com', 'README.md'), 'mailto:a@example.com');
});

test('unpublished files link to the repository', () => {
	assert.equal(r('README.png', 'README.md'), `${SRC}/README.png`);
	assert.equal(r('../nope/', 'doc/chat/index.md'), `${SRC}/doc/nope/`);
});

test('search', () => {
	const index = {
		records: [
			{ id: 'a', title: 'Meetings', url: '/doc/meetings/', headings: ['Agenda'], text: 'Set the stage.' },
			{ id: 'b', title: 'Chat', url: '/doc/chat/', headings: [], text: 'Prefer topic channels to meetings.' }
		]
	};
	assert.deepEqual(search(index, 'meetings').map((x) => x.id), ['a', 'b']);
	assert.deepEqual(search(index, 'agenda').map((x) => x.id), ['a']);
	assert.deepEqual(search(index, 'nothing here'), []);
	assert.equal(queryFromSearch('?team%20norms'), 'team norms');
	assert.equal(queryFromSearch('?bad%'), 'bad%');
});
