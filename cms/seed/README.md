# Seed data

Loads the sitemap's structure and records into Strapi through its REST API:

| File | What | Matched on |
| --- | --- | --- |
| `data/people.json` | 16 leadership profiles (name, slug, title) | slug |
| `data/leadership-groups.json` | 3 groups from the wireframes (Executive, Corporate, Board of Trustees), members in wireframe order | name |
| `data/properties.json` | 105 properties (name, slug, city, region, country) | slug |
| `data/pages.json` | 19 fixed pages (title, path, template; body left empty) | path |
| `data/news-topics.json` | 9 news topics from the wireframes | slug |
| `data/report-types.json` | 8 rows of the Reports & Filings table, in order | name |
| `data/news-placeholders.json` | 5 **placeholder** news items so the homepage's Latest news can be reviewed. Titles start with "PLACEHOLDER" and slugs with `placeholder-`. **Delete them in Strapi before launch** (and from this file once real news arrives). | slug |
| `data/glossary-terms.json` | 24 terms and definitions from the 6.6 Glossary wireframe. The definition is only set when a term is created; edits made in Strapi are never compared or overwritten, even with `--update`. | term |
| `data/singles.json` | Homepage (hero, key figures, featured properties, latest news, leasing and tenant support, from the wireframe); Contact (form, Investor Relations contact, head office map); Global (site name, menus, supplemental schedule link, tagline, newsletter text, Investor Relations contact, support cards, copyright); Key figures (wireframe values) | — |

Data is copied exactly as Vital provided it in the sitemap, including spelling. Fix it in Strapi afterwards; the script will not undo those fixes (see below).

## Safety rules

- **Dry run by default.** Without `--apply`, nothing is written; the script prints what it would create and which existing entries differ.
- **Checks before anything is sent:** expected counts per country, 16 people, 19 pages, valid and unique slugs and paths, no reserved property slugs (`our-properties`, `developments`), every group member exists, news topic slugs are valid and unique, report types have a valid frequency and unique names and orders, placeholder news is clearly marked and uses existing topics, glossary terms are unique and have a definition, homepage featured properties exist, property types are dropdown values, map coordinates are in range.
- **`--apply` only creates missing entries**, and publishes them. New properties get stage "Completed".
- **Existing entries are never changed by `--apply`.** If someone has edited a seeded field in Strapi, the script reports the difference and leaves it alone.
- **`--apply --update`** overwrites the seeded fields of differing entries with the JSON values, **as drafts only**. Someone has to review and click Publish in the admin. Nothing else on the entry (images, descriptions, SEO, unpublished edits) is touched or published.
- **Single types (Homepage, Contact, Global, Key figures) are created if they don't exist yet.** If one exists, `--apply` fills only its seeded fields that are still empty, **as a draft** for someone to review and publish. A field with content is never overwritten. The dry run lists the fields it would fill.
- **Only localhost by default.** `--apply` against any other URL also needs `--remote`.
- Safe to re-run: a second `--apply` creates nothing.

## Running it locally

1. Start Strapi: `npm run develop` (in `cms/`).
2. Create a token: admin → **Settings → API Tokens → Create new API Token**. Name `seed-import`, duration **7 days**, type **Full access**. Copy the token: it is shown once.
3. Add to `cms/.env` (git-ignored):
   ```
   SEED_API_TOKEN=<the token>
   ```
   `SEED_STRAPI_URL` defaults to `http://localhost:1337`.
4. Dry run, read the output:
   ```
   npm run seed
   ```
5. Write:
   ```
   npm run seed -- --apply
   ```
6. Run `npm run seed` again: everything should say unchanged.

## Running it against Strapi Cloud

Only after the local run looks right.

1. In the **Cloud** admin, create a `seed-import` token as above (7 days, Full access).
2. In `cms/.env`, set `SEED_STRAPI_URL=https://<your-project>.strapiapp.com` and `SEED_API_TOKEN=<cloud token>`.
3. `npm run seed` (dry run), check the target URL at the top of the output, then `npm run seed -- --apply --remote`.
4. Set `cms/.env` back to local values and delete the Cloud token once seeding is confirmed.

## Changing the data

Edit the JSON files and open a PR. For people and properties, the slug is the URL: changing it in JSON creates a new entry rather than renaming the old one.
