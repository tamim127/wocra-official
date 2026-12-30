// Writes docs/CMS-EDITING-GUIDE.md from the collection definitions (what the client can edit, per page).
import { writeFileSync } from 'node:fs';
import { collections } from '../src/content/registry.mjs';

const GROUPS = [
  ['Whole site (top bar, header, menu, footer)', ['SiteSettings', 'NavigationLinks']],
  ['Home page', ['HomePage', 'HomePillars', 'HomePhotoStrip', 'HomeAnnouncements']],
  ['About', ['AboutPage', 'AboutFaq', 'AboutAudiences']],
  ['Community', ['CommunityPage', 'CommunityAudiences']],
  ['Programs & Events', ['ProgramsPage', 'Programs']],
  ['Impact & Stories', ['ImpactPage', 'ImpactStories']],
  ['B.I.G. Summit', ['BigSummitPage', 'SummitSettings', 'SummitExperience', 'SummitRecaps']],
  ['Founders', ['FoundersPage', 'FoundersOpportunities', 'FounderSpotlights']],
  ['The Founders House', ['FoundersHousePage', 'FoundersHouseDetails', 'FoundersHouseExperience', 'FoundersHousePaths']],
  ['Associate Board', ['AssociateBoardPage', 'AssociateBoardContributions', 'AssociateBoardTimeline']],
  ['For Organizations (and Return on Connection)', ['ForOrganizationsPage', 'OrgPaths', 'ReturnOnConnectionSettings']],
  ['Events, Insights (blog), Membership, Donate, Groups', ['EventsPage', 'BlogPage', 'PlansPage', 'DonatePage', 'GroupsPage']],
  ['Privacy, Login, Account, 404', ['PrivacyPage', 'PrivacySections', 'LoginPage', 'AccountPage', 'NotFoundPage']],
];
const byId = new Map(collections.map((c) => [c.id, c]));
const listed = new Set(GROUPS.flatMap(([, ids]) => ids));
const extra = collections.filter((c) => !listed.has(c.id)).map((c) => c.id);
if (extra.length) GROUPS.push(['Other', extra]);

let md = `# Editing the website content (Wix CMS)

Every page of the website has its own collection in the Wix dashboard. Open **CMS** in the dashboard
(https://manage.wix.com/dashboard/f9b934c3-3cc2-4510-9106-bb4001fdf568/wix-cms), pick the collection, edit and
save. The website shows the change on the next page load (within about 15 seconds). No developer or release is needed.

- **Page collections** (marked "one row") hold one row: that page's text, links and photos. Edit that row.
- **List collections** (marked "many rows") hold repeating things: cards, FAQ items, menu links, photo tiles.
  Edit a row, add a row, or change the **Order** number to reorder. Delete a row to remove it.
- Photos: choose or upload from the Wix Media Manager. Each photo has a "description" field (for screen readers and Google): fill it in.
- Links: use \`/about\` style addresses for pages on this site, or a full \`https://…\` address for other sites.
- Long text fields use a text editor; paragraphs are kept, bold/italic formatting is not shown on the site.
- Events, blog posts, membership plans, forms and donation campaigns are still edited in their own Wix apps.

`;
for (const [title, ids] of GROUPS) {
  md += `## ${title}\n\n| Collection | Type | What you can edit |\n|---|---|---|\n`;
  for (const id of ids) {
    const c = byId.get(id);
    if (!c) continue;
    const sections = [...new Set(c.fields.map((f) => String(f.label).split(' · ')[0]).filter((s) => s.length < 60))].slice(0, 14);
    const what = c.kind === 'page' ? sections.join(', ') : c.fields.map((f) => f.label.replace(/\s*\(.*\)$/, '')).slice(0, 8).join(', ');
    md += `| **${c.displayName}** | ${c.kind === 'page' ? 'one row' : 'many rows'} | ${what} |\n`;
  }
  md += '\n';
}
md += `## If something looks wrong
- A field left empty falls back to the original text built into the site.
- Do not rename collections or field keys; a developer must change those.
- To restore the original text of a field, a developer can copy it from the defaults in `src/content/defs/`.
`;
writeFileSync('docs/CMS-EDITING-GUIDE.md', md);
console.log('written', md.length);
