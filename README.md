<div align="center">

# WOCRA · WOC Rise & Advance

**The official website of the WOC Rise & Advance community, formerly WOC Retail Alliance.**
Built on Wix Headless with Astro, React and TypeScript.

[wocra.org](https://www.wocra.org) · [Editing guide](docs/CMS-EDITING-GUIDE.md) · [Handover](docs/HANDOVER.md) · [QA report](docs/QA-REPORT.md)

</div>

---

## At a glance

| | |
|---|---|
| **Live site** | https://www.wocra.org (primary). `wocretailalliance.org` and `www.wocretailalliance.org` redirect to it (301, path kept). |
| **Hosting** | Wix-managed Headless: Wix builds, hosts and serves this project on the WOCRA Wix site (`f9b934c3-3cc2-4510-9106-bb4001fdf568`). |
| **Stack** | Astro 7 (server-rendered), React 18, TypeScript, Tailwind CSS 4 plus CSS Modules, GSAP, Wix SDK. Node 24.18 or newer. |
| **Content** | Every page's text, links and photos live in **Wix CMS** collections the client edits in the Wix dashboard. Changes appear on the site in about 15 seconds, with no release. |
| **Business data** | Events, blog, membership plans, forms, donations, groups and member accounts come live from the Wix apps on the same site. |

## What the site does

- **Pages:** Home, About, Community, Programs and Events, Impact and Stories, B.I.G. Summit, Founders, The Founders House, Associate Board, For Organizations (with the Return on Connection planner), Insights (blog), Membership, Donate, Groups, Privacy.
- **Events:** listings and event pages with registration and tickets (Wix Events).
- **Membership:** eight plans with secure Wix checkout (Wix Pricing Plans).
- **Donations:** one-time and monthly giving through Wix hosted checkout.
- **Members:** sign up (with CAPTCHA and email verification), sign in, account page, log out.
- **Forms:** four Wix forms (join the list, subscribe, get in touch, contact) rendered in the WOCRA design from the form's own schema, so owners change fields in the dashboard.
- **Quality:** accessible markup (one `h1`, alt text, keyboard and screen-reader friendly), responsive down to 375 px, SEO titles, descriptions and canonical links that follow the primary domain, a `sitemap.xml` and legacy-URL redirects.

## Editing content (for the owner)

Open the Wix dashboard, **CMS**, and pick the collection of the page you want ("Home Page", "About Page", "Menu & Footer Links", and so on). Edit and save. That is all.
The full list of collections and what each one controls is in [`docs/CMS-EDITING-GUIDE.md`](docs/CMS-EDITING-GUIDE.md).

## Run it locally

Requires Node 24.18 or newer and a Wix CLI login (`npx wix login`).

```powershell
npm install
npm run dev
```

`npm run dev` starts `wix dev` on http://localhost:4321. The Wix Astro integration needs this dev server, so plain `astro dev` does not work. `.env.local` (created by `wix env pull`) holds the site's client id; it is git-ignored and must never be committed.

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with the live Wix data |
| `npm run build` | Production build |
| `npm run release` | Uploads the last build and publishes it to the live site |
| `npm run republish` | Build and release in one step (use this to ship a change) |
| `node scripts/cms-seed.mjs --allow-parent` | Creates missing CMS collections and fields and fills empty ones from the defaults. Additive: never overwrites or deletes rows |
| `node scripts/cms-guide.mjs` | Regenerates `docs/CMS-EDITING-GUIDE.md` from the collection definitions |

> **Shipping a change** (`npm run republish`) updates the live site for every visitor. Test locally first.

## How it is organised

```
src/
  pages/          Routes (Astro, server-rendered)
  components/     WOCRA design components (ui, layout, sections, common) and Wix app views (events, blog, plans, donations, members)
  content/        Editable-content layer: collection definitions (defs/*.mjs) and the live CMS reader
  services/       Content services that feed the pages (CMS first, bundled defaults as fallback)
  wix/            Wix data layer (events, forms, blog, plans, donations, members, groups, CMS)
  hooks/          React hooks over that data layer
  config/         Routes, form ids, legacy redirects (redirects.mjs), site settings
  data/           Bundled default content; the fallback if the CMS cannot be reached
  styles/         Tailwind theme mapped to the WOCRA palette, tokens, fonts
public/assets/    Brand files, fonts and the optimized photos
source-photos/    Original, untouched photos supplied by WOCRA
scripts/          CMS seed and guide generators
docs/             Editing guide, handover, QA report
archive/          The earlier standalone frontend (see below)
.agents/          Wix's headless kit used to build the project (kept for reference)
```

### How the CMS content works

1. Each page has a **page collection** (one row) and, where needed, **list collections** (cards, FAQ, menu links, photo tiles).
2. `src/content/defs/*.mjs` define every collection. A field's `default` is the text that was on the site at launch.
3. At request time the page reads its collection (`getPage`, `getList` in `src/content/index.ts`, 15 second cache). A missing or empty value falls back to the default, so a page never renders blank.
4. Colours, layout and behaviour stay in code; wording, links and photos are editable.

Details: [`src/content/README.md`](src/content/README.md).

## Domains and going live

- `wocra.org` is the primary domain; its nameservers are at Wix (`ns4.wixdns.net`, `ns5.wixdns.net`). The previous domain redirects to it.
- Changing the primary domain in the Wix dashboard switches the live site by itself. If the new primary ever shows "Page wasn't found" for more than a few minutes, run `npm run republish` once.
- The canonical and social-share address is taken from the domain the visitor used, so no code change is needed.
- Email addresses: nothing is hard-coded. Form notification recipients, the sender address and the contact email live in Wix. If email moves to wocra.org, add the MX records in Wix (Domains, DNS records) first.

## Quality and testing

[`docs/QA-REPORT.md`](docs/QA-REPORT.md) records the end-to-end check of the live site: pages, links, images, SEO, mobile, the four forms, plans and donation checkout, events, and the CMS round trip. It also lists what still needs a human test: member sign-up (CAPTCHA), a real payment, event registration and email delivery.

## Open items (need WOCRA)

- **Payments:** the owner must claim the Wix Payments account (payouts are blocked until then). Then test one small real payment.
- **Founder Spotlight:** confirm the photo shows the founder named in the text.
- **Photo permissions:** confirm consent for the photos and for sponsor logos visible in some of them (the notes are in `src/data/media.ts`).
- **Return on Connection:** the planner shows a pending state until WOCRA supplies the two ratios (CMS, "Return On Connection Settings").
- **Privacy policy:** the page holds the section headings and a draft notice; add the approved text (CMS, "Privacy Sections").
- **Summit 2027:** city and dates (CMS, "Summit Settings").
- **Dedicated forms:** founder interest, Founders House partners, Associate Board and speaking currently use the general "Contact us" form.
- **Groups:** the page lists groups; posts and comments are not on the new site yet.
- **Instagram:** the photo strip links to the Instagram profile; each tile can link to a specific post (CMS, "Home · Scrolling photo strip").

## Repository and history

| Ref | What it is |
|---|---|
| `main` | This production project (what runs on wocra.org) |
| `standalone-frontend` branch, tag `standalone-frontend-2026-12-15` | The original standalone frontend exactly as it was before this merge |
| `archive/standalone-frontend/` | The same standalone frontend kept inside `main` for reference. It is not built and not part of the site |
| `wix-headless` branch | The branch this project was developed on |

Secrets are never committed: `.env.local` is git-ignored, and the site's public client id is the only identifier the browser needs.

## Credits

Design direction "Elevated Future" and the WOCRA'27 Creative and Execution Brief by WOCRA. Built on [Wix Headless](https://dev.wix.com/docs/go-headless).
