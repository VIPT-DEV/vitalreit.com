import 'server-only';
import { strapiGet } from './strapi';
import type { Locale } from './i18n';
import type { Global, Homepage, KeyFigures, NewsSummary, PropertySummary } from './types';

/** What each page asks Strapi for. Populates are explicit so responses stay small and predictable. */

const one = <T>(res: { data: T } | null) => res?.data ?? null;
const propertyFields = { fields: ['slug', 'name', 'city', 'country'], populate: { images: { fields: ['url', 'alternativeText'] } } };

export async function getGlobal(lang: Locale) {
  return one(await strapiGet<{ data: Global }>('global', {
    locale: lang,
    populate: {
      headerNav: true, footerNav: true, externalLinks: true, socialLinks: true, newsletter: true,
      supportCards: { populate: ['link'] },
      irContact: { populate: { person: { fields: ['name', 'title'], populate: ['photo'] } } },
    },
  }, 'global'));
}

export async function getKeyFigures(lang: Locale) {
  return one(await strapiGet<{ data: KeyFigures }>('key-figure', {
    locale: lang,
    populate: {
      assetsUnderManagement: true, propertyCount: true, grossLeasableArea: true, regions: true,
      regionalSpread: { populate: ['segments'] }, assetMix: { populate: ['segments'] },
    },
  }, 'key-figure'));
}

export async function getHomepage(lang: Locale) {
  return one(await strapiGet<{ data: Homepage }>('homepage', {
    locale: lang,
    populate: {
      seo: true,
      sections: {
        on: {
          'sections.hero': { populate: { image: true, link: true, quickLinks: { populate: ['link'] } } },
          'sections.key-figures': true,
          'sections.featured': { populate: { link: true, items: { populate: { image: true, link: true, property: propertyFields } } } },
          'sections.latest-news': { populate: ['link'] },
          'sections.site-block': true,
        },
      },
    },
  }, 'homepage'));
}

export async function getLatestNews(lang: Locale, count: number) {
  const res = await strapiGet<{ data: NewsSummary[] }>('news-events', {
    locale: lang,
    sort: ['date:desc'],
    pagination: { pageSize: count },
    fields: ['slug', 'title', 'date', 'type'],
    populate: { topics: { fields: ['name'] } },
  }, 'news-events');
  return res?.data ?? [];
}

export async function getPropertiesInDevelopment(lang: Locale) {
  const res = await strapiGet<{ data: PropertySummary[] }>('properties', {
    locale: lang,
    filters: { stage: { $ne: 'Completed' } },
    sort: ['name:asc'],
    pagination: { pageSize: 50 },
    ...propertyFields,
  }, 'properties');
  return res?.data ?? [];
}
