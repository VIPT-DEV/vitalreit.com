// Seeds Strapi with the sitemap's people, leadership groups, properties, pages,
// news topics, report types, placeholder news, glossary terms and placeholder single types, through the REST API. See seed/README.md.
//
//   npm run seed                       dry run: prints what would change, writes nothing
//   npm run seed -- --apply            creates (and publishes) missing entries, and fills
//                                      empty fields of existing single types (as drafts)
//   npm run seed -- --apply --update   also overwrites seeded fields that differ (as drafts)
//   add --remote to allow --apply against anything other than localhost

/* global process, console, fetch, URL, structuredClone -- Node.js script, run directly with node (no build step) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const cmsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (...parts) => JSON.parse(fs.readFileSync(path.join(cmsDir, ...parts), 'utf8'));
const LOCALE = 'en';

// ---------- arguments and environment ----------

const KNOWN_FLAGS = ['--apply', '--update', '--remote', '--help'];
const flags = new Set(process.argv.slice(2));
for (const f of flags) if (!KNOWN_FLAGS.includes(f)) fail(`Unknown option ${f}. Options: ${KNOWN_FLAGS.join(' ')}`);
if (flags.has('--help')) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(0, 8).join('\n'));
  process.exit(0);
}
const APPLY = flags.has('--apply');
const UPDATE = flags.has('--update');
if (UPDATE && !APPLY) fail('--update only works together with --apply. A plain dry run already lists the differences.');

const envFile = path.join(cmsDir, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);
const BASE_URL = (process.env.SEED_STRAPI_URL || 'http://localhost:1337').replace(/\/+$/, '');
const TOKEN = process.env.SEED_API_TOKEN;
if (!TOKEN) fail('SEED_API_TOKEN is not set. Create a token in Strapi (Settings → API Tokens) and add it to cms/.env. See seed/README.md.');

const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(BASE_URL).hostname);
if (APPLY && !isLocal && !flags.has('--remote')) {
  fail(`${BASE_URL} is not localhost. To write to it, add --remote (and double-check the URL first).`);
}

// ---------- data, checked against the schemas before anything is sent ----------

const data = {
  people: readJson('seed', 'data', 'people.json'),
  groups: readJson('seed', 'data', 'leadership-groups.json'),
  properties: readJson('seed', 'data', 'properties.json'),
  pages: readJson('seed', 'data', 'pages.json'),
  topics: readJson('seed', 'data', 'news-topics.json'),
  reportTypes: readJson('seed', 'data', 'report-types.json'),
  news: readJson('seed', 'data', 'news-placeholders.json'),
  glossary: readJson('seed', 'data', 'glossary-terms.json'),
  singles: readJson('seed', 'data', 'singles.json'),
};
validate(data);

// ---------- run ----------

console.log(`Target: ${BASE_URL}${isLocal ? ' (local)' : ' (REMOTE)'}`);
console.log(`Mode:   ${APPLY ? (UPDATE ? 'APPLY + UPDATE' : 'APPLY (create missing only)') : 'dry run (nothing is written)'}\n`);

const summary = [];
try {
  await run();
  report();
} catch (e) {
  console.error(`\nStopped: ${e.message}`);
  // Not process.exit(): exiting while fetch connections close crashes Node on Windows.
  process.exitCode = 1;
}

async function run() {
  const peopleIds = await syncCollection({
    label: 'People', plural: 'people', key: 'slug', fields: ['name', 'slug', 'title'], items: data.people,
  });
  await syncCollection({
    label: 'Leadership groups', plural: 'leadership-groups', key: 'name', fields: ['name', 'order'], items: data.groups,
    relation: { field: 'members', keyField: 'slug', ids: peopleIds },
  });
  const propertyIds = await syncCollection({
    label: 'Properties', plural: 'properties', key: 'slug', fields: ['name', 'slug', 'city', 'region', 'country'], items: data.properties,
    createDefaults: { stage: 'Completed' },
  });
  await syncCollection({
    label: 'Pages', plural: 'pages', key: 'path', fields: ['title', 'path', 'template'], items: data.pages,
  });
  const topicIds = await syncCollection({
    label: 'News topics', plural: 'news-topics', key: 'slug', fields: ['name', 'slug'], items: data.topics,
  });
  await syncCollection({
    label: 'Report types', plural: 'report-types', key: 'name', fields: ['name', 'frequency', 'order'], items: data.reportTypes,
  });
  await syncCollection({
    label: 'News (placeholders)', plural: 'news-events', key: 'slug', fields: ['title', 'slug', 'date', 'type', 'summary'], items: data.news,
    relation: { field: 'topics', keyField: 'slug', ids: topicIds },
  });
  // Glossary terms have no slug: matched on the term. The definition (rich text) is only set when a term is created, never compared.
  await syncCollection({
    label: 'Glossary terms', plural: 'glossary-terms', key: 'term', fields: ['term'], items: data.glossary,
    createExtra: (item) => ({ definition: [{ type: 'paragraph', children: [{ type: 'text', text: item.definition }] }] }),
  });
  // Single types name people and properties by slug; Strapi needs their documentId.
  const singles = structuredClone(data.singles);
  for (const section of singles.homepage?.sections ?? []) {
    for (const item of section.items ?? []) {
      if (!item.property) continue;
      if (propertyIds.has(item.property)) item.property = propertyIds.get(item.property);
      else delete item.property; // dry run on an empty database: the property doesn't exist yet
    }
  }
  const ir = singles.global?.irContact;
  if (ir?.person) {
    if (peopleIds.has(ir.person)) ir.person = peopleIds.get(ir.person);
    else delete ir.person; // dry run on an empty database: the person doesn't exist yet
  }
  for (const [name, values] of Object.entries(singles)) await syncSingle(name, values);
}

function report() {
  console.log('\nSummary');
  for (const line of summary) console.log(`  ${line}`);
  const differing = summary.reduce((n, l) => n + Number(l.match(/(\d+) differ/)?.[1] ?? 0), 0);
  if (differing && !UPDATE) {
    console.log(`\n${differing} existing entries differ from the seed data and were left alone, so edits made in Strapi are kept.`);
    console.log('To overwrite those fields with the seed data, run again with --apply --update.');
  }
  if (UPDATE && differing) console.log('\nUpdated entries were saved as drafts. Review them in the Strapi admin and click Publish.');
  if (APPLY && summary.some((l) => l.includes('filled (draft)'))) {
    console.log('\nEmpty fields of existing single types were filled as drafts. Review them in the Strapi admin and click Publish.');
  }
  if (!APPLY) console.log('\nDry run only. Run with --apply to write.');
}

// ---------- sync helpers ----------

/**
 * Creates missing entries (published) and reports entries whose seeded fields differ.
 * With --update, writes the seeded fields of differing entries to their draft.
 * Returns a map of key → documentId (for relations), including entries created now.
 */
