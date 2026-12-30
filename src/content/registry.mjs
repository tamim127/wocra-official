import site from './defs/site.mjs';
import home from './defs/home.mjs';
import about from './defs/about.mjs';
import community from './defs/community.mjs';
import programs from './defs/programs.mjs';
import impact from './defs/impact.mjs';
import summit from './defs/summit.mjs';
import founders from './defs/founders.mjs';
import board from './defs/board.mjs';
import organizations from './defs/organizations.mjs';
import misc from './defs/misc.mjs';

/**
 * Every CMS collection the site reads. One definition file per area; add new files here.
 * The seed script (scripts/cms-seed.mjs) creates these collections on the Wix site and fills them
 * with the defaults below, so the client edits them in the dashboard (CMS → collection).
 * @type {import('./types').CollectionDef[]}
 */
export const collections = [...site, ...home, ...about, ...community, ...programs, ...impact, ...summit, ...founders, ...board, ...organizations, ...misc];
