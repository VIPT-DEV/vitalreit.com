import type { Core } from '@strapi/strapi';
import reportFilingChecks from './document-checks/report-filing';

export default {
  /**
   * Runs before the app is initialized.
   * Registers checks that run whenever entries are saved or published (admin, REST API and seed alike).
   */
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.documents.use(reportFilingChecks(strapi));
  },

  /**
   * Runs before the app starts.
   */
  bootstrap(/* { strapi }: { strapi: Core.Strapi } */) {},
};