async function syncCollection({ label, plural, key, fields, items, relation, createDefaults = {}, createExtra = () => ({}) }) {
  const query = { fields: [...new Set([key, ...fields])] };
  if (relation) query.populate = { [relation.field]: { fields: [relation.keyField] } };
  const existing = new Map((await fetchAll(plural, query)).map((e) => [e[key], e]));

  const ids = new Map([...existing].map(([k, e]) => [k, e.documentId]));
  let created = 0, unchanged = 0, differ = 0;
  console.log(label);

  for (const item of items) {
    const current = existing.get(item[key]);
    const payload = Object.fromEntries(fields.map((f) => [f, item[f]]));
    const relKeys = relation ? item[relation.field] : null;
    const relIds = () => relKeys.map((k) => {
      const id = relation.ids.get(k);
      if (!id) throw new Error(`${label} "${item[key]}": ${relation.field} "${k}" does not exist in Strapi yet.`);
      return id;
    });

    if (!current) {
      created++;
      console.log(`  + ${item[key]}`);
      if (APPLY) {
        const body = { ...createDefaults, ...createExtra(item), ...payload };
        if (relation) body[relation.field] = { set: relIds() };
        const res = await api('POST', plural, { status: 'published' }, body);
        ids.set(item[key], res.data.documentId);
      }
      continue;
    }

    const diffs = fields
      .filter((f) => (current[f] ?? null) !== (item[f] ?? null))
      .map((f) => `${f}: Strapi has ${JSON.stringify(current[f] ?? null)}, seed has ${JSON.stringify(item[f] ?? null)}`);
    if (relation) {
      const have = (current[relation.field] ?? []).map((r) => r[relation.keyField]);
      if (JSON.stringify(have) !== JSON.stringify(relKeys)) {
        diffs.push(`${relation.field}: Strapi has [${have.join(', ')}], seed has [${relKeys.join(', ')}]`);
      }
    }
    if (!diffs.length) {
      unchanged++;
      continue;
    }
    differ++;
    console.log(`  ~ ${item[key]}${UPDATE ? ' (updating draft)' : ' (left alone)'}`);
    for (const d of diffs) console.log(`      ${d}`);
    if (APPLY && UPDATE) {
      const body = { ...payload };
      if (relation) body[relation.field] = { set: relIds() };
      await api('PUT', `${plural}/${current.documentId}`, { status: 'draft' }, body);
    }
  }

  const verb = APPLY ? 'created' : 'to create';
  summary.push(`${label.padEnd(18)} ${created} ${verb}, ${unchanged} unchanged, ${differ} differ${APPLY && UPDATE && differ ? ' (drafts updated)' : ''}`);
  if (!created && !differ) console.log('  (all unchanged)');
  return ids;
}

