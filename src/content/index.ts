/**
 * Editable site content, read live from Wix CMS.
 *
 * Every page has a CMS collection (one row = that page's text, links and photos); repeating things
 * (cards, FAQ, tiles, menu links) are list collections with one row each. The client edits them in
 * the Wix dashboard (CMS) and the site shows the change on the next page load (≈15 s cache).
 *
 * Collections are described in `src/content/defs/*.mjs`. Each field carries the text that is on the
 * site today as its `default`: the CMS is seeded from it (scripts/cms-seed.mjs), and it is the
 * fallback when the CMS can't be reached, so a page never renders blank.
 */
import { queryItems } from '../wix/cms/items';
import { imgRatio, imgSrc } from '../wix/media';
import { media as localMedia } from '../data/media';
import type { MediaAsset } from '../types/content';
import { collections } from './registry.mjs';
import type { CollectionDef, FieldDef } from './types';

export type Row = Record<string, any>;

const defs = new Map<string, CollectionDef>(collections.map((c) => [c.id, c]));
const TTL_MS = 15_000;
const cache = new Map<string, { at: number; value: Promise<Row[] | null> }>();

/** HTML from a rich-text field → plain text. Paragraphs stay separated by a blank line. */
export function stripHtml(html: string): string {
  return html
    .replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Split a long-text field into paragraphs. */
export function paras(text: unknown): string[] {
  return String(text ?? '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function fieldValue(field: FieldDef, raw: unknown): unknown {
  if (raw === undefined || raw === null || raw === '') return field.default;
  if (field.type === 'RICH_TEXT') {
    const text = stripHtml(String(raw));
    return text === '' ? field.default : text;
  }
  if (field.type === 'IMAGE') return typeof raw === 'string' ? raw : field.default;
  return raw;
}

function merge(def: CollectionDef, item: Row | null, fallback?: Row): Row {
  const out: Row = {};
  for (const f of def.fields) {
    out[f.key] = fieldValue(f, item?.[f.key]);
    if (out[f.key] === undefined && fallback) out[f.key] = fallback[f.key];
  }
  if (item?._id) out._id = item._id;
  return out;
}

function read(collectionId: string, sortField: string): Promise<Row[] | null> {
  const hit = cache.get(collectionId);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value;
  const value = queryItems(collectionId, { sort: [{ field: sortField, direction: 'asc' }], limit: 100 })
    .then((page) => page.items as Row[])
    .catch(() => null);
  cache.set(collectionId, { at: Date.now(), value });
  return value;
}

/** A page's content: the first row of its collection, with the defaults filling anything missing. */
export async function getPage(id: string): Promise<Row> {
  const def = defs.get(id);
  if (!def) throw new Error(`Unknown content collection: ${id}`);
  const rows = await read(id, '_createdDate');
  return merge(def, rows?.[0] ?? null);
}

/** A list collection's rows in dashboard order. Falls back to the defaults only when the CMS can't be reached. */
export async function getList(id: string): Promise<Row[]> {
  const def = defs.get(id);
  if (!def) throw new Error(`Unknown content collection: ${id}`);
  const rows = await read(id, 'order');
  if (rows === null) return (def.items ?? []).map((item) => merge(def, item));
  return rows.map((r) => merge(def, r));
}

const byLocalSrc = new Map(Object.values(localMedia).map((m) => [m.src, m]));

/**
 * A photo field → the MediaAsset the components take. Works for a CMS image (Wix URL) and for the
 * bundled fallback ('/assets/images/…'). `focalPoint` is a CSS object-position such as "center 30%".
 */
export function asset(value: unknown, alt: unknown, focalPoint?: string): MediaAsset | null {
  const v = typeof value === 'string' ? value : '';
  if (!v) return null;
  const altText = String(alt ?? '');
  const local = byLocalSrc.get(v);
  if (v.startsWith('/')) {
    return {
      id: v,
      src: v,
      alt: altText || local?.alt || '',
      width: local?.width ?? 1200,
      height: local?.height ?? 1200,
      focalPoint: focalPoint ?? local?.focalPoint ?? 'center',
      permission: local?.permission ?? 'pending',
    };
  }
  const ratio = imgRatio(v) ?? 1;
  const width = 1200;
  const height = Math.round(width * ratio);
  return { id: v, src: imgSrc(v, width, height), alt: altText, width, height, focalPoint: focalPoint ?? 'center', permission: 'pending' };
}
