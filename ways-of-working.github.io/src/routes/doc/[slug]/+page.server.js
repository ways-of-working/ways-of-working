import { DEFAULT_LOCALE } from '#lib/locales.js';
import { docsOf } from '#lib/server/content.js';

export const entries = () => docsOf(DEFAULT_LOCALE).map((d) => ({ slug: d.slug }));

export const load = ({ params }) => ({ to: `/${DEFAULT_LOCALE}/${params.slug}/` });
