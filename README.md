# Astro + Bootstrap 6 docs template

A documentation site in two languages, Norwegian and English. You write pages in MDX, and the folders become the sidebar. Built with [Astro](https://docs.astro.build) and [Bootstrap 6](https://getbootstrap.com) (alpha).

- **Two languages, both prefixed:** `/en/…` and `/no/…`, with `/` redirecting to `/en/`. Pages that aren't translated yet fall back to the original with a notice.
- **Bootstrap 6 UI:** the navbar, a sidebar that turns into a drawer on small screens, "On this page" with scrollspy, breadcrumbs, previous/next links, and language and theme menus. Page text is styled by Bootstrap's Prose component.
- **MDX components** without imports: `Callout`, `Tabs`, `Steps`, `LinkCard`, and `Badge`.
- **Optimized images** from plain Markdown: resized for the content column, served as AVIF with a WebP fallback, with `srcset`, `width`/`height`, and lazy loading. An image on its own line becomes a figure with an optional caption.
- **Search** with [Pagefind](https://pagefind.app), with a separate index per language.
- **Light, dark, and auto themes.** Code blocks follow the theme.
- **SEO:** canonical and hreflang links, Open Graph tags, `sitemap.xml` with language alternates, and `robots.txt`.

## Commands

| Command           | Action                                                                     |
| ----------------- | -------------------------------------------------------------------------- |
| `bun install`     | Install dependencies                                                       |
| `bun run dev`     | Start the dev server at `localhost:4321`. Search isn't available here       |
| `bun run build`   | Build the site to `dist/` and the search index to `dist/pagefind/`         |
| `bun run preview` | Serve `dist/` locally, with search                                         |
| `bun run check`   | Type-check, including missing UI translations                              |

## Where to change things

| What                                         | Where                     |
| -------------------------------------------- | ------------------------- |
| Pages                                        | `content/<language>/` (see `content/README.md`) |
| Images shared by every language              | `content/assets/` (written as `@assets/…`)      |
| Image formats, sizes, and captions           | `src/components/mdx/ContentImage.astro`, `src/lib/image-figures.ts` |
| Site name, description, sidebar sections     | `src/site.config.ts`      |
| Languages and the default language           | `src/i18n/locales.ts`     |
| Navbar, sidebar, and notice text             | `src/i18n/ui.ts`          |
| Brand colors and Bootstrap modules           | `src/styles/main.scss`    |
| Layout styles                                | `src/styles/docs.scss`    |
| MDX components                               | `src/components/mdx/`     |
| Icons                                        | `src/icons.ts`            |

## Deploying

`bun run build` writes a static site to `dist/`. Serving it is up to your host or proxy; the template contains no server or proxy setup.

- Set `SITE_URL` to the public address when you build (for example `SITE_URL=https://docs.example.com bun run build`). It's used for canonical links, hreflang links, and the sitemap.
- Serve `dist/404.html` for unknown URLs. It shows the message in the language of the URL.
- `dist/index.html` redirects `/` to `/en/` with a meta refresh. If your proxy can redirect, a `301` from `/` to `/en/` is faster.

## Adding a language

1. Add its code to `locales` in `src/i18n/locales.ts`, with a label and an `og:locale`.
2. Create `content/<code>/`. Pages you haven't translated yet fall back to the default language.
3. Run `bun run check`. It lists the places that still need text in the new language: `src/i18n/ui.ts` and the section titles in `src/site.config.ts`.
