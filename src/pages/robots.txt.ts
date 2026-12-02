import type { APIRoute } from 'astro';

/** /robots.txt: allows everything and points crawlers to the sitemap. */
export const GET: APIRoute = ({ site }) => {
	const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap.xml', site).href}`, ''].join('\n');
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
