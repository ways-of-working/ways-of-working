import { error } from '@sveltejs/kit';
import { docs, loadDoc } from '#lib/server/content.js';

export const entries = () => docs.map((d) => ({ slug: d.slug }));

export function load({ params }) {
	const doc = loadDoc(params.slug);
	if (!doc) error(404, 'Page not found');
	return { doc };
}