/**
 * Creates (and publishes) a single type that has never been saved. If it exists,
 * fills only the seeded fields that are still empty, as a draft for someone to
 * review and publish. Never overwrites a field that has content.
 */
async function syncSingle(name, values) {
  // Declared in here, not at the top level: run() starts before later top-level constants exist.
  const labels = { homepage: 'Homepage', contact: 'Contact', global: 'Global', 'key-figure': 'Key figures' };
  const isEmpty = (v) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
  const current = await api('GET', name, { status: 'draft', populate: '*' }, undefined, { allow404: true });
  const label = labels[name] ?? name;
  console.log(label);
  if (!current?.data) {
    console.log('  + placeholder');
    if (APPLY) await api('PUT', name, { status: 'published' }, values);
    summary.push(`${label.padEnd(18)} ${APPLY ? 'created' : 'to create'}`);
    return;
  }
  const empty = Object.keys(values).filter((f) => isEmpty(current.data[f]));
  if (!empty.length) {
    console.log('  = exists, left alone');
    summary.push(`${label.padEnd(18)} exists, left alone`);
    return;
  }
  console.log(`  ~ exists; empty fields to fill (as a draft): ${empty.join(', ')}`);
  if (APPLY) await api('PUT', name, { status: 'draft' }, Object.fromEntries(empty.map((f) => [f, values[f]])));
  summary.push(`${label.padEnd(18)} exists, ${empty.length} empty field${empty.length === 1 ? '' : 's'} ${APPLY ? 'filled (draft)' : 'to fill'}`);
}

// ---------- REST ----------

async function fetchAll(plural, query) {
  const all = [];
  for (let page = 1; ; page++) {
    const res = await api('GET', plural, { ...query, status: 'draft', pagination: { page, pageSize: 100 } });
    all.push(...res.data);
    if (page >= (res.meta?.pagination?.pageCount ?? 1)) return all;
  }
}

