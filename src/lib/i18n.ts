import { defaultLocale, isLocale, type Locale } from '../i18n/locales';

/** The language of a URL, from its first path segment: "/no/guides/" -> "no". */
export function localeFromPath(pathname: string): Locale {
	const first = pathname.split('/').find(Boolean);
	return isLocale(first) ? first : defaultLocale;
}

/**
 * Adds the language to a root-relative link that doesn't have one yet:
 *   ("/guides#intro", "no") -> "/no/guides/#intro"
 *   ("/en/guides", "no")    -> "/en/guides"   (already has a language)
 *   ("/favicon.svg", "no")  -> "/favicon.svg" (a file, not a page)
 *   ("https://…", "no")     -> unchanged
 */
export function localizeHref(href: string, locale: Locale): string {
	if (!href.startsWith('/') || href.startsWith('//')) return href;
	const [path, rest = ''] = splitSuffix(href);
	const segments = path.split('/').filter(Boolean);
	if (isLocale(segments[0])) return href;
	if (segments.at(-1)?.includes('.')) return href;
	// Pages are built as folders (`/no/guides/index.html`), so page URLs end with a slash.
	return `/${[locale, ...segments].join('/')}/${rest}`;
}

function splitSuffix(href: string): [string, string] {
	const index = href.search(/[?#]/);
	return index === -1 ? [href, ''] : [href.slice(0, index), href.slice(index)];
}
