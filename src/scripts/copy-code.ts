// Adds a copy button to every code block. Labels come from the page language,
// through data attributes on <html> set by Layout.astro.
const root = document.documentElement;
const copyLabel = root.dataset.copyLabel ?? 'Copy';
const copiedLabel = root.dataset.copiedLabel ?? 'Copied';

for (const pre of document.querySelectorAll<HTMLPreElement>('.docs-content pre')) {
	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'btn-subtle btn-sm docs-copy-button';
	button.textContent = copyLabel;

	button.addEventListener('click', async () => {
		const code = pre.querySelector('code') ?? pre;
		try {
			await navigator.clipboard.writeText(code.textContent ?? '');
			button.textContent = copiedLabel;
		} catch {
			return; // clipboard blocked (for example on plain http); leave the label as is
		}
		setTimeout(() => (button.textContent = copyLabel), 2000);
	});

	const wrapper = document.createElement('div');
	wrapper.className = 'docs-code';
	pre.replaceWith(wrapper);
	wrapper.append(pre, button);
}
