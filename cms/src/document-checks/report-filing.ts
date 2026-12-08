import type { Core, Modules } from '@strapi/strapi';
import { errors } from '@strapi/utils';

/**
 * Checks a Report / Filing before it is saved or published, so each cell of the
 * Reports & Filings table has at most one document:
 *  - the period must suit the document type (Q1–Q4 for Quarterly types, Annual for Annual ones);
 *  - no other report in the same language has the same type, year and period.
 * Drafts without a document type can be saved; publishing needs one.
 */
const REPORT = 'api::report-filing.report-filing';
const TYPE = 'api::report-type.report-type';
const ACTIONS = ['create', 'update', 'publish'];

type Ref = { id?: number; documentId?: string } | null | undefined;
type TypeRow = { id: number; documentId: string; name: string; frequency: 'Quarterly' | 'Annual' };

/** Reads a relation value in any shape the REST API or admin sends. undefined = not being changed. */
function readRef(value: unknown): Ref {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value === 'string') return { documentId: value };
  if (typeof value === 'number') return { id: value };
  if (Array.isArray(value)) return value.length ? readRef(value[value.length - 1]) : null;
  if (typeof value === 'object') {
    const v = value as Record<string, unknown>;
    if (Array.isArray(v.set)) return readRef(v.set);
    if (Array.isArray(v.connect) && v.connect.length) return readRef(v.connect);
    if (Array.isArray(v.disconnect) && v.disconnect.length) return null;
    if (v.documentId || v.id) return { documentId: v.documentId as string | undefined, id: v.id as number | undefined };
  }
  return undefined;
}

export default (strapi: Core.Strapi): Modules.Documents.Middleware.Middleware => async (ctx, next) => {
  if (ctx.uid !== REPORT || !ACTIONS.includes(ctx.action)) return next();

  const params = ctx.params as { documentId?: string; locale?: string; status?: string; data?: Record<string, unknown> };
  const locale = typeof params.locale === 'string' && params.locale !== '*'
    ? params.locale
    : await strapi.plugin('i18n').service('locales').getDefaultLocale();
  const data = params.data ?? {};

  // The draft as it is now (for update and publish), so partial updates are checked as a whole.
  const current = params.documentId
    ? await strapi.db.query(REPORT).findOne({
      where: { documentId: params.documentId, locale, publishedAt: null },
      populate: { reportType: { select: ['id', 'documentId'] } },
    })
    : null;

  const incoming = ctx.action === 'publish' ? undefined : readRef(data.reportType);
  const ref: Ref = incoming === undefined ? current?.reportType : incoming;
  const year = ctx.action === 'publish' || data.year === undefined ? current?.year : Number(data.year);
  const period = ctx.action === 'publish' || data.period === undefined ? current?.period : data.period;
  const title = (data.title as string | undefined) ?? current?.title ?? 'This report';
  const publishing = ctx.action === 'publish' || params.status === 'published';

  if (!ref?.id && !ref?.documentId) {
    if (publishing) throw new errors.ValidationError(`${title}: choose a document type before publishing.`);
    return next();
  }

  const type: TypeRow | null = await strapi.db.query(TYPE).findOne({
    where: ref.documentId ? { documentId: ref.documentId } : { id: ref.id },
    select: ['id', 'documentId', 'name', 'frequency'],
  });
  if (!type) return next();

  if (period) {
    const quarterly = type.frequency === 'Quarterly';
    if (quarterly === (period === 'Annual')) {
      throw new errors.ValidationError(
        `${type.name} is ${type.frequency.toLowerCase()}, so its period must be ${quarterly ? 'Q1, Q2, Q3 or Q4' : 'Annual'}.`,
      );
    }
  }

  if (year && period) {
    const clash = await strapi.db.query(REPORT).findOne({
      where: {
        locale, year, period,
        reportType: { documentId: type.documentId },
        ...(params.documentId ? { documentId: { $ne: params.documentId } } : {}),
      },
      select: ['title'],
    });
    if (clash) {
      throw new errors.ValidationError(
        `There is already a ${type.name} for ${period === 'Annual' ? year : `${period} ${year}`} ("${clash.title}"). Edit that entry instead.`,
      );
    }
  }

  return next();
};
