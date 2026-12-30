import type { Announcement, MosaicTile, Pillar, PillarTheme } from '@app-types/content';
import { asset, getList } from '@content/index';

/** Colours are part of the design, not editable content: one theme per pillar. */
const THEMES: Record<Pillar['id'], PillarTheme> = {
  connect: { background: '#F6F1EA', foreground: '#1C1726', accent: '#6E3420', rule: 'rgba(28,23,38,.18)', arrowInk: '#F6F1EA' },
  grow: { background: '#2F5E6A', foreground: '#F6F1EA', accent: '#E8C77E', rule: 'rgba(246,241,234,.25)', arrowInk: '#1C1726' },
  inspire: { background: '#4A2418', foreground: '#F6F1EA', accent: '#E8C77E', rule: 'rgba(246,241,234,.25)', arrowInk: '#1C1726' },
};

export async function getPillars(): Promise<Pillar[]> {
  const rows = await getList('HomePillars');
  return rows
    .filter((r) => r.slug in THEMES)
    .map((r) => ({
      id: r.slug as Pillar['id'],
      number: String(r.number ?? ''),
      word: String(r.word ?? ''),
      line: String(r.line ?? ''),
      items: [r.item1, r.item2, r.item3].map((x) => String(x ?? '').trim()).filter(Boolean),
      cta: { label: String(r.ctaLabel ?? ''), href: String(r.ctaHref ?? '') },
      imageId: `pillar-${r.slug}`,
      imageAlt: String(r.imageAlt ?? ''),
      image: asset(r.image, r.imageAlt, 'center') ?? undefined,
      theme: THEMES[r.slug as Pillar['id']],
    }));
}

export async function getMosaicTiles(): Promise<{ rowA: MosaicTile[]; rowB: MosaicTile[] }> {
  const rows = await getList('HomePhotoStrip');
  const toTile = (r: Record<string, any>, i: number): MosaicTile | null => {
    const id = `${String(r.row).toLowerCase()}${i + 1}`;
    const width = Number(r.width) || 300;
    if (r.kind === 'word') {
      return { id, kind: 'word', word: String(r.word || r.label || ''), label: String(r.label || r.word || ''), width, background: String(r.background || '#2F5E6A'), foreground: String(r.foreground || '#F6F1EA') };
    }
    const image = asset(r.image, r.label, String(r.focus || 'center'));
    if (!image) return null;
    return { id, kind: 'photo', imageId: `strip-${id}`, label: String(r.label ?? ''), width, focalPoint: String(r.focus || 'center'), image, ...(r.link ? { href: String(r.link) } : {}) };
  };
  const tiles = rows.map(toTile);
  const pick = (row: string) => tiles.filter((t, i): t is MosaicTile => t !== null && String(rows[i].row).toUpperCase() === row);
  return { rowA: pick('A'), rowB: pick('B') };
}

export async function getActiveAnnouncements(now = new Date()): Promise<Announcement[]> {
  const rows = await getList('HomeAnnouncements');
  return rows
    .map((r, i) => ({
      id: `announcement-${i + 1}`,
      eyebrow: String(r.eyebrow ?? ''),
      lead: String(r.lead ?? ''),
      emphasis: String(r.emphasis ?? ''),
      body: String(r.body ?? ''),
      cta: { label: String(r.ctaLabel ?? ''), href: String(r.ctaHref ?? '') },
      expiresAt: r.expiresAt ? `${String(r.expiresAt).slice(0, 10)}T23:59:59Z` : null,
    }))
    .filter((a) => (a.lead || a.emphasis || a.body) && (!a.expiresAt || new Date(a.expiresAt) > now));
}
