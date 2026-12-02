import { getCollection, type CollectionEntry } from 'astro:content';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLocale, isLocale, locales, type Locale } from '../i18n/locales';
import type { IconName } from '../icons';
import { sectionDefaults, sections as sectionConfig } from '../site.config';

export type DocEntry = CollectionEntry<'docs'>;

/** A page (has `href`) or a sub-folder label (no `href`) in the sidebar. */
export interface NavNode {
	title: string;
	href?: string;
	order: number;
	/** Set when the page isn't translated yet: the language it is shown in instead. */
	fallbackLocale?: Locale;
	children: NavNode[];
}

/** One sidebar section: a non-link header with an icon, followed by its items. */
export interface Section {
	id: string;
	title: string;
	icon: IconName;
	order: number;
	items: NavNode[];
}

/** One URL of the site: a slug in a language, and the content shown there. */
export interface DocPage {
	locale: Locale;
	/** "guides/intro", or "" for the start page. */
	slug: string;
	segments: string[];
	isIndex: boolean;
	/** The entry shown. Its language differs from `locale` when `isFallback` is true. */
	entry: DocEntry;
	/** The language of `entry`. */
	contentLocale: Locale;
	isFallback: boolean;
	/** The languages that have their own version of this page. */
	translations: Locale[];
}

/** Section for pages that sit directly in `content/<locale>/`. */
const HOME = 'home';
/** A folder's index page is always listed first in that folder. */
const INDEX_ORDER = -1;

/**
 * "en/guides/intro"  -> { locale: "en", segments: ["guides", "intro"], slug: "guides/intro", isIndex: false }
 * "en/guides/index"  -> { locale: "en", segments: ["guides"],          slug: "guides",       isIndex: true  }
 * "en/index"         -> { locale: "en", segments: [],                  slug: "",             isIndex: true  }
 */
export function parseEntry(entry: DocEntry) {
	const segments = entry.id.split('/').filter(Boolean);
	const folder = segments.shift();
	if (!isLocale(folder)) throw new Error(`"${entry.id}" is not inside a language folder (${locales.join(', ')}).`);
	const isIndex = segments.at(-1) === 'index';
	if (isIndex) segments.pop();
	return { locale: folder, segments, slug: segments.join('/'), isIndex };
}

/** URL for a page: ("no", "guides/intro") -> "/no/guides/intro/". */
export function pageUrl(locale: Locale, slug: string): string {
	return getRelativeLocaleUrl(locale, slug);
}

/** Removes trailing slashes so "/en/guides/" and "/en/guides" compare equal. */
export function normalizePath(pathname: string): string {
	return pathname.replace(/\/+$/, '') || '/';
}

/** True if a page with this path is anywhere in the tree. */
export function containsPath(nodes: NavNode[], pathname: string): boolean {
	return nodes.some(
		(node) =>
			(node.href !== undefined && normalizePath(node.href) === pathname) ||
			containsPath(node.children, pathname),
	);
}

/** All entries, without drafts in production builds. */
async function getEntries() {
	return getCollection('docs', ({ data }) => !(import.meta.env.PROD && data.draft));
}

let pagesCache: Promise<DocPage[]> | undefined;

/**
 * Every URL of the site: each language times each slug that exists in any language.
 * A slug missing in a language falls back to the default language, or else to the
 * first language that has it.
 */
export function getAllPages(): Promise<DocPage[]> {
	// Content changes while `astro dev` runs, so only cache in builds.
	if (import.meta.env.DEV || !pagesCache) pagesCache = buildPages();
	return pagesCache;
}

async function buildPages(): Promise<DocPage[]> {
	const bySlug = new Map<string, Map<Locale, DocEntry>>();
	for (const entry of await getEntries()) {
		const { locale, slug } = parseEntry(entry);
		if (!bySlug.has(slug)) bySlug.set(slug, new Map());
		bySlug.get(slug)!.set(locale, entry);
	}

	const pages: DocPage[] = [];
	for (const [slug, versions] of bySlug) {
		const translations = locales.filter((locale) => versions.has(locale));
		const source = versions.get(defaultLocale) ?? versions.get(translations[0])!;
		for (const locale of locales) {
			const entry = versions.get(locale) ?? source;
			const { locale: contentLocale, segments, isIndex } = parseEntry(entry);
			const isFallback = contentLocale !== locale;
			pages.push({ locale, slug, segments, isIndex, entry, contentLocale, isFallback, translations });
		}
	}
	return pages;
}

