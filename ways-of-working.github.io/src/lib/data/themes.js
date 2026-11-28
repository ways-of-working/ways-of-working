// The themes offered by the theme picker: all Lily reference themes (the picker
// bar's DEFAULT_THEMES, alphabetical by name), with the UK & US national themes
// moved to the end, after all the non-national themes. Theme names are Lily's
// own (the picker bar's DEFAULT_THEME_LABELS, else the title-cased slug); there
// are no custom themes. The stylesheets come from @lilydesignsystem/themes
// (scripts/copy-themes.mjs).
import { DEFAULT_THEMES } from '@lilydesignsystem/svelte-picker-bar';

/** @param {string} slug */
const national = (slug) => slug.startsWith('united-kingdom-') || slug.startsWith('united-states-');

export const THEMES = [...DEFAULT_THEMES.filter((s) => !national(s)), ...DEFAULT_THEMES.filter(national)];
