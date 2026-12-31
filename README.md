# WOCRA — WOC Rise & Advance · Wix Headless frontend

The WOCRA website as a **Wix-managed Headless** project (Astro 7, React 18, TypeScript, Wix SDK).
It is the frontend of the Wix **Headless migration** of the existing WOCRA site
(`www.wocra.org`; the old `www.wocretailalliance.org` redirects to it; site id `f9b934c3-3cc2-4510-9106-bb4001fdf568`).

- **Design:** the "Direction 2 — Elevated Future" mockup and the WOCRA'27 brief, built earlier as a
  standalone frontend (`C:\Project\Wix\Wocra Frontend`) and merged into this Wix project.
- **Live data:** read from the WOCRA site through Wix's shipped data layer (`src/wix/`). Nothing was
  seeded and no app was installed for this frontend.
- **Status:** builds and runs locally against the live site. A preview release goes to the
  migration's deploy site; the live site changes only when the migration is completed.

## Run it

Requires Node ≥ 24.18 and a Wix CLI login on this machine (`npx wix login`).

```powershell
npm install
```

```powershell
npm run dev
```

`npm run dev` is `wix dev` (http://localhost:4321). The Wix Astro integration needs the CLI's dev
server, so plain `astro dev` does not work. `.env.local` (from `wix env pull`) holds the parent
site's client id and the migration variables. It is git-ignored; never commit it.

| Script | What it does |
| --- | --- |
| `npm run dev` | Wix dev server with live site data |
| `npm run build` | `wix build` — production build (Cloudflare Workers output for Wix hosting) |
| `npm run release` | `wix release` — uploads the build to the deploy site in `wix.config.json` (the preview) |

## Two sites, one project (migration)

| | Site | Role |
| --- | --- | --- |
| Parent | `f9b934c3-…` WOCRA (Studio) | Owns all content and business apps; the SDK client is its app (`WIX_CLIENT_ID`) |
| Child | `55ee853a-…` "Headless Migration - WOCRA" | Only hosts the preview (`wix.config.json`) |

Completing the migration (after the preview is approved) points the parent's live site at this
frontend. Steps: `.agents/skills/wix-headless-kit/guides/migration.md` → "Completing the migration".

## What reads live from Wix

| Page(s) | Wix app | Notes |
| --- | --- | --- |
| `/events`, `/events/[slug]`, `/event-confirmation` | Wix Events | Registration, tickets and RSVP run through Wix's shipped `EventRegistrationView` |
| `/programs`, `/programs/[slug]`, `/big-summit` | Wix Events | Events matched to a program by title (`eventTitleMatch` in `src/data/programs.ts`; Summit: `SUMMIT_TITLE` in `src/utils/wixEvents.ts`) |
| `/blog`, `/blog/[...slug]`, `/blog/category/*`, `/blog/tag/*` | Wix Blog | "Insights" in the navigation |
| `/plans`, `/plans/[slug]` | Wix Pricing Plans | Membership; purchase via Wix hosted checkout |
| `/donate`, `/donate/[id]`, `/donate/thank-you` | Wix Donations | Wix's shipped `DonateForm` and hosted checkout |
| Every form section (join bands, updates, contact, proposal, speaking, …) | Wix Forms | Fields come from the form's schema; see below |

Everything else is WOCRA's editorial copy, which no Wix app owns: hero, pillars, program
descriptions, impact stories, founder features, organization paths and page text. It lives in
`src/data/` and is read through `src/services/` (move it to a Wix CMS collection later without
touching pages).

### Forms → existing Wix forms (`src/config/wixForms.ts`)

| Site section | Wix form |
| --- | --- |
| Join bands (Home, Community) | Get on the List |
| Program / Summit / Founders House updates | Subscribe |
| For Organizations → Request a proposal; Founders House → Partner | Get In Touch |
| Speaking, founder interest, Associate Board interest | Contact us |

No field is named in code: rename, add or require fields in the dashboard
(<https://manage.wix.com/dashboard/f9b934c3-3cc2-4510-9106-bb4001fdf568/wix-forms>) and the site
follows. To give a section its own form, build it in the dashboard and change its id in
`wixForms.ts`.

## Project structure

```
src/
  wix/            Wix's shipped data layer (events, forms, blog, pricing-plans, donations) — don't edit
  hooks/<vertical>/, components/<vertical>/   Wix's shipped hooks and components (+ WOCRA's own Wocra* views)
  components/ui, common, layout, sections     WOCRA design components
  components/common/WixForm.tsx               Renders any Wix form from its schema
  layouts/BaseLayout.astro                    WOCRA chrome; SiteLayout.astro wraps it for Wix's pages
  pages/          Routes (Astro, server-rendered)
  data/, services/, types/                    WOCRA editorial content
  config/         routes, nav, wixForms, redirects.mjs (legacy URL → new route, 301)
  styles/         global.css (Tailwind + Wix @theme mapped to the WOCRA palette) + wocra.css, tokens, fonts
.agents/skills/   Wix's headless kit, templates and docs used to build this (kept with the project)
```

## Handover and production checklist

- `docs/HANDOVER.md`: what the client edits in the Wix dashboard, what needs a developer, how to publish, payments, rollback.
- Primary domain will be `wocra.org` (the previous domain becomes secondary). Update `PUBLIC_SITE_URL` when it is live.
- Local git repository with a backup commit; no remote is configured.

## Redirects

`src/config/redirects.mjs` maps the current site's pages (from its sitemap) to the new routes,
including `/event-details/<slug>` → `/events/<slug>` and `/post/<slug>` → `/blog/<slug>` (a rest param, like the blog route). All were clicked through on the preview on 2026-12-30.

## Open items (need WOCRA)

- **Payments:** paid tickets, memberships and donations need a connected payment method on the
  parent site. Until then hosted checkout shows "We can't accept online payments."
- **Forms:** dedicated forms for founder interest, Founders House partners, Associate Board and
  speaking (they use "Contact us" today). The "Get In Touch" form has a field labeled `form_field`
  that should be renamed in the dashboard.
- **Summit 2027 city:** the mockup says Columbus; the 2026 Summit (Wix Events) was in Atlanta.
- **Donations:** the campaign image is Wix's default; the current site's Donate button goes to the
  Columbus Foundation (external). Decide which giving route leads.
- **SEO:** pages set their own titles and descriptions. Wix's SEO settings apply to event and blog
  post pages.
- **Images:** the mockup photos ship with the site (`public/assets`). Moving them into Wix Media
  would let the owner swap them.
- **Not built:** member login and accounts (Wix Members has 292 members; the old header had
  "Log in"), Bookings (only a sample service), and donation draft recovery after an abandoned
  checkout.
