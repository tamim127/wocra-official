import type { OrgPath, ReturnModel } from '@app-types/content';
import { getList, getPage } from '@content/index';

const slug = (s: unknown) =>
  String(s ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export async function getOrgPaths(): Promise<OrgPath[]> {
  const rows = await getList('OrgPaths');
  return rows.map((r, i) => ({ id: slug(r.title) || String(i), title: r.title, summary: r.summary, detail: r.detail }));
}

/**
 * Return on Connection settings. Ratios stay null (the calculator shows its pending state) until
 * BOTH numbers are filled in the CMS, so no impact figures are ever invented.
 */
export async function getReturnModel(): Promise<ReturnModel> {
  const r = await getPage('ReturnOnConnectionSettings');
  const intros = r.introductionsPerPerson;
  const hours = r.learningHoursPerPerson;
  const valid = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n);
  const note = typeof r.sourceNote === 'string' ? r.sourceNote.trim() : '';
  return {
    ratios: valid(intros) && valid(hours) ? { introductionsPerPerson: intros, learningHoursPerPerson: hours } : null,
    sourceNote: note || null,
    disclaimer: r.disclaimer,
  };
}
