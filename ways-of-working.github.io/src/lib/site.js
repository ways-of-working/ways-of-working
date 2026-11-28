// Site-wide constants shared by components, server code, and scripts/.
export const SITE_TITLE = 'Ways Of Working';
export const SITE_URL = 'https://ways-of-working.github.io';
export const REPOSITORY = 'https://github.com/ways-of-working/ways-of-working';
/** Where each page's Markdown source lives in the repository (for "Edit on GitHub"). */
export const SOURCE_URL = `${REPOSITORY}/blob/main`;
export const DEFAULT_THEME = 'light';
export const DEFAULT_TEXT_SIZE = 'normal';
export const LOCALE = 'en';
/** localStorage keys; app.html reads the theme and text-size ones before first paint. */
export const STORAGE = { theme: 'wow-theme', textSize: 'wow-text-size', locale: 'wow-locale' };