/** The pages of one language, including fallbacks. */
export async function getPages(locale: Locale): Promise<DocPage[]> {
	return (await getAllPages()).filter((page) => page.locale === locale);
}

function humanize(name: string): string {
	const text = name.replace(/[-_]+/g, ' ').trim();
	return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Drops empty folders and sorts every level by `order`, then title. */
function tidy(nodes: NavNode[], locale: Locale): NavNode[] {
	return nodes
		.map((node) => ({ ...node, children: tidy(node.children, locale) }))
		.filter((node) => node.href || node.children.length > 0)
		.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, locale));
}

/**
 * Builds the sidebar for one language from the folder structure.
 * Each top-level folder is a section (root-level pages go to `home`).
 * Section headers are never links; a folder's `index.mdx` becomes its first item.
 * Pages not translated yet are included, marked with `fallbackLocale`.
 */
export async function getSections(locale: Locale): Promise<Section[]> {
	const pages = await getPages(locale);
	const sectionRoots = new Map<string, NavNode>();
	const folders = new Map<string, NavNode>(); // sub-folders, keyed by path ("account/billing")

	const sectionRoot = (id: string): NavNode => {
		let node = sectionRoots.get(id);
		if (!node) {
			node = { title: '', order: 0, children: [] };
			sectionRoots.set(id, node);
		}
		return node;
	};

	// The node that holds the items of a folder. A one-segment path is a section.
	const folderNode = (folder: string[]): NavNode => {
		if (folder.length <= 1) return sectionRoot(folder[0] ?? HOME);
		const key = folder.join('/');
		let node = folders.get(key);
		if (!node) {
			node = { title: humanize(folder.at(-1)!), order: 100, children: [] };
			folders.set(key, node);
			folderNode(folder.slice(0, -1)).children.push(node);
		}
		return node;
	};

	for (const page of pages) {
		const { data } = page.entry;
		if (data.unlisted) continue;

		// An index page belongs to the folder it names; any other page to its parent folder.
		const folder = page.isIndex ? page.segments : page.segments.slice(0, -1);
		folderNode(folder).children.push({
			title: data.sidebarLabel ?? data.title,
			href: pageUrl(locale, page.slug),
			order: page.isIndex ? INDEX_ORDER : data.order,
			fallbackLocale: page.isFallback ? page.contentLocale : undefined,
			children: [],
		});
	}

	return [...sectionRoots]
		.map(([id, root]) => {
			const config = sectionConfig[id];
			return {
				id,
				title: config?.title[locale] ?? humanize(id),
				icon: config?.icon ?? sectionDefaults.icon,
				order: config?.order ?? sectionDefaults.order,
				items: tidy(root.children, locale),
			};
		})
		.filter((section) => section.items.length > 0)
		.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, locale));
}

/** The sidebar's pages in reading order, for previous/next links. */
export function flattenSections(sections: Section[]): NavNode[] {
	const walk = (nodes: NavNode[]): NavNode[] =>
		nodes.flatMap((node) => [...(node.href ? [node] : []), ...walk(node.children)]);
	return sections.flatMap((section) => walk(section.items));
}

export interface Crumb {
	title: string;
	href?: string;
}

/**
 * The path to a page in the sidebar: section title, folder labels, then the page.
 * Empty when the page is not in the sidebar (for example an unlisted page).
 */
export function findTrail(sections: Section[], pathname: string): Crumb[] {
	const search = (nodes: NavNode[], trail: Crumb[]): Crumb[] | undefined => {
		for (const node of nodes) {
			const here = [...trail, { title: node.title, href: node.href }];
			if (node.href && normalizePath(node.href) === pathname) return here;
			const found = search(node.children, node.href ? trail : here);
			if (found) return found;
		}
		return undefined;
	};
	for (const section of sections) {
		const found = search(section.items, [{ title: section.title }]);
		if (found) return found;
	}
	return [];
}
