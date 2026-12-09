import type { Core } from '@strapi/strapi';
import reportFilingChecks from './document-checks/report-filing';
import applyAdminLayout from './admin-layout';

export default {
  /**
   * Runs before the app is initialized.
   * Registers checks that run whenever entries are saved or published (admin, REST API and seed alike).
   */
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.documents.use(reportFilingChecks(strapi));
  },

  /**
   * Runs on every start, after the database and the admin's view settings are ready.
   * Applies friendly labels, help text and list columns to the admin (see src/admin-layout).
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await applyAdminLayout(strapi);
  },
};
