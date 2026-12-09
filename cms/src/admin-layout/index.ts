import type { Core } from '@strapi/strapi';
import layout from './layout.json';

/**
 * Applies friendly field labels, help text, list columns and entry headings (layout.json)
 * to the admin's Content Manager, automatically on every start (locally and on each Cloud deploy).
 *
 * Fill, don't overwrite: a setting is only changed if it is still Strapi's default or still what
 * this step set last time. Anything changed by hand in "Configure the view" is kept, and logged.
 * What was applied is remembered in Strapi's core store (key "admin-layout").
 *
 * It also gives Key figures its admin heading if it is empty.
 */
type Config = {
  settings: { mainField: string } & Record<string, unknown>;
  metadatas: Record<string, { edit: { label: string; description: string }; list: { label: string } }>;
  layouts: { list: string[] } & Record<string, unknown>;
};
type Applied = Record<string, Record<string, unknown>>;
type Layout = {
  words: Record<string, string>;
  labels: Record<string, Record<string, string>>;
  descriptions: Record<string, Record<string, string>>;
  lists: Record<string, string[]>;
  mainFields: Record<string, string>;
};

const L = layout as Layout;
const STORE = { type: 'core', name: 'admin-layout', key: 'applied' } as const;
const KEY_FIGURES_HEADING = 'Key figures';
// Strapi labels these itself.
const SYSTEM_FIELDS = new Set(['id', 'documentId', 'createdAt', 'updatedAt', 'publishedAt', 'createdBy', 'updatedBy', 'locale', 'localizations']);

/** "irContact" → "Investor Relations contact", "webcastUrl" → "Webcast URL". */
export function humanize(field: string): string {
  const words = field.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase().split(' ').map((w) => L.words[w] ?? w);
  const text = words.join(' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export default async function applyAdminLayout(strapi: Core.Strapi) {
  await strapi.db.query('api::key-figure.key-figure').updateMany({
    where: { $or: [{ title: null }, { title: '' }] },
    data: { title: KEY_FIGURES_HEADING },
  });

  const applied = ((await strapi.store.get(STORE)) as Applied | null) ?? {};
  const kept: string[] = [];
  const models = [
    ...Object.keys(strapi.contentTypes).filter((uid) => uid.startsWith('api::')).map((uid) => ({ uid, service: 'content-types' })),
    ...Object.keys(strapi.components).map((uid) => ({ uid, service: 'components' })),
  ];

  for (const { uid, service } of models) {
    const cm = strapi.plugin('content-manager').service(service);
    const model = { uid };
    const config = (await cm.findConfiguration(model)) as Config;
    const attributes = (service === 'components' ? strapi.components[uid as keyof typeof strapi.components] : strapi.contentTypes[uid as keyof typeof strapi.contentTypes])?.attributes ?? {};
    const last = applied[uid] ?? {};
    const next: Record<string, unknown> = { ...last };
    let changed = false;

    // Set a value if it is still the default or still ours; otherwise keep the hand-made change.
    const fill = (key: string, current: unknown, wanted: unknown, strapiDefault: unknown, set: () => void) => {
      if (same(current, wanted)) { next[key] = wanted; return; }
      const ours = key in last ? same(current, last[key]) : same(current, strapiDefault) || strapiDefault === undefined;
      if (!ours) { kept.push(`${uid} ${key}`); return; }
      set();
      next[key] = wanted;
      changed = true;
    };

    for (const [field, meta] of Object.entries(config.metadatas)) {
      if (!meta.edit || SYSTEM_FIELDS.has(field) || !(field in attributes)) continue;
      const label = L.labels[uid]?.[field] ?? L.labels['*']?.[field] ?? humanize(field);
      fill(`label:${field}`, meta.edit.label, label, field, () => { meta.edit.label = label; if (meta.list) meta.list.label = label; });
      const description = L.descriptions[uid]?.[field];
      if (description) fill(`help:${field}`, meta.edit.description, description, '', () => { meta.edit.description = description; });
    }
    const list = L.lists[uid];
    if (list) fill('list', config.layouts.list, list, undefined, () => { config.layouts.list = list; });
    const mainField = L.mainFields[uid];
    if (mainField) fill('mainField', config.settings.mainField, mainField, undefined, () => { config.settings.mainField = mainField; });

    if (changed) {
      const { settings, metadatas, layouts } = config;
      await cm.updateConfiguration(model, { settings, metadatas, layouts });
    }
    applied[uid] = next;
  }

  await strapi.store.set({ ...STORE, value: applied });
  if (kept.length) strapi.log.info(`Admin layout: kept ${kept.length} hand-made setting(s): ${kept.join(', ')}`);
}
