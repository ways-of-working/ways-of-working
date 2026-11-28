import { docs, loadHome } from '#lib/server/content.js';

export function load() {
	return { home: loadHome(), count: docs.length };
}
