import type { MetadataRoute } from 'next';

/** Search engines are kept out until ALLOW_INDEXING=true is set for the live site (launch checklist). */
export default function robots(): MetadataRoute.Robots {
  if (process.env.ALLOW_INDEXING === 'true') return { rules: { userAgent: '*', allow: '/' } };
  return { rules: { userAgent: '*', disallow: '/' } };
}
