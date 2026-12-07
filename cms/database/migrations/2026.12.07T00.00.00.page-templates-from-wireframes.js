/* global module -- CommonJS: Strapi loads migration files with require() */
'use strict';

/**
 * Phase 3a: moves Page entries from the sitemap template values to the
 * wireframe ones. Strapi runs this once per database at startup, before it
 * syncs the schema (locally and on Strapi Cloud), and records it in the
 * strapi_migrations table so it never runs twice.
 *
 * Every row is updated: drafts, published versions and every locale.
 * Data-driven listing pages are matched by path; anything else falls back to
 * a value mapping. Old values with no mapping (e.g. "Legal") are unchanged
 * because they still exist in the new list.
 */

// Old value → new value, for pages not matched by path below.
const BY_VALUE = {
  'Section landing': 'Sections',
  'Content detail': 'Sections',
  'Content listing': 'Sections',
};

// Listing pages whose data template is new in Phase 3a.
const BY_PATH = {
  '/about/leadership-board': 'Leadership',
  '/investors/news-events': 'News listing',
  '/investors/reports-filings': 'Reports and filings',
};

module.exports = {
  async up(knex) {
    // A fresh database has no pages table yet: nothing to move.
    if (!(await knex.schema.hasTable('pages'))) return;

    for (const [path, template] of Object.entries(BY_PATH)) {
      await knex('pages').where({ path }).update({ template });
    }
    for (const [from, to] of Object.entries(BY_VALUE)) {
      await knex('pages').where({ template: from }).update({ template: to });
    }
  },
};
