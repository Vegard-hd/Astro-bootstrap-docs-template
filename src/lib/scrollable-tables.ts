import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

type HastPlugin = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

/**
 * Wraps every Markdown table in a container that scrolls sideways, so a wide table
 * scrolls inside the content column instead of making the whole page wider on a phone:
 *
 *   <div class="docs-table" tabindex="0" role="region" aria-label="Where to put images">
 *     <table>…</table>
 *   </div>
 *
 * `tabindex` lets keyboard users scroll it. The region is named after the nearest
 * heading above the table, or after the page title when there is none.
 * The styles are in `src/styles/docs.scss`.
 */
export const scrollableTables: HastPlugin = {
	name: 'scrollable-tables',
	element: {
		filter: ['table'],
		visit(node, ctx) {
			// Look at the table's earlier siblings, then its parent's (for a table inside a
			// component such as <Callout>), and so on up to the top of the page.
			let label: string | undefined;
			let current: Parameters<typeof ctx.indexOf>[0] | undefined = node;
			while (!label && current) {
				const parent: ReturnType<typeof ctx.parent> = ctx.parent(current);
				const index = ctx.indexOf(current);
				if (!parent || index === undefined) break;
				for (let i = index - 1; i >= 0 && !label; i--) {
					const sibling = parent.children[i];
					if (sibling.type === 'element' && /^h[1-6]$/.test(sibling.tagName)) {
						label = ctx.textContent(sibling).trim() || undefined;
					}
				}
				current = parent;
			}

			const { frontmatter } = (ctx.data as { astro?: { frontmatter?: { title?: unknown } } }).astro ?? {};
			label ??= typeof frontmatter?.title === 'string' ? frontmatter.title : undefined;

			ctx.wrapNode(node, {
				type: 'element',
				tagName: 'div',
				properties: {
					className: ['docs-table'],
					tabIndex: 0,
					role: 'region',
					...(label ? { ariaLabel: label } : {}),
				},
				children: [],
			});
		},
	},
};
