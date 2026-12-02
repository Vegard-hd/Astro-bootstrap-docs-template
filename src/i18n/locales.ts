/**
 * The languages of the site. Each one is a folder under `content/` and a URL prefix:
 *   content/no/guides/intro.mdx  ->  /no/guides/intro
 *
 * This file has no imports, so `astro.config.mjs` can read it too.
 * To add a language: add its code here, add its folder under `content/`,
 * and add its strings to `src/i18n/ui.ts` and its titles to `src/site.config.ts`.
 * TypeScript then points at every place that still needs a translation.
 */
export const locales = ['no', 'en'] as const;

export type Locale = (typeof locales)[number];

/** `/` redirects here, and pages missing in another language fall back to this one. */
export const defaultLocale: Locale = 'en';

/** Shown in the language menu, in the language itself. */
export const localeLabels: Record<Locale, string> = {
	no: 'Norsk',
	en: 'English',
};

/** Used for `og:locale` (language_TERRITORY). */
export const ogLocales: Record<Locale, string> = {
	no: 'nb_NO',
	en: 'en_US',
};

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
