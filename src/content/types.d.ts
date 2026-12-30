/** One editable field of a CMS collection (becomes a column in the Wix dashboard). */
export interface FieldDef {
  /** Field key. camelCase, no spaces. Used by the code as `content.key`. */
  key: string;
  /** Name shown to the client in the dashboard, e.g. "Hero · Heading". Prefix with the section. */
  label: string;
  /**
   * TEXT: short text (headings, labels, button text). RICH_TEXT: long copy (paragraphs, leads,
   * quotes), edited in a rich editor and read back as plain text. URL: a link. IMAGE: a photo
   * (default is a '/assets/images/…' path). NUMBER / BOOLEAN as named.
   */
  type: 'TEXT' | 'RICH_TEXT' | 'URL' | 'NUMBER' | 'BOOLEAN' | 'IMAGE';
  /** The text/value live on the site today. Used to seed the CMS and as the fallback if the CMS is unreachable. */
  default?: string | number | boolean;
}

export interface CollectionDef {
  /** Collection id (letters/digits/underscore, starts with a letter). Never rename after seeding. */
  id: string;
  /** Name in the dashboard, e.g. "Home Page". */
  displayName: string;
  /** page: exactly one row of fields (a page's text). list: many rows (cards, FAQ, tiles), ordered by `order`. */
  kind: 'page' | 'list';
  fields: FieldDef[];
  /** list only: the rows live on the site today. Each row is keyed by field key. Row order = display order. */
  items?: Record<string, string | number | boolean>[];
}
