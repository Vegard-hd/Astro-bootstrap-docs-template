import type { APIRoute } from 'astro';
import { defaultLocale } from '../i18n/locales';
import { getAllPages, pageUrl } from '../lib/docs';

/**
 * /sitemap.xml: every translated page, with hreflang alternates for its other languages.
 * Left out: pages shown as a fallback (not translated yet; they point to the original
 * with a canonical link), and unlisted pages.
 */
export const GET: APIRoute = async ({ site }) => {
	const absolute = (path: string) => escapeXml(new URL(path, site).href);
	const pages = (await getAllPages()).filter((page) => !page.isFallback && !page.entry.data.unlisted);

	const urls = pages.map((page) => {
		const links =
			page.translations.length > 1
				? [
						...page.translations.map(
							(code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${absolute(pageUrl(code, page.slug))}"/>`,
						),
						...(page.translations.includes(defaultLocale)
							? [`<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(pageUrl(defaultLocale, page.slug))}"/>`]
							: []),
					]
				: [];
		return `  <url>\n    <loc>${absolute(pageUrl(page.locale, page.slug))}</loc>\n${links.map((link) => `    ${link}\n`).join('')}  </url>`;
	});

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...urls,
		'</urlset>',
		'',
	].join('\n');

	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

function escapeXml(value: string): string {
	return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
