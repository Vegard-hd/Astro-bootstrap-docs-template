// @ts-check
import { defineConfig, sharpImageService } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { defaultLocale, locales } from './src/i18n/locales.ts';
import { imageFigures } from './src/lib/image-figures.ts';
import { scrollableTables } from './src/lib/scrollable-tables.ts';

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

	// Images in pages are resized for the content column and get a `srcset`, `sizes`,
	// `width`, and `height`, so they load at the right size and don't shift the layout.
	// The formats and the column width are set in `src/components/mdx/ContentImage.astro`.
	image: {
		// AVIF at quality 65 instead of Sharp's 50: text in screenshots stays crisp,
		// for about 20% more bytes. Builds reuse images from `node_modules/.astro/assets`,
		// so delete that folder after you change these settings.
		service: sharpImageService({ avif: { quality: 65 } }),
		layout: 'constrained',
		// Adds `height: auto` and `max-width: 100%` in a low-priority CSS layer.
		responsiveStyles: true,
	},

	markdown: {
		// An image alone in its paragraph becomes a <figure>, with its title as the caption.
		// Tables get a container that scrolls sideways when they're wider than the column.
		processor: satteri({ hastPlugins: [imageFigures, scrollableTables] }),

		// Code blocks get both themes and switch with the page's color scheme
		// (light, dark, or the OS setting), so they follow the theme toggle.
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: 'light-dark()',
		},
	},
});
