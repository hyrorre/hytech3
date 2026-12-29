# EmDash Blog Template (Cloudflare)

A clean, minimal blog built with [EmDash](https://github.com/emdash-cms/emdash) and deployed on Cloudflare Workers with D1 and R2.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/emdash-cms/templates/tree/main/blog-cloudflare)

![Blog template homepage](https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/blog/latest/homepage-light-desktop.jpg)

## What's Included

- Featured post hero on the homepage
- Post archive with reading time estimates
- Category and tag archives
- Full-text search
- RSS feed
- SEO metadata and JSON-LD
- Dark/light mode
- Forms plugin and webhook notifier

## Pages

| Page | Route |
|---|---|
| Homepage | `/` |
| All posts | `/posts` |
| Single post | `/posts/:slug` |
| Category archive | `/category/:slug` |
| Tag archive | `/tag/:slug` |
| Search | `/search` |
| Static pages | `/pages/:slug` |
| 404 | fallback |

## Screenshots

| | Desktop | Mobile |
|---|---|---|
| Light | ![homepage light desktop](https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/blog/latest/homepage-light-desktop.jpg) | ![homepage light mobile](https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/blog/latest/homepage-light-mobile.jpg) |
| Dark | ![homepage dark desktop](https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/blog/latest/homepage-dark-desktop.jpg) | ![homepage dark mobile](https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/blog/latest/homepage-dark-mobile.jpg) |

## Infrastructure

- **Runtime:** Cloudflare Workers
- **Database:** D1
- **Storage:** R2
- **Framework:** Astro with `@astrojs/cloudflare`

## Local Development

Use Node.js 22.23.4 or newer. The repository tracks `bun.lock`. To reproduce the tested dependency versions, use Bun 1.5 and run the following commands.

```bash
bun install --frozen-lockfile
bun run typecheck
bun run dev
```

The Cloudflare adapter uses local D1 during development. The `bootstrap` script targets a separate SQLite file (`data.db`).

The `overrides` in `package.json` select security fixes for the HTML and CSS parsers used by EmDash and SVGO. Review them when upgrading those dependencies. Keep `css-select` compatible with `domutils` and run `bun audit` after updating the lockfile.

## Deploying

Before the first deployment from EmDash 0.10 to 1.8, back up D1. EmDash runs database migrations automatically at runtime. Check the Worker bundle and bindings locally before deploying.

```bash
bun run build
bunx wrangler deploy --dry-run
```

Run `bun run deploy` to publish. Keep `@astrojs/cloudflare` on 14.x while the project uses `wrangler.jsonc`. Version 15 requires migrating to `cloudflare.config.ts`.

## See Also

- [Node.js variant](../blog) -- same template using SQLite and local file storage
- [All templates](../)
- [EmDash documentation](https://github.com/emdash-cms/emdash/tree/main/docs)
