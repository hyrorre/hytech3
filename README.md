# EmDash Blog Template (Cloudflare)

This Japanese blog runs on Cloudflare Workers with D1 and R2. It incorporates changes from the [EmDash 1.8 Cloudflare blog template](https://github.com/emdash-cms/templates/tree/97f59b299a35a4459b2a3ede6d34243d1ab44070/blog-cloudflare) while keeping the existing layout, Noto Sans JP, and YYYY-MM-DD dates.

## What's Included

- Featured post hero on the homepage and bordered cards with hover and keyboard focus states
- Optional thumbnails in the post list and article titles above the featured image
- Reading time estimates and paginated post, category, and tag archives (20 posts per page)
- Header search with live suggestions on desktop (Ctrl/⌘ + K) and a search link on mobile
- Full-text search across posts and pages with highlighted matches (30 results per page)
- Japanese RSS feed
- Draft previews and SEO metadata for posts and pages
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
node --test
bun run dev
```

The Cloudflare adapter uses local D1 during development. The `bootstrap` script targets a separate SQLite file (`data.db`).

The `overrides` in `package.json` select security fixes for the HTML and CSS parsers used by EmDash and SVGO. Review them when upgrading those dependencies. Keep `css-select` compatible with `domutils` and run `bun audit` after updating the lockfile.

## Upgrading an existing D1 blog

New blogs get the collection settings from `seed/seed.json` during setup. For an existing blog, back up D1 before upgrading EmDash. Let EmDash finish its automatic migrations on the first request to version 1.8. Do not re-seed a live blog.

The [collection upgrade](scripts/upgrade-blog-collections.sql) enables draft previews for posts and pages and the SEO panel for pages. It fills in missing URL patterns with `/posts/{slug}` and `/pages/{slug}`. It preserves custom patterns, other collection features and existing content. You can safely run it more than once.

Test against an initialized local D1 database first.

```bash
bunx wrangler d1 execute DB --local --file scripts/upgrade-blog-collections.sql
```

After verifying the backup and confirming that `DB` points to the intended database (`hytech-db` in `wrangler.jsonc`), apply the same settings to the remote database.

```bash
bunx wrangler d1 execute DB --remote --file scripts/upgrade-blog-collections.sql
```

Open a draft in the admin panel and check that Preview opens the correct URL. The public URL must still return 404 for an unpublished draft. Check the SEO panel on a page as well.

## Deploying

For an upgrade from EmDash 0.10, follow the [existing D1 blog instructions](#upgrading-an-existing-d1-blog) above. Check the Worker bundle and bindings locally before deploying.

```bash
bun run build
bunx wrangler deploy --dry-run
```

Run `bun run deploy` to publish. Keep `@astrojs/cloudflare` on 14.x while the project uses `wrangler.jsonc`. Version 15 requires migrating to `cloudflare.config.ts`.

## See Also

- [Upstream templates](https://github.com/emdash-cms/templates)
- [EmDash documentation](https://github.com/emdash-cms/emdash/tree/main/docs)
