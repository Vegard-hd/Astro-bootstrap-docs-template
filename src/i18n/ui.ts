import type { Locale } from './locales';

/**
 * Text in the site chrome: navbar, sidebar, search, and notices. Page content lives in `content/`.
 * English is the source. Every other language must have the same keys, and
 * `astro check` fails if one is missing.
 */
const en = {
	'skipLink': 'Skip to content',
	'nav.label': 'Documentation',
	'nav.open': 'Open navigation',
	'nav.close': 'Close navigation',
	'nav.notTranslated': 'Not translated yet',
	'toc.title': 'On this page',
	'breadcrumb.label': 'Breadcrumb',
	'pagination.label': 'Previous and next page',
	'pagination.prev': 'Previous',
	'pagination.next': 'Next',
	'fallback.title': 'Not translated yet',
	'fallback.body': 'This page is not available in English yet, so it is shown in its original language.',
	'fallback.link': 'Open the original page',
	'language.label': 'Language',
	'theme.label': 'Color theme',
	'theme.auto': 'Auto',
	'theme.light': 'Light',
	'theme.dark': 'Dark',
	'search.button': 'Search',
	'search.title': 'Search the docs',
	'search.placeholder': 'Search…',
	'search.noResults': 'No results',
	'search.unavailable': 'Search works on the built site. Run `bun run build`, then `bun run preview`.',
	'close': 'Close',
	'code.copy': 'Copy',
	'code.copied': 'Copied',
	'callout.note': 'Note',
	'callout.tip': 'Tip',
	'callout.warning': 'Warning',
	'callout.danger': 'Danger',
	'notFound.title': 'Page not found',
	'notFound.body': 'This page does not exist, or it has moved.',
	'notFound.home': 'Go to the start page',
};

export type UiKey = keyof typeof en;

const no: Record<UiKey, string> = {
	'skipLink': 'Gå til innholdet',
	'nav.label': 'Dokumentasjon',
	'nav.open': 'Åpne navigasjonen',
	'nav.close': 'Lukk navigasjonen',
	'nav.notTranslated': 'Ikke oversatt ennå',
	'toc.title': 'På denne siden',
	'breadcrumb.label': 'Brødsmulesti',
	'pagination.label': 'Forrige og neste side',
	'pagination.prev': 'Forrige',
	'pagination.next': 'Neste',
	'fallback.title': 'Ikke oversatt ennå',
	'fallback.body': 'Denne siden finnes ikke på norsk ennå, så den vises på originalspråket.',
	'fallback.link': 'Åpne originalsiden',
	'language.label': 'Språk',
	'theme.label': 'Fargetema',
	'theme.auto': 'Automatisk',
	'theme.light': 'Lyst',
	'theme.dark': 'Mørkt',
	'search.button': 'Søk',
	'search.title': 'Søk i dokumentasjonen',
	'search.placeholder': 'Søk …',
	'search.noResults': 'Ingen treff',
	'search.unavailable': 'Søket virker på det bygde nettstedet. Kjør `bun run build`, deretter `bun run preview`.',
	'close': 'Lukk',
	'code.copy': 'Kopier',
	'code.copied': 'Kopiert',
	'callout.note': 'Merk',
	'callout.tip': 'Tips',
	'callout.warning': 'Advarsel',
	'callout.danger': 'Fare',
	'notFound.title': 'Fant ikke siden',
	'notFound.body': 'Denne siden finnes ikke, eller den er flyttet.',
	'notFound.home': 'Gå til startsiden',
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, no };

/** `const t = useTranslations(locale); t('toc.title')` */
export function useTranslations(locale: Locale) {
	return (key: UiKey) => ui[locale][key];
}
