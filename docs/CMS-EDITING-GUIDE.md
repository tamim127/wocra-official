# Editing the website content (Wix CMS)

Every page of the website has its own collection in the Wix dashboard. Open **CMS** in the dashboard
(https://manage.wix.com/dashboard/f9b934c3-3cc2-4510-9106-bb4001fdf568/wix-cms), pick the collection, edit and
save. The website shows the change on the next page load (within about 15 seconds). No developer or release is needed.

- **Page collections** (marked "one row") hold one row: that page's text, links and photos. Edit that row.
- **List collections** (marked "many rows") hold repeating things: cards, FAQ items, menu links, photo tiles.
  Edit a row, add a row, or change the **Order** number to reorder. Delete a row to remove it.
- Photos: choose or upload from the Wix Media Manager. Each photo has a "description" field (for screen readers and Google): fill it in.
- Links: use `/about` style addresses for pages on this site, or a full `https://…` address for other sites.
- Long text fields use a text editor; paragraphs are kept, bold/italic formatting is not shown on the site.
- Events, blog posts, membership plans, forms and donation campaigns are still edited in their own Wix apps.

## Whole site (top bar, header, menu, footer)

| Collection | Type | What you can edit |
|---|---|---|
| **Site Settings (all pages)** | one row | Brand, SEO, Social, Top bar, Header, Menu, Footer |
| **Menu & Footer Links** | many rows | Where it appears, Link text, Link address, Short description, Open in a new tab |

## Home page

| Collection | Type | What you can edit |
|---|---|---|
| **Home Page** | one row | SEO, Hero, Photo strip, Connect, Impact, Programs, B.I.G. Summit band, Founder spotlight, For Organizations band, Return on Connection, Join band |
| **Home · Connect / Grow / Inspire** | many rows | Key, Number, Big word, Line under the word, Bullet 1, Bullet 2, Bullet 3, Link text |
| **Home · Scrolling photo strip** | many rows | Row, Type, Photo, Description for screen readers, Word, Tile width in pixels, Which part of the photo to show, Tile colour |
| **Home · Announcement band** | many rows | Small heading, Opening words, Highlighted words, Rest of the sentence, Button text, Button link, Hide after this date |

## About

| Collection | Type | What you can edit |
|---|---|---|
| **About Page** | one row | SEO, Hero, Mission & Vision, Our Evolution, Who We Serve, Leadership, Closing band |
| **About · Questions about the change (FAQ)** | many rows | Question, Answer |
| **About · Who we serve (cards)** | many rows | Card · Title, Card · Text |

## Community

| Collection | Type | What you can edit |
|---|---|---|
| **Community Page** | one row | SEO, Hero, Who Belongs, Community strip, Join band |
| **Community · Who belongs (cards)** | many rows | Card · Title, Card · Text |

## Programs & Events

| Collection | Type | What you can edit |
|---|---|---|
| **Programs Page** | one row | SEO, Hero, Programs, Upcoming events, Past events, Summit band, Updates form, Program page |
| **Programs** | many rows | Web address name, Number shown on the card, Title, Card summary, Program page · Description, Program page · Highlight 1, Program page · Highlight 2, Program page · Highlight 3 |

## Impact & Stories

| Collection | Type | What you can edit |
|---|---|---|
| **Impact Page** | one row | SEO, Hero, Stories, Story page |
| **Impact Stories** | many rows | Web address name, Short label, Category label, Title, Context line under the title, Verification, Step 1 · Label, Step 1 · Text |

## B.I.G. Summit

| Collection | Type | What you can edit |
|---|---|---|
| **B.I.G. Summit Page** | one row | SEO, Hero, Experience, Schedule, Recaps, Updates form |
| **B.I.G. Summit · Next Edition** | one row | Summit, Next edition |
| **B.I.G. Summit · The Experience Cards** | many rows | Card · Title, Card · Text |
| **B.I.G. Summit · Recaps** | many rows | Recap · Year, Recap · Title, Recap · Summary, Recap · Highlight tag 1, Recap · Highlight tag 2, Recap · Highlight tag 3, Recap · Highlight tag 4 |

## Founders

| Collection | Type | What you can edit |
|---|---|---|
| **Founders Page** | one row | SEO, Hero, Opportunities, Founder spotlight, Founder story, Interest form |
| **Founders Page · Opportunity Cards** | many rows | Card · Title, Card · Text, Card · Link address |
| **Founder Spotlights** | many rows | Spotlight · Founder name, Spotlight · Business name, Spotlight · Quote, Spotlight · Where / when featured, Spotlight · Photo, Spotlight · Photo description |

## The Founders House

| Collection | Type | What you can edit |
|---|---|---|
| **The Founders House Page** | one row | SEO, Hero, Concept, Inside the house, Sell form, Partner form, Updates form |
| **The Founders House · Details** | one row | House |
| **The Founders House · Inside the House Cards** | many rows | Card · Title, Card · Text |
| **The Founders House · Ways to Get Involved** | many rows | Link · Label, Link · Action text, Link · Address |

## Associate Board

| Collection | Type | What you can edit |
|---|---|---|
| **Associate Board Page** | one row | SEO, Hero, Purpose, What members do, Timeline, Interest form |
| **Associate Board · What Members Do Cards** | many rows | Card · Title, Card · Text |
| **Associate Board · Timeline Steps** | many rows | Step · Date / label, Step · Text |

## For Organizations (and Return on Connection)

| Collection | Type | What you can edit |
|---|---|---|
| **For Organizations Page** | one row | SEO, Hero, Ways to partner, Return on Connection, Proposal form, Speaking form |
| **For Organizations · Ways to Partner** | many rows | Way to partner · Title, Way to partner · Short summary, Way to partner · Details |
| **Return on Connection · Settings** | one row | Estimate |

## Events, Insights (blog), Membership, Donate, Groups

| Collection | Type | What you can edit |
|---|---|---|
| **Events Page** | one row | SEO, Hero, Upcoming, Past events, Event page, Registration confirmation |
| **Blog (Insights) Page** | one row | SEO, Hero, Latest, Empty list, Category page, Tag page, Category and tag pages, Article page |
| **Membership (Plans) Page** | one row | SEO, Hero, Options, Plan page |
| **Donate Page** | one row | SEO, Campaign, Campaign list, Thank-you page |
| **Community Groups Page** | one row | SEO, Hero, Groups |

## Privacy, Login, Account, 404

| Collection | Type | What you can edit |
|---|---|---|
| **Privacy Page** | one row | SEO, Hero, Policy |
| **Privacy Policy Sections** | many rows | Section heading, Section text |
| **Log In Page** | one row | SEO, Intro |
| **My Account Page** | one row | SEO, Intro, Links |
| **Page Not Found (404)** | one row | SEO, Hero |

## If something looks wrong
- A field left empty falls back to the original text built into the site.
- Do not rename collections or field keys; a developer must change those.
- To restore the original content of a collection, a developer can re-run `node scripts/cms-seed.mjs --allow-parent` on a new empty collection.
