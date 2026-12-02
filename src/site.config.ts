import type { Locale } from './i18n/locales';
import type { IconName } from './icons';

/**
 * Site-wide settings for the docs template.
 * The public URL is not set here: set the SITE_URL environment variable when you build
 * (see astro.config.mjs). Languages are set in `src/i18n/locales.ts`.
 */
export const site: { name: string; description: Record<Locale, string> } = {
	name: 'Kunbord Docs',
	/** Fallback description for pages without one, used by search engines and link previews. */
	description: {
		en: 'Documentation and guides.',
		no: 'Dokumentasjon og veiledninger.',
	},
};

/**
 * Sidebar sections, keyed by folder name under `content/<locale>/`.
 * Root-level pages (no folder) belong to the `home` section.
 * A folder not listed here still works: it gets a title from its name,
 * the `sectionDefaults` icon, and the `sectionDefaults` order.
 */
export const sections: Record<string, { title: Record<Locale, string>; icon: IconName; order: number }> = {
	home: { title: { en: 'Home', no: 'Hjem' }, icon: 'house', order: 0 },
	guides: { title: { en: 'Guides', no: 'Veiledninger' }, icon: 'book', order: 1 },
	account: { title: { en: 'Account', no: 'Konto' }, icon: 'person-circle', order: 2 },
	ai: { title: { en: 'AI', no: 'KI' }, icon: 'cpu', order: 3 },
	other: { title: { en: 'Other', no: 'Annet' }, icon: 'three-dots', order: 4 },
};

export const sectionDefaults: { icon: IconName; order: number } = {
	icon: 'folder',
	order: 100,
};
