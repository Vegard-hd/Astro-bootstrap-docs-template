import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

type HastPlugin = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

/**
 * Markdown puts every image inside a paragraph. When an image is alone in its
 * paragraph, this turns the paragraph into a `<figure>`, and the image's title
 * becomes the caption:
 *
 *   ![Alt text](./shot.png "Caption")  ->  <figure><img …><figcaption>Caption</figcaption></figure>
 *
 * An image inside a sentence stays where it is. Astro optimizes the image itself
 * later (see `src/components/mdx/ContentImage.astro`).
 */
export const imageFigures: HastPlugin = {
	name: 'image-figures',
	element: {
		filter: ['p'],
		visit(node, ctx) {
			const content = node.children.filter((child) => !(child.type === 'text' && child.value.trim() === ''));
			const image = content[0];
			if (content.length !== 1 || image.type !== 'element' || image.tagName !== 'img') return;

			const { title, ...properties } = image.properties;
			const caption = typeof title === 'string' && title.trim() !== '' ? title.trim() : undefined;

			ctx.replaceNode(node, {
				type: 'element',
				tagName: 'figure',
				properties: { className: ['figure', 'docs-figure'] },
				children: [
					{ type: 'element', tagName: 'img', properties, children: [] },
					...(caption
						? [
								{
									type: 'element' as const,
									tagName: 'figcaption',
									properties: { className: ['figure-caption'] },
									children: [{ type: 'text' as const, value: caption }],
								},
							]
						: []),
				],
			});
		},
	},
};
