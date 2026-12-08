/* global module -- CommonJS: Strapi loads migration files with require() */
'use strict';

/**
 * Phase 3c: moves two pages to their wireframe URLs and updates links that point at the old ones.
 *   /careers           → /about/careers
 *   /capital-solutions → /healthcare-partners (title and menu label "Capital Solutions" → "Healthcare Partners")
 * The seed finds pages by path, so without this it would create duplicates at the new paths.
 * Runs once per database. Skips a move if a page already exists at the new path.
 */
const MOVES = [
  { from: '/careers', to: '/about/careers' },
  { from: '/capital-solutions', to: '/healthcare-partners', oldTitle: 'Capital Solutions', newTitle: 'Healthcare Partners' },
];

module.exports = {
  async up(knex) {
    const hasPages = await knex.schema.hasTable('pages');
    const hasLinks = await knex.schema.hasTable('components_shared_links');

    for (const { from, to, oldTitle, newTitle } of MOVES) {
      if (hasPages && !(await knex('pages').where({ path: to }).first())) {
        await knex('pages').where({ path: from }).update({ path: to });
        if (oldTitle) await knex('pages').where({ path: to, title: oldTitle }).update({ title: newTitle });
      }
      // Menus, buttons and cards all use the shared Link component.
      if (hasLinks) {
        await knex('components_shared_links').where({ url: from }).update({ url: to });
        if (oldTitle) await knex('components_shared_links').where({ url: to, label: oldTitle }).update({ label: newTitle });
      }
    }
  },
};
