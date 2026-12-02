import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { locales } from './i18n/locales';

// Only folders named after a configured language are read: content/en/**, content/no/**.
const localeFolders = locales.length > 1 ? `{${locales.join(',')}}` : locales[0];

/**
 * Every `.mdx` file under `content/<locale>/` is a docs page.
 * The URL is the locale plus the file path without the extension:
 *   content/en/guides/intro.mdx  ->  /en/guides/intro/
 *   content/no/guides/index.mdx  ->  /no/guides/
 */
const docs = defineCollection({
	loader: glob({
		pattern: `${localeFolders}/**/*.mdx`,
		base: './content',
		// Keep ids predictable: "en/guides/index" instead of Astro's slugified form.
		generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\.mdx$/, ''),
	}),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		/** Shorter title for the sidebar. Defaults to `title`. */
		sidebarLabel: z.string().optional(),
		/** Lower numbers appear first in the sidebar. */
		order: z.number().default(100),
		/** Hide from the sidebar but keep the page reachable at its URL. */
		unlisted: z.boolean().default(false),
		/** Show the "On this page" list. */
		toc: z.boolean().default(true),
		/** Drafts show in `bun dev` but are left out of production builds. */
		draft: z.boolean().default(false),
	}),
});

export const collections = { docs };
