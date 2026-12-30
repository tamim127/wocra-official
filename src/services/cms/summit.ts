import type { SummitInfo } from '@app-types/content';
import { getList, getPage } from '@content/index';

const textOrNull = (v: unknown): string | null => {
  const s = typeof v === 'string' ? v.trim() : '';
  return s ? s : null;
};

/** The B.I.G. Summit's editorial copy, read live from the Summit CMS collections. */
export async function getSummit(): Promise<SummitInfo> {
  const [s, experience, recaps] = await Promise.all([getPage('SummitSettings'), getList('SummitExperience'), getList('SummitRecaps')]);
  return {
    eyebrow: s.eyebrow,
    formatSummary: s.formatSummary,
    nextEdition: {
      name: s.editionName,
      year: Number(s.editionYear),
      city: textOrNull(s.editionCity),
      locationConfirmed: Boolean(s.editionLocationConfirmed),
      startsAt: textOrNull(s.editionStartsAt),
      endsAt: textOrNull(s.editionEndsAt),
      summary: s.editionSummary,
    },
    recaps: recaps.map((r) => ({
      year: Number(r.year),
      title: r.title,
      summary: r.summary,
      highlights: [r.highlight1, r.highlight2, r.highlight3, r.highlight4].filter((h): h is string => typeof h === 'string' && h.trim() !== ''),
    })),
    experience: experience.map((e) => ({ title: e.title, body: e.body })),
  };
}
