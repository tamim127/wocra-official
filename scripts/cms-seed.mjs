// Creates the editable-content collections on the Wix site and fills them with the text, links and
// photos that are on the site today (src/content/defs/*.mjs).
//
//   node scripts/cms-seed.mjs --allow-parent [--dry-run] [--only HomePage,SiteSettings]
//
// Additive and safe to re-run: a collection that already exists is kept; missing fields are added
// to it; rows are inserted only into a collection that has none. It never edits or deletes existing
// rows. `--allow-parent` is required while the site is a migration preview, because the content
// collections live on the client's own site (their dashboard shows them under CMS).
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { makeCtx, installDataApp, bulkInsertItems, verifyItems } from '../.agents/skills/wix-headless-kit/templates/cms/seed/seed-cms.mjs';
import { resolveItemImages } from '../.agents/skills/wix-headless-kit/templates/shared/seed/images.mjs';
import { collections } from '../src/content/registry.mjs';

const API = 'https://www.wixapis.com';
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const onlyArg = args.find((a) => a.startsWith('--only='))?.slice(7) ?? (args.includes('--only') ? args[args.indexOf('--only') + 1] : '');
const only = onlyArg ? new Set(onlyArg.split(',')) : null;
const defs = collections.filter((c) => !only || only.has(c.id));

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const toHtml = (text) => String(text).split(/\n{2,}/).map((p) => `<p>${esc(p.trim())}</p>`).join('');
const fieldsOf = (def) => (def.kind === 'list' ? [...def.fields, { key: 'order', label: 'Order (1 = first)', type: 'NUMBER' }] : def.fields);
const rowsOf = (def) => {
  if (def.kind === 'page') return [Object.fromEntries(def.fields.filter((f) => f.default !== undefined).map((f) => [f.key, f.default]))];
  return (def.items ?? []).map((item, i) => ({ ...item, order: i + 1 }));
};
const localPath = (v) => resolve(process.cwd(), 'public', String(v).replace(/^\//, ''));

async function call(ctx, path, { method = 'POST', body } = {}) {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: `Bearer ${ctx.token}`, 'wix-site-id': ctx.siteId, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(`${method} ${path} -> ${res.status}: ${JSON.stringify(json).slice(0, 400)}`), { status: res.status, json });
  return json;
}

const WIX_TYPE = { TEXT: 'TEXT', RICH_TEXT: 'RICH_TEXT', URL: 'URL', NUMBER: 'NUMBER', BOOLEAN: 'BOOLEAN', IMAGE: 'IMAGE' };
const wixField = (f) => ({ key: f.key, displayName: f.label ?? f.key, type: WIX_TYPE[f.type] });
const PERMISSIONS = { insert: 'ADMIN', update: 'ADMIN', remove: 'ADMIN', read: 'ANYONE' };

async function ensureCollection(ctx, def) {
  const fields = fieldsOf(def);
  let existing = null;
  try {
    existing = (await call(ctx, `/wix-data/v2/collections/${def.id}`, { method: 'GET' })).collection;
  } catch (e) {
    if (e.status !== 404 && !/WDE0025|not found/i.test(e.message)) throw e;
  }
  if (!existing) {
    const base = { id: def.id, displayName: def.displayName, fields: fields.map(wixField), permissions: PERMISSIONS };
    if (def.kind === 'page') {
      try {
        await call(ctx, '/wix-data/v2/collections', { body: { collection: { ...base, plugins: [{ type: 'SINGLE_ITEM', singleItemOptions: {} }] } } });
        return { created: true, singleItem: true, addedFields: 0 };
      } catch (e) {
        if (e.status !== 400) throw e; // plugin shape rejected: fall back to a normal collection
      }
    }
    await call(ctx, '/wix-data/v2/collections', { body: { collection: base } });
    return { created: true, singleItem: false, addedFields: 0 };
  }
  const have = new Set((existing.fields ?? []).map((f) => f.key));
  const missing = fields.filter((f) => !have.has(f.key));
  if (missing.length) {
    const updated = { ...existing, fields: [...(existing.fields ?? []), ...missing.map(wixField)] };
    await call(ctx, `/wix-data/v2/collections/${def.id}`, { method: 'PUT', body: { collection: updated } });
  }
  return { created: false, singleItem: false, addedFields: missing.length };
}

async function main() {
  if (dryRun) {
    for (const d of defs) console.log(`${d.id.padEnd(30)} ${d.kind.padEnd(5)} fields=${fieldsOf(d).length} rows=${rowsOf(d).length}`);
    return;
  }
  const ctx = makeCtx();
  await installDataApp(ctx);

  // One upload per distinct local photo.
  const wanted = new Map();
  for (const d of defs) {
    for (const row of rowsOf(d)) {
      for (const f of d.fields) {
        const v = row[f.key];
        if (f.type === 'IMAGE' && typeof v === 'string' && v && !wanted.has(v)) wanted.set(v, localPath(v));
      }
    }
  }
  const keys = [...wanted.keys()].filter((k) => existsSync(wanted.get(k)));
  const missingFiles = [...wanted.keys()].filter((k) => !existsSync(wanted.get(k)));
  const uploaded = new Map();
  const files = keys.length ? await resolveItemImages(ctx, keys.map((k) => ({ path: wanted.get(k), displayName: k.split('/').pop() }))) : [];
  keys.forEach((k, i) => files[i] && uploaded.set(k, files[i].url));

  const report = [];
  for (const d of defs) {
    const state = await ensureCollection(ctx, d);
    const rows = rowsOf(d);
    let inserted = 0;
    let failures = 0;
    const count = await verifyItems(ctx, d.id).catch(() => 0);
    if (count === 0 && rows.length) {
      const data = rows.map((row) => {
        const out = {};
        for (const f of fieldsOf(d)) {
          const v = row[f.key];
          if (v === undefined || v === null || v === '') continue;
          if (f.type === 'RICH_TEXT') out[f.key] = toHtml(v);
          else if (f.type === 'IMAGE') {
            if (uploaded.has(v)) out[f.key] = uploaded.get(v);
          } else if (f.type === 'NUMBER') out[f.key] = Number(v);
          else if (f.type === 'BOOLEAN') out[f.key] = Boolean(v);
          else out[f.key] = String(v);
        }
        return out;
      });
      const r = await bulkInsertItems(ctx, d.id, data);
      inserted = r.ids.length;
      failures = r.failures;
    }
    report.push({ id: d.id, ...state, existingRows: count, inserted, failures });
    console.log(JSON.stringify(report[report.length - 1]));
  }
  console.log(JSON.stringify({ site: ctx.siteId, collections: report.length, photosUploaded: uploaded.size, photoFilesMissing: missingFiles }));
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
