import type { FoundersHouse, FounderSpotlight } from '@app-types/content';
import { asset, getList, getPage, paras } from '@content/index';

const slug = (s: unknown) =>
  String(s ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Local media id for a photo field: the file name of a bundled '/assets/images/x.jpg', else the value itself. */
const imageIdOf = (value: unknown): string => {
  const v = String(value ?? '');
  const m = v.match(/^\/assets\/images\/([^/]+)\.[a-z0-9]+$/i);
  return m ? m[1] : v;
};

export async function getFounderSpotlights(): Promise<FounderSpotlight[]> {
  const rows = await getList('FounderSpotlights');
  return rows.map((r, i) => ({
    id: slug(r.name) || r._id || String(i),
    name: r.name,
    business: r.business,
    quote: r.quote,
    context: r.context,
    imageId: imageIdOf(r.image),
    imageAlt: r.imageAlt,
    image: asset(r.image, r.imageAlt, 'center 30%') ?? undefined,
    // Consent is tracked by WOCRA outside the CMS; it stays pending until recorded.
    permission: 'pending',
  }));
}

export async function getFoundersHouse(): Promise<FoundersHouse> {
  const [h, experience, paths] = await Promise.all([getPage('FoundersHouseDetails'), getList('FoundersHouseExperience'), getList('FoundersHousePaths')]);
  const tagline = typeof h.tagline === 'string' ? h.tagline.trim() : '';
  return {
    name: h.name,
    byline: h.byline,
    eyebrow: h.eyebrow,
    tagline: tagline || null,
    summary: h.summary,
    description: paras(h.description),
    experience: experience.map((e) => ({ title: e.title, body: e.body })),
    paths: paths.map((p, i) => ({ id: slug(p.label) || String(i), label: p.label, actionLabel: p.actionLabel, href: p.href })),
    imageId: imageIdOf(h.image),
    imageAlt: h.imageAlt,
    image: asset(h.image, h.imageAlt, 'center') ?? undefined,
    badges: { window: h.badgeWindow, ring: h.badgeRing },
  };
}
