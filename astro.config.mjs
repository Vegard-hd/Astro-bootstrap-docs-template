// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { defaultLocale, locales } from './src/i18n/locales.ts';

// https://astro.build/config
export default defineConfig({
	// The public address of the site. It's used for canonical links, hreflang
	// alternates, and the sitemap. Set SITE_URL when you build for production.
	site: process.env.SITE_URL ?? 'http://localhost:4321',

	integrations: [mdx()],

	// Every page lives under a language prefix: /en/..., /no/...
	// `src/pages/index.astro` redirects `/` to the default language.
	i18n: {
		locales: [...locales],
		defaultLocale,
		routing: {
			prefixDefaultLocale: true,
		},
	},

	markdown: {
		// Code blocks get both themes and switch with the page's color scheme
		// (light, dark, or the OS setting), so they follow the theme toggle.
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: 'light-dark()',
		},
	},
});
