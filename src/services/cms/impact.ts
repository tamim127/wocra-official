import type { ImpactStory, StoryCategory, StoryStep } from '@app-types/content';
import { getList, type Row } from '@content/index';

const text = (v: unknown) => String(v ?? '').trim();

/** Category code from the label shown on the story (the label is what the client edits). */
function categoryOf(label: string): StoryCategory {
  const l = label.toLowerCase();
  if (l.includes('founder')) return 'founder_business_growth';
  if (l.includes('organization')) return 'organizational_collaboration';
  return 'career_advancement';
}

function toStory(row: Row): ImpactStory {
  const slug = text(row.slug);
  const categoryLabel = text(row.categoryLabel);
  const step2Label = text(row.step2Label);
  const steps: StoryStep[] = [
    { key: 'starting_point', label: text(row.step1Label), value: text(row.step1Value) || null },
    {
      key: step2Label.toUpperCase().includes('CONTRIBUTION') ? 'contribution' : 'connection',
      label: step2Label,
      value: text(row.step2Value) || null,
    },
    { key: 'opportunity', label: text(row.step3Label), value: text(row.step3Value) || null },
    { key: 'outcome', label: text(row.step4Label), value: text(row.step4Value) || null },
  ];
  return {
    id: slug,
    slug,
    audienceLabel: text(row.audienceLabel),
    category: categoryOf(categoryLabel),
    categoryLabel,
    title: text(row.title),
    context: text(row.context) || null,
    verification: text(row.verification).toLowerCase() === 'verified' ? 'verified' : 'in_verification',
    steps,
    cta: { label: text(row.ctaLabel), href: text(row.ctaHref) },
  };
}

/** Stories from the "ImpactStories" CMS list (dashboard order). */
export async function getImpactStories(): Promise<ImpactStory[]> {
  const rows = await getList('ImpactStories');
  return rows.map(toStory).filter((s) => s.slug && s.title);
}
export async function getImpactStoryBySlug(slug: string): Promise<ImpactStory | null> {
  return (await getImpactStories()).find((s) => s.slug === slug) ?? null;
}
