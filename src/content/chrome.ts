import type { NavItem } from '../types/content';
import { asset, getList, getPage } from './index';

/** Header, menu, footer and top bar: everything from the "Site Settings" and "Menu & Footer Links" collections. */
export async function getChrome() {
  const [s, links] = await Promise.all([getPage('SiteSettings'), getList('NavigationLinks')]);
  const pick = (group: string): NavItem[] =>
    links
      .filter((l) => l.group === group && l.label && l.link)
      .map((l) => ({
        label: String(l.label),
        href: String(l.link),
        ...(l.description ? { description: String(l.description) } : {}),
        ...(l.newTab ? { external: true } : {}),
      }));
  return {
    s,
    primaryNav: pick('primary'),
    menuSecondary: pick('menu'),
    footerColumns: [
      { heading: String(s.footerExploreHeading), label: 'Footer: Explore', items: pick('footer-explore') },
      { heading: String(s.footerInvolvedHeading), label: 'Footer: Get involved', items: pick('footer-involved') },
    ],
    menuPhoto: asset(s.menuImage, s.menuImageAlt),
  };
}