async function api(method, route, query = {}, data, { allow404 = false } = {}) {
  const url = `${BASE_URL}/api/${route}?${toQuery({ locale: LOCALE, ...query })}`;
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
      body: data === undefined ? undefined : JSON.stringify({ data }),
    });
  } catch (e) {
    throw new Error(`Cannot reach ${BASE_URL} (${e.cause?.code ?? e.message}). Is Strapi running?`, { cause: e });
  }
  if (allow404 && res.status === 404) return null;
  const text = await res.text();
  if (!res.ok) {
    const hint = res.status === 401 || res.status === 403 ? ' Check SEED_API_TOKEN: it needs Full access.' : '';
    throw new Error(`${method} /api/${route} → ${res.status}.${hint}\n${text}`);
  }
  return text ? JSON.parse(text) : null;
}

/** Encodes nested objects and arrays the way Strapi expects (qs "brackets" style). */
function toQuery(obj, prefix = '') {
  const parts = [];
  for (const [k, v] of Object.entries(obj)) {
    const name = prefix ? `${prefix}[${k}]` : k;
    if (v === undefined) continue;
    if (Array.isArray(v)) v.forEach((x, i) => parts.push(`${encodeURIComponent(`${name}[${i}]`)}=${encodeURIComponent(x)}`));
    else if (v && typeof v === 'object') parts.push(toQuery(v, name));
    else parts.push(`${encodeURIComponent(name)}=${encodeURIComponent(v)}`);
  }
  return parts.filter(Boolean).join('&');
}

// ---------- validation ----------

