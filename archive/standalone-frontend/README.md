# WOCRA — WOC Rise & Advance · Website frontend

Production-ready frontend for the WOCRA website, built from the approved
"Direction 2 — Elevated Future" homepage concept and the WOCRA'27 Creative &
Execution Brief.

- **Stack:** Astro 7 · React 19 · TypeScript (strict) · CSS Modules · GSAP (ScrollTrigger)
- **Status:** runs and builds locally against **local reference data**. It is
  *not* connected to Wix, has no backend, and is not deployed anywhere. Forms
  validate input but **never send data and never show a fake success**.
- **Next step:** the official Wix-managed Headless migration. The
  [Wix Headless integration](#wix-headless-integration) section explains how
  this code plugs into that project.

---

## Quick start

Requires **Node.js ≥ 22.12** (developed on Node 24, npm 11).

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:4321.

| Script            | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Dev server with hot reload (alias: `npm start`)                 |
| `npm run check`   | Type-checks `.astro`, `.ts`, `.tsx` (`astro check`)              |
| `npm run build`   | `astro check` then a static production build into `dist/`       |
| `npm run preview` | Serves the built `dist/` locally to test the production output |

### Environment

Copy `.env.example` to `.env` if you need to change anything:

| Variable             | Default             | Purpose                                                             |
| -------------------- | ------------------- | ------------------------------------------------------------------- |
| `PUBLIC_DATA_SOURCE` | `local`             | `local` uses `src/data`; `wix` uses `src/services/wix` (stubs today) |
| `PUBLIC_SITE_URL`    | `https://wocra.org` | Canonical URLs, Open Graph URLs, and the sitemap                    |

> Setting `PUBLIC_DATA_SOURCE=wix` today makes every data call fail with a
> clear "not connected" error, so pages show their error states. That's
> intended: it shows how the UI degrades when a source is down.

---

## Project structure

```
public/
  assets/brand/        W mark (logo)
  assets/fonts/        Self-hosted Cormorant Garamond + Montserrat (OFL, licence included)
  assets/images/       Photography and the Founders House concept illustration
  favicon.png  robots.txt
src/
  components/
    ui/                Primitives: Button, TextLink, Eyebrow, Icons
    common/            Shared blocks: FormRenderer, States (empty/error/notice/spinner),
                       StoryDetail, ProgramCard, EventList, PageHero, Section,
                       FeatureList, FormSection, Faq, Seo
    layout/            PromoBar, Header (nav + full-screen menu), Footer, MotionToggle
    sections/home/     Homepage sections (also reused on inner pages)
  layouts/             BaseLayout.astro (head/SEO, header, footer, scripts)
  pages/               File-based routes (see "Routes")
  hooks/               useMotionPaused, useReducedMotion, useInterval, useFormSubmission
  services/            Data access layer
    local/             Local reference provider (implemented)
    wix/               Wix providers (stubs — see integration guide)
    index.ts           Picks the provider from PUBLIC_DATA_SOURCE
    forms.ts           Forms-only entry point for client islands
  data/                Local reference content (development only)
  types/               Content, form, and service contracts
  styles/              tokens.css (palette, type scale), fonts.css, global.css
  utils/               validation, date formatting, load() helper
  config/              routes, site/nav config, env, redirect inventory
  scripts/reveal.ts    GSAP scroll reveals (respects motion preferences)
```

---

## Architecture

```
page (.astro)  ──►  services (interfaces)  ──►  provider: local | wix
     │                                              │
     ▼                                              ▼
components (React/Astro, presentation only)     src/data  |  Wix (after migration)
```

- **Presentation** (`components/`) receives typed props only. No component
  imports `src/data`, and no dynamic content is hard-coded in UI.
- **Business logic** lives in `services/`, `hooks/`, and `utils/`: validation,
  submission state, motion state, date formatting.
- **Data sources** sit behind the interfaces in `src/types/services.ts`
  (`ContentService`, `EventsService`, `FormsService`). Every method is async,
  so the local and Wix providers are interchangeable.
- **Types** in `src/types/content.ts` are the content model. Each one maps to
  a Wix CMS collection, Wix Events object, or Wix Forms definition.
- **Rendering:** pages are rendered on the server (static output locally).
  Interactive parts are React islands that hydrate only where needed:
  - Header: `client:load`
  - Hero, Pillars, Impact Stories, Return on Connection, forms: `client:load` or `client:visible`
  - Motion toggle: `client:idle`
- **Failure isolation:** pages load each data set through `load()`
  (`src/utils/result.ts`). A failing source renders an error state for that
  section only; the rest of the page still renders.

### UI states

| State      | Where                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------ |
| Loading    | Form submit buttons (spinner + "Sending…", `aria-busy`), disabled fields while submitting  |
| Empty      | Events, Insights, Leadership, Summit dates: `EmptyState` with a next step                   |
| Error      | Every data-driven section (`ErrorState`, `role="alert"`); form errors                       |
| Validation | Per-field messages, `aria-invalid` + `aria-describedby`, focus moves to the first error    |
| Pending    | `StatusNotice` for unverified stories, unapproved details, draft privacy text              |

### Motion and accessibility

- A single **motion store** (`src/hooks/motionStore.ts`) drives the Pause/Play
  control, hero cross-fades, marquees, GSAP parallax, and reveals. It respects
  `prefers-reduced-motion` and remembers the visitor's choice for the session.
- Semantic landmarks, skip link, one `<h1>` per page, visible focus styles, and
  keyboard support:
  - Tabs use arrow, Home, and End keys.
  - The full-screen menu traps focus, closes on Escape, and restores focus.
- Decorative duplicates (marquee copies, watermarks) are `aria-hidden`.
- SEO: per-page title and description, canonical URL, Open Graph/Twitter tags,
  NGO JSON-LD, an FAQ JSON-LD on About, a sitemap, and `robots.txt`.
  Unverified story pages and the draft privacy page are `noindex`.

---

## Routes

Paths are defined once in `src/config/routes.ts`.

| Route                 | Page                         | Anchors / forms                                                        |
| --------------------- | ---------------------------- | ---------------------------------------------------------------------- |
| `/`                   | Home (mockup recreation)     | `#join` community signup, `#return-on-connection`                      |
| `/about`              | About, mission, evolution    | `#our-evolution` (name change + FAQ), `#leadership`                     |
| `/community`          | Community                    | `#join` community signup                                               |
| `/programs`           | Programs & Events            | `#upcoming`, `#updates` event updates                                  |
| `/programs/[slug]`    | Program detail (4 programs)  | `#dates`, `#updates`                                                   |
| `/big-summit`         | B.I.G. Summit                | `#schedule`, `#recap`, `#updates`                                      |
| `/founders`           | Founders                     | `#founder-interest`                                                    |
| `/founders-house`     | The Founders House           | `#founder-interest`, `#partner`, `#updates`                            |
| `/associate-board`    | Associate Board announcement | `#interest`                                                            |
| `/for-organizations`  | For Organizations            | `#return` planner, `#contact` inquiry, `#speaking` request             |
| `/impact`             | Impact & Stories             | —                                                                      |
| `/impact/[slug]`      | Story detail                 | —                                                                      |
| `/insights`           | Insights (empty state)       | —                                                                      |
| `/insights/[slug]`    | Article (none generated yet) | —                                                                      |
| `/donate`             | Donate / giving inquiry      | `#give`                                                                |
| `/privacy`            | Privacy (draft structure)    | —                                                                      |
| `404`                 | Not found                    | —                                                                      |

**Navigation:** primary navigation follows the brief (About, Community,
Programs & Events, Founders, For Organizations, Insights). The mockup's other
destinations (B.I.G. Summit, Founders House, Impact & Stories, Associate
Board) are in the full-screen menu and the footer. Placeholder links in the
mockup (such as `Founders.dc.html`) are mapped to real routes.

---

## Content honesty rules (enforced in code)

1. **No fabricated outcomes.** Each story step whose value is unknown is
   `null` and renders "To be confirmed with permission". The label "VERIFIED
   OUTCOME" appears only when `verification === 'verified'`.
2. **No invented metrics.** The Return on Connection planner shows only the
   number of people the visitor enters. Introductions and learning-hour
   estimates stay "—" with a pending note until `returnModel.ratios` is
   filled from WOCRA's documented program data.
3. **No invented dates.** Events and the Summit show "Dates to come" until a
   real date exists. The events list is empty, so pages show empty states.
4. **No fake submissions.** The local forms provider validates, waits briefly,
   then returns `not_connected`. The UI then says plainly that nothing was
   sent. `success` exists in the type for the real Wix provider only.
5. **Permissions are tracked.** Each `MediaAsset`, quote, and spotlight has
   `permission: 'pending' | 'confirmed'`. Everything is `pending` except the
   concept illustration.

---

## Wix Headless integration

> Do **not** create a new Wix site or start the migration from this repo.
> The migration is Wix-managed. This section describes what to do with this
> code **after** Wix provides the Headless project.

### 1. Merge into the Wix-generated project

The Wix Headless project will come with its own `astro.config`, adapter,
Wix integration, and environment/credential setup. **Keep those.** Then:

1. Copy `src/` and `public/assets/` into the Wix project.
2. Merge `tsconfig.json` `compilerOptions.paths` (the `@components/*`,
   `@services/*`, and other aliases).
3. Add the `react()` integration (and optionally `sitemap()`) to the Wix
   project's `astro.config`. Keep its adapter and `output` setting.
4. Add `react`, `react-dom`, `@astrojs/react`, and `gsap` to its dependencies.
5. Run `npm run build` there to confirm it compiles before wiring data.

### 2. Implement the Wix providers

Only `src/services/wix/*` should change. Components and pages stay as they
are.

- Use the Wix client and SDK modules that the migrated project provides,
  following Wix's official Headless documentation. **No endpoints or
  credentials are assumed or hard-coded here.** Put credentials only in the
  environment variables the Wix project defines.
- Map each Wix item to the types in `src/types/content.ts` inside the provider,
  for example a `mapProgram(item): Program` function. Keep the mapping out of
  components.
- Keep the honesty rules: return `null` for missing facts, `verification:
  'in_verification'` until approved, and `permission: 'pending'` until
  confirmed.

| Interface method                      | Suggested Wix source (confirm against the migrated site)  |
| ------------------------------------- | --------------------------------------------------------- |
| `getPrograms` / `getProgramBySlug`    | CMS collection "Programs"                                 |
| `getImpactStories` / `…BySlug`        | CMS collection "Impact Stories" (brief: working story CMS) |
| `getFounderSpotlights`                | CMS collection "Founder Profiles"                         |
| `getFoundersHouse`                    | Single-item CMS collection                                |
| `getOrgPaths`                         | CMS collection "Organization Services"                    |
| `getReturnModel`                      | Single-item settings collection (ratios + source note)    |
| `getActiveAnnouncements`              | CMS collection "Announcements" (with `expiresAt`)         |
| `getInsights` / `getInsightBySlug`    | Wix Blog or an "Insights" collection                      |
| `getPeople(group)`                    | CMS collection "People"                                   |
| `getPillars`, `getMosaicTiles`        | Static config or small CMS collections                    |
| `getMedia*`                           | Wix Media URLs on the items above                         |
| `EventsService.*`                     | Wix Events (upcoming/past; Summit as a featured event)    |
| `FormsService.submit`                 | Wix Forms, or CRM contact + submission                    |

**Forms.** The eight form definitions in `src/data/forms.ts` describe the
fields, labels, and validation. Create matching forms in Wix and map field
names one to one:

- `community-signup`
- `event-updates`
- `organization-inquiry`
- `speaking-request`
- `founder-interest`
- `founders-house-partner`
- `associate-board-interest`
- `giving-inquiry`

`submit` must return `success` only when Wix confirms the submission. Return
`error` with a user-safe message otherwise. Marketing consent is a separate
optional checkbox (`marketingConsent`), as the brief requires.

**Static vs. on-demand pages.** Locally, dynamic routes use
`getStaticPaths`. If the Wix project renders on demand (SSR), either keep
`getStaticPaths` with a rebuild on publish, or remove it and look items up
with `get…BySlug` (returning a 404 when the result is `null`).

### 3. Switch the source

Set `PUBLIC_DATA_SOURCE=wix`, then test every page. A section whose provider
throws renders its error state, so a half-wired provider is easy to see.
`src/data` can then be deleted or kept as fixtures.

### 4. Redirects and continuity

Fill `src/config/redirects.ts` with every legacy WOC Retail Alliance URL and
its new route during the Wix audit. Then apply them as 301s in Wix and test
each one. The list is empty on purpose, because guessing old paths would
create broken redirects.

---

## Open content decisions (need WOCRA confirmation)

| Item | Where | Current handling |
| ---- | ----- | ---------------- |
| "Blaze. Innovate. Grow." Founders House tagline (mockup) vs. the brief's newer messaging | `src/data/founders.ts` | Kept from the mockup, flagged in a comment |
| B.I.G. Summit 2027 in **Columbus** (mockup) | `src/data/programs.ts` | Shown, `locationConfirmed: false`; dates null ("Dates to come") |
| Mockup outcome "11 founders gained retail placement" | `src/data/stories.ts` | Removed (set to null) until verified |
| Mockup ROI multipliers (introductions, learning hours) | `src/data/organizations.ts` | Not used. `ratios: null` and the planner shows a pending state |
| Photo and quote permissions (Amy Wister spotlight, all event photos) | `src/data/media.ts`, `founders.ts` | `permission: 'pending'` |
| Partner/sponsor logos visible in the `community-leaders` photo backdrop | `src/data/media.ts` notes | Confirm logo-use rights or crop |
| Associate Board eligibility, commitments, selection, dates | `src/data/pages.ts` | Pending notice; only "announced Dec 2026 / kickoff Feb 2027" shown |
| Leadership and board profiles | `src/data/announcements.ts` (`people`) | Empty state |
| Privacy policy text | `src/pages/privacy.astro` | Draft structure, `noindex` |
| Online giving provider | `src/pages/donate.astro` | Giving inquiry form only; no payment flow |
| Production domain | `PUBLIC_SITE_URL` | Defaults to `https://wocra.org`; confirm before launch |

---

## Verification

Run locally before every hand-off:

```powershell
npm run build
```

This runs `astro check` (0 errors, 0 warnings, 0 hints at the time of
writing) and builds 21 static pages plus `sitemap-index.xml`.

Manual checks completed in a browser on the dev server:

- Desktop (1440px), tablet (768px), and mobile (375px) on the homepage and
  inner pages.
- No horizontal overflow on any route at 375, 768, or 1024px.
- One `<h1>` per page.
- Menu dialog: focus trap, Escape to close, focus restored.
- Form validation, then the "not connected" result; no success state is
  shown locally.
- Pause motion control.
