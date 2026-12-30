import type { Program, ProgramStatus } from '@app-types/content';
import { getList, paras, type Row } from '@content/index';

const STATUSES: ProgramStatus[] = ['active', 'interest_only', 'coming_soon'];
const text = (v: unknown) => String(v ?? '').trim();

function toProgram(row: Row): Program {
  const slug = text(row.slug);
  const status = text(row.status).toLowerCase() as ProgramStatus;
  const eventTitleMatch = text(row.eventTitleMatch);
  return {
    id: slug,
    slug,
    number: text(row.number),
    title: text(row.title),
    summary: text(row.summary),
    description: paras(row.description),
    highlights: [row.highlight1, row.highlight2, row.highlight3, row.highlight4].map(text).filter(Boolean),
    status: STATUSES.includes(status) ? status : 'active',
    cta: { label: text(row.ctaLabel), href: text(row.ctaHref) },
    ...(eventTitleMatch ? { eventTitleMatch } : {}),
  };
}

/** Programs from the "Programs" CMS list (dashboard order). */
export async function getPrograms(): Promise<Program[]> {
  const rows = await getList('Programs');
  return rows.map(toProgram).filter((p) => p.slug && p.title);
}
export async function getProgramBySlug(slug: string): Promise<Program | null> {
  return (await getPrograms()).find((p) => p.slug === slug) ?? null;
}
