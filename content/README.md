# Writing docs

Every `.mdx` file under `content/<language>/` is a docs page. The folder structure is the navigation, and each language has its own folder with the same structure.

```text
content/
├── assets/                      ← images shared by every language: ![…](@assets/file.png)
├── en/                          ← English (the default language)
│   ├── index.mdx                → /en/                         (home section)
│   ├── styleguide.mdx           → /en/styleguide/              (unlisted, not in the sidebar)
│   ├── account/                 → "Account" section
│   │   ├── index.mdx            → /en/account/                 (first item in the section)
│   │   ├── update-account.mdx   → /en/account/update-account/
│   │   └── delete-account.mdx   → /en/account/delete-account/
│   └── guides/                  → "Guides" section
│       ├── index.mdx            → /en/guides/
│       ├── getting-started.mdx  → /en/guides/getting-started/
│       └── images.mdx           → /en/guides/images/
└── no/                          ← Norwegian: the same paths
    ├── index.mdx                → /no/
    └── …
```

`/` redirects to `/en/`. The languages are set in `src/i18n/locales.ts`.

## Languages

- **Same paths in every language.** `content/no/guides/install.mdx` is the Norwegian version of `content/en/guides/install.mdx`. The language menu switches between them.
- **Pages not translated yet still work.** If a page exists in one language only, the other languages show it anyway, with a "not translated yet" notice at the top and a language badge (for example `EN`) in the sidebar. Search engines are pointed to the original (canonical link and `noindex`), and the page is left out of search and the sitemap. The sample page `account/update-account` is English-only to show this.
- **Links don't include the language.** Write `[Install](/guides/install)`. On a Norwegian page it goes to `/no/guides/install/`, on an English page to `/en/guides/install/`. A page copied from one language to another keeps working links. Links to files (`/favicon.svg`) and links that already have a language (`/en/…`) are left alone.
- **Text outside the pages** (navbar, sidebar, search, notices) is in `src/i18n/ui.ts`. Section titles are in `src/site.config.ts`.

## Sections

- Each top-level folder is a section. Its header is not a link; it shows an icon and a title.
- Pages directly in `content/<language>/` belong to the **home** section.
- Titles, icons, and order come from `sections` in `src/site.config.ts`, with one title per language. A folder not listed there still works: it gets a title from its name and the default icon.
- Icons come from [bootstrap-icons](https://icons.getbootstrap.com). To add one, import it in `src/icons.ts` and add it to the `icons` object.
- A folder's `index.mdx` is always the first item in that folder. Because the section name is already the header, give it a `sidebarLabel` such as "Overview".
- A sub-folder becomes a small label inside its section, with its own pages underneath.
- Every section starts open. Click a section header to collapse it.

## URLs and order

- **URL** = the language, then the file path without `content/<language>/` and without `.mdx`.
- **Sidebar order** inside a section: `index.mdx` first, then lower `order` first, then alphabetical by title.
- **Previous / next** links at the bottom of each page follow the sidebar order.

## Frontmatter

Each page starts with a block like this:

```yaml
---
title: Getting started # required
description: Short summary, used by search engines and link previews.
sidebarLabel: Start # shorter text for the sidebar (default: title)
order: 1 # default 100
unlisted: false # default false; true hides the page from the sidebar and the sitemap
toc: true # default true; false hides "On this page"
draft: false # default false; true shows the page in `bun dev` only
---
```

Pages are checked against this schema at build time, so a missing `title` fails the build with a clear error.

## Writing

Use normal Markdown: headings, lists, tables, code blocks, and links. Bootstrap's **Prose** component styles it. Code blocks have a copy button, and their colors follow the light/dark theme. A table wider than the page scrolls sideways (see `src/lib/scrollable-tables.ts`).

MDX is Markdown with JavaScript expressions. In MDX text, write `{` and `<` as code (`` `{` ``) or inside a code block, otherwise the parser treats them as JSX.

## Images

Add images with Markdown: `![Alt text](@assets/screenshot.png "Optional caption")`. The guide page `/en/guides/images/` explains it in full.

- **Where:** `content/assets/` for images every language uses (`@assets/…` works from any page), or a folder next to the page for language-specific screenshots (`./screenshots/…`). Files in `public/` are not optimized.
- **What the build does:** resizes each image for the content column, makes a `srcset` up to twice that width, converts it to AVIF with a WebP fallback, and sets `width` and `height` and lazy loading. GIFs become animated WebP; SVGs are used as they are.
- **Captions:** an image alone on its line becomes a `<figure>`, and the text in quotes after the path becomes its caption.
- **Where it's set up:** `src/components/mdx/ContentImage.astro` (formats and column width), `src/lib/image-figures.ts` (figures and captions), and `image` in `astro.config.mjs`.

## Components

These work in every `.mdx` page without an import. The style guide (`/en/styleguide/`) shows each one.

| Component                     | Use it for                                    | Example                                                                 |
| ----------------------------- | --------------------------------------------- | ----------------------------------------------------------------------- |
| `<Callout>`                   | Notes and warnings                            | `<Callout type="warning" title="Back up first">…</Callout>`             |
| `<Tabs>` and `<Tab>`          | The same content in variants (OS, language)   | `<Tabs><Tab label="bun">…</Tab><Tab label="npm">…</Tab></Tabs>`         |
| `<Steps>`                     | Numbered instructions                         | Wrap a numbered Markdown list                                           |
| `<CardGrid>` and `<LinkCard>` | Links to other pages, as cards                | `<LinkCard title="Install" href="/guides/install" description="…" />`   |
| `<Badge>`                     | Small labels                                  | `<Badge type="success">New</Badge>`                                     |

- `Callout` types: `note` (default), `tip`, `warning`, `danger`. The default title is the type's name in the page language.
- `Badge` types: `primary` (default), `accent`, `success`, `danger`, `warning`, `info`, `secondary`. Variants: `subtle` (default), `solid`, `outline`. Put a badge inside a sentence or heading: on a line of its own, MDX makes it a block and it stretches to full width.
- Inside a component, leave a blank line before and after Markdown blocks (lists, code), as in the style guide.
- Don't put `<Tabs>` inside another `<Tabs>`.

To add a component, create it in `src/components/mdx/` and add it to `src/components/mdx/index.ts`.
