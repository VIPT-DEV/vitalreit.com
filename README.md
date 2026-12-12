# vitalreit.com

Monorepo for the Vital Infrastructure website.

| Folder | App | Local URL | Hosted on |
| --- | --- | --- | --- |
| [`cms/`](cms/) | Strapi 5 (TypeScript) | http://localhost:1337/admin | Strapi Cloud (base directory `/cms`) |
| [`web/`](web/) | Next.js App Router (TypeScript) | http://localhost:3000 | Vercel (root directory `/web`) |

The two apps are independent: each has its own `package.json`, `package-lock.json` and `node_modules`. The root `package.json` only holds convenience scripts and has no dependencies, so there is nothing to install at the root.

## Prerequisites

- Node.js 22 or 24 (LTS). Strapi supports Node 22–26.
- npm 10 or later.

> **npm 12 note:** npm 12 blocks dependency install scripts unless they are approved. The approvals Strapi needs (`better-sqlite3`, `esbuild`, `@swc/core`) are recorded under `allowScripts` in `cms/package.json`, so `npm install` works without prompts. If an upgrade changes those versions, run `npm install-scripts ls` in `cms/` and approve the new versions.

## First-time setup

```sh
# 1. Install dependencies for both apps
npm run install:all

# 2. Create the Strapi env file and fill in each secret
cp cms/.env.example cms/.env
#    Generate a value for each secret (APP_KEYS needs two, comma-separated):
#    node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"

# 3. Create the Next.js env file
cp web/.env.example web/.env.local
#    STRAPI_URL=http://localhost:1337
#    STRAPI_API_TOKEN=<a read-only token: see "Connecting the site to Strapi" below>
#    REVALIDATE_SECRET and PREVIEW_SECRET can stay empty until Phase 5. Leave ALLOW_INDEXING empty.
```

`.env` and `.env.local` are git-ignored. Never commit real values; keep the `.env.example` files up to date with variable names only.

## Running locally

Run each app in its own terminal.

**Strapi** (from `cms/`, or `npm run dev:cms` from the root):

```sh
cd cms
npm run develop
```

Open http://localhost:1337/admin. On the first run, Strapi asks you to create a local admin user. Local data is stored in SQLite at `cms/.tmp/data.db` (git-ignored). To start from an empty database, stop Strapi and delete that file.

**Next.js** (from `web/`, or `npm run dev:web` from the root):

```sh
cd web
npm run dev
```

Open http://localhost:3000. Strapi must be running, seeded, with Homepage, Global and Key figures published.

### Connecting the site to Strapi

The site reads Strapi with a read-only API token, on the server only (it never reaches the browser).

1. In the Strapi admin: **Settings → API Tokens → Create new API Token**. Name `web-read`, duration **Unlimited**, type **Custom**.
2. Under Permissions, tick **find** and **findOne** for every content type (single types only have find). Nothing else.
3. Save, copy the token (it is shown once) and set `STRAPI_API_TOKEN` in `web/.env.local`.

On Vercel, set `STRAPI_URL` (the Strapi Cloud URL) and `STRAPI_API_TOKEN` (a `web-read` token created in the **Cloud** admin) in the project settings. The build reads Strapi, so it fails with a clear message if either is missing or wrong.

Content changes show on the site within about a minute (pages are cached and refreshed in the background). Instant updates on publish come in Phase 5.

### Search engines

Every page carries `noindex` and `robots.txt` disallows everything, unless `ALLOW_INDEXING=true`. Set it on the live site only, at launch. It is read at build time, so redeploy after changing it.

### Languages

English pages have no prefix (`/about`); `/en/about` redirects to `/about`. The site is ready for French at `/fr/...` but it is switched off: `/fr` addresses show the 404 page. Steps to switch it on are at the top of `web/src/lib/i18n.ts`.

## Seed data

The seed script loads the sitemap and wireframe structure (people, leadership groups, properties, pages, news topics, report types, placeholder news and placeholder single types, including the homepage's sections) through Strapi's REST API. It lives in `cms/`, so **run it from `cms/`** (or use `npm --prefix cms run seed` from the root):

```sh
cd cms
npm run seed                          # dry run: shows what would change, writes nothing
npm run seed -- --apply               # writes to local Strapi (http://localhost:1337)
npm run seed -- --apply --remote      # writes to the URL in SEED_STRAPI_URL, e.g. Strapi Cloud
```

It needs `SEED_STRAPI_URL` and `SEED_API_TOKEN` in `cms/.env`. It never overwrites edits made in Strapi and is safe to re-run. Details: [`cms/seed/README.md`](cms/seed/README.md).

## Where things are documented

| Topic | Where |
| --- | --- |
| Content types, page sections, save checks, admin labels, database migrations | [`cms/README.md`](cms/README.md) |
| Seed script and its safety rules | [`cms/seed/README.md`](cms/seed/README.md) |
| Site setup: Strapi token, search engines, languages | [Running locally](#running-locally) above |
| Brand: colours, font, sizes (one file to change for a brand guide) | [`web/src/styles/tokens.css`](web/src/styles/tokens.css); the font is loaded in [`web/src/app/layout.tsx`](web/src/app/layout.tsx) |
| Working rules for changes and pull requests | [`CLAUDE.md`](CLAUDE.md) |

## Lint, type-check and build

From the repo root (runs both apps, `cms` first):

```sh
npm run lint
npm run typecheck
npm run build
npm run check      # all three
```

Or run `npm run lint`, `npm run typecheck` or `npm run build` inside `cms/` or `web/` for a single app.

## Working rules

See [`CLAUDE.md`](CLAUDE.md). Work happens on `phase-N-<short-name>` branches (maintenance on `chore-<short-name>` branches), through pull requests that are reviewed and merged by hand.
