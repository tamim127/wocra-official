# Editable content (Wix CMS)

Every page has a CMS collection. The client edits text, links and photos in the Wix dashboard
(CMS → pick the collection) and the live site shows the change on the next page load (about 15 s).

## How it works
- `defs/*.mjs` describe the collections: id, dashboard name, fields. Each field's `default` is the
  text that is on the site today. `registry.mjs` lists the files.
- `scripts/cms-seed.mjs` creates the collections on the Wix site and fills them from the defaults
  (additive; it never overwrites or deletes existing rows).
- `index.ts` reads them at request time: `getPage(id)` (one row) and `getList(id)` (many rows).
  Missing or unreachable values fall back to the default, so a page never renders blank.

## Defining a page collection (kind 'page' = exactly one row)
```js
{
  id: 'AboutPage',                  // letters/digits only; never rename after seeding
  displayName: 'About Page',        // what the client sees in the dashboard
  kind: 'page',
  fields: [
    { key: 'heroEyebrow', label: 'Hero · Small heading', type: 'TEXT', default: 'ABOUT WOCRA' },
    { key: 'heroLead', label: 'Hero · Intro paragraph', type: 'RICH_TEXT', default: 'WOC Rise & Advance is …' },
    { key: 'heroImage', label: 'Hero · Photo', type: 'IMAGE', default: '/assets/images/speakers-atlanta.jpg' },
    { key: 'heroImageAlt', label: 'Hero · Photo description (for screen readers)', type: 'TEXT', default: '…' },
  ],
}
```
## Defining a list collection (kind 'list' = one row per card/item)
```js
{
  id: 'AboutFaq', displayName: 'About · FAQ', kind: 'list',
  fields: [
    { key: 'question', label: 'Question', type: 'TEXT' },
    { key: 'answer', label: 'Answer', type: 'RICH_TEXT' },
  ],
  items: [{ question: 'Why the change?', answer: 'Our work has …' }],   // current rows, in display order
}
```
Rules: field labels start with the section name ("Hero · …", "Story 2 · …"); long copy (more than ~100
characters, or several paragraphs separated by a blank line) is RICH_TEXT; links are URL (relative
`/about#x` or full https); every photo has a sibling `…Alt` TEXT field; the `order` column of list
collections is added automatically. Use `paras(text)` from `@content/index` to split paragraphs.