function validate({ people, groups, properties, pages, topics, reportTypes, news, glossary, singles }) {
  const errors = [];
  const schema = (type) => readJson('src', 'api', type, 'content-types', type, 'schema.json').attributes;
  const property = schema('property');
  const page = schema('page');
  const slugRe = new RegExp(schema('person').slug.regex);

  const EXPECTED_COUNTRIES = { Canada: 46, 'United States': 12, Brazil: 8, Netherlands: 4, Germany: 10, Australia: 25 };
  const counts = {};
  for (const p of properties) counts[p.country] = (counts[p.country] ?? 0) + 1;
  for (const [c, n] of Object.entries(EXPECTED_COUNTRIES)) if (counts[c] !== n) errors.push(`${c}: expected ${n} properties, found ${counts[c] ?? 0}`);
  for (const c of Object.keys(counts)) if (!property.country.enum.includes(c)) errors.push(`Unknown country "${c}"`);

  const propertySlugRe = new RegExp(property.slug.regex);
  for (const p of properties) {
    if (!propertySlugRe.test(p.slug)) errors.push(`Property slug "${p.slug}" is invalid or reserved`);
    if (!p.name || !p.city) errors.push(`Property "${p.slug}" is missing a name or city`);
    if (p.propertyType && !property.propertyType.enum.includes(p.propertyType)) errors.push(`Property "${p.slug}" has unknown type "${p.propertyType}"`);
  }
  dupes(properties.map((p) => p.slug), 'property slug', errors);

  if (people.length !== 16) errors.push(`Expected 16 people, found ${people.length}`);
  for (const p of people) if (!slugRe.test(p.slug)) errors.push(`Person slug "${p.slug}" is invalid`);
  dupes(people.map((p) => p.slug), 'person slug', errors);

  const slugs = new Set(people.map((p) => p.slug));
  const inAGroup = new Set();
  for (const g of groups) for (const m of g.members) {
    if (!slugs.has(m)) errors.push(`Group "${g.name}" lists unknown person "${m}"`);
    inAGroup.add(m);
  }
  for (const s of slugs) if (!inAGroup.has(s)) errors.push(`Person "${s}" is not in any group`);
  dupes(groups.map((g) => g.name), 'group name', errors);

  if (pages.length !== 19) errors.push(`Expected 19 pages, found ${pages.length}`);
  const pathRe = new RegExp(page.path.regex);
  for (const p of pages) {
    if (!pathRe.test(p.path)) errors.push(`Page path "${p.path}" is invalid`);
    if (!page.template.enum.includes(p.template)) errors.push(`Page "${p.path}" has unknown template "${p.template}"`);
  }
  dupes(pages.map((p) => p.path), 'page path', errors);

  const topicSlugRe = new RegExp(schema('news-topic').slug.regex);
  for (const t of topics) if (!t.name || !topicSlugRe.test(t.slug)) errors.push(`News topic "${t.name}" has a missing name or an invalid slug "${t.slug}"`);
  dupes(topics.map((t) => t.slug), 'news topic slug', errors);

  const frequencies = schema('report-type').frequency.enum;
  for (const t of reportTypes) {
    if (!t.name) errors.push('A report type has no name');
    if (!frequencies.includes(t.frequency)) errors.push(`Report type "${t.name}" has unknown frequency "${t.frequency}"`);
    if (!Number.isInteger(t.order)) errors.push(`Report type "${t.name}" needs a whole-number order`);
  }
  dupes(reportTypes.map((t) => t.name), 'report type name', errors);
  dupes(reportTypes.map((t) => t.order), 'report type order', errors);

  for (const g of glossary) if (!g.term?.trim() || !g.definition?.trim()) errors.push(`Glossary term "${g.term ?? ''}" needs a term and a definition`);
  dupes(glossary.map((g) => g.term), 'glossary term', errors);

  // Placeholder news must say so, so it can't be mistaken for a real announcement.
  const newsSlugRe = new RegExp(schema('news-event').slug.regex);
  const topicSlugs = new Set(topics.map((t) => t.slug));
  for (const n of news) {
    if (!n.title?.startsWith('PLACEHOLDER')) errors.push(`News "${n.slug}": placeholder titles must start with "PLACEHOLDER"`);
    if (!newsSlugRe.test(n.slug) || !n.slug.startsWith('placeholder-')) errors.push(`News "${n.slug}": slug must be valid and start with "placeholder-"`);
    for (const t of n.topics ?? []) if (!topicSlugs.has(t)) errors.push(`News "${n.slug}" lists unknown topic "${t}"`);
  }
  dupes(news.map((n) => n.slug), 'news slug', errors);
  const propertySlugs = new Set(properties.map((p) => p.slug));
  for (const section of singles.homepage?.sections ?? []) {
    for (const item of section.items ?? []) if (item.property && !propertySlugs.has(item.property)) errors.push(`Homepage lists unknown property "${item.property}"`);
  }

  const irPerson = singles.global?.irContact?.person;
  if (irPerson && !slugs.has(irPerson)) errors.push(`Global Investor Relations contact lists unknown person "${irPerson}"`);
  for (const chart of ['regionalSpread', 'assetMix']) {
    const segments = singles['key-figure']?.[chart]?.segments ?? [];
    const total = segments.reduce((sum, s) => sum + s.percent, 0);
    if (segments.length && Math.abs(total - 100) > 0.01) errors.push(`Key figures ${chart}: segments add up to ${total}%, not 100%`);
  }

  for (const [name, values] of Object.entries(singles)) {
    for (const s of values.sections ?? []) {
      if (s.__component !== 'sections.map') continue;
      const ok = (v, max) => typeof v === 'number' && Math.abs(v) <= max;
      if (!ok(s.latitude, 90) || !ok(s.longitude, 180)) errors.push(`${name} map "${s.heading ?? ''}": latitude and longitude must be numbers (-90 to 90, -180 to 180)`);
    }
  }

  if (errors.length) fail(`Seed data failed its checks:\n  - ${errors.join('\n  - ')}`);
  console.log(`Data checks passed: ${properties.length} properties (${Object.entries(counts).map(([c, n]) => `${c} ${n}`).join(', ')}), ${people.length} people, ${groups.length} groups, ${pages.length} pages, ${topics.length} news topics, ${reportTypes.length} report types, ${news.length} placeholder news items, ${glossary.length} glossary terms.\n`);
}

function dupes(values, what, errors) {
  const seen = new Set();
  for (const v of values) {
    if (seen.has(v)) errors.push(`Duplicate ${what} "${v}"`);
    seen.add(v);
  }
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
