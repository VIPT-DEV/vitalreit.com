import type { MenuItem } from './types';

/** "/about" is the page itself or an ancestor of "/about/careers", but not of "/about-us". */
const covers = (url: string, path: string) => path === url || path.startsWith(`${url}/`);

/**
 * The main menu item whose pages include this path, if it has sub-links (those pages show a sub-menu bar),
 * and which of its sub-links is the current page: the longest one that covers the path,
 * so /about/careers marks "Careers", not "About Vital" (/about).
 */
export function findMenuSection(menu: MenuItem[], path: string) {
  for (const item of menu) {
    const subLinks = item.subLinks ?? [];
    if (!subLinks.length) continue;
    const matches = subLinks.filter((l) => covers(l.url, path));
    if (!matches.length && !covers(item.url, path)) continue;
    const current = matches.sort((a, b) => b.url.length - a.url.length)[0];
    return { item, subLinks, current };
  }
  return null;
}
