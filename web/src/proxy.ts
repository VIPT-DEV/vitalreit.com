import { NextResponse, type NextRequest } from 'next/server';

/**
 * Language routing. Pages live under app/[lang]/, but English URLs have no prefix:
 *   /about       → served by /en/about (rewrite: the address bar keeps /about)
 *   /en/about    → redirected to /about, so each page has one English URL
 *   /fr/about    → passed through once French is switched on; until then it's treated as an English
 *                  address (/en/fr/about), which doesn't exist, so it shows the 404 page
 * Kept self-contained: proxy runs separately from the app and shouldn't import app modules.
 */
const DEFAULT_LOCALE = 'en';
// Other languages that are switched on. Add 'fr' here when it's added to ENABLED_LOCALES in src/lib/i18n.ts.
const PREFIXED_LOCALES: string[] = [];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1];

  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }
  if (PREFIXED_LOCALES.includes(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except Next.js internals, API routes and files with an extension (robots.txt, images…).
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
};
