# WOCRA website: how to update it

For the WOCRA team. Written 30 December 2026. Your site id is `f9b934c3-3cc2-4510-9106-bb4001fdf568`;
every dashboard link below starts with `https://manage.wix.com/dashboard/<site id>/`.

## 1. The short version

The new website is a custom-designed front end that reads your business data live from Wix.
**Anything you change in the Wix dashboard appears on the site on its own**, with no developer needed.
A few pieces of page copy live in the code instead (section 3).

## 2. What you can change yourself, in the Wix dashboard

| What | Where in the dashboard | What happens on the site |
| --- | --- | --- |
| Events: dates, tickets, RSVP, descriptions, photos | Events (`/events`) | Shows on **Events**, the program pages and the B.I.G. Summit page |
| Blog posts ("Insights") | Blog → Posts (`blog/posts`), Categories (`blog/categories`) | Shows on **Insights** (`/blog`) |
| Forms: fields, labels, thank-you messages | Forms (`wix-forms`) | Every form on the site follows the form's current fields |
| Membership plans and prices | Pricing Plans (`pricing-plans`) | Shows on **Membership** (`/plans`) |
| Donation campaign: amounts, goal, frequencies | Donations (`app/333b456e-dd48-4d6b-b32b-9fd48d74e163`) | Shows on **Donate** |
| Members | Contacts → Site Members | People who sign up on the site appear here |
| Payments | Accept payments (`wix-cashier/payments`) | Required before tickets, memberships and donations can be paid |

Tips:
- Give every form field a real label. A field with no label shows as "Your message" on the site.
- Events and blog posts need a photo to look their best.
- After you publish an event or post, it can take up to an hour to show on cached pages
  (the home page and the blog).

## 3. What a developer changes

These are in the code (`src/data`, `src/config`, `public/assets`) and need a new release:

- Home page text, the "Connect, Grow, Inspire" section, program descriptions, impact stories,
  founder spotlight, For Organizations paths, About page text.
- Photos used on the pages (`public/assets/images`).
- The menu, footer and page addresses (`src/config`).
- Which Wix form each section uses (`src/config/wixForms.ts`).
- Old-address redirects (`src/config/redirects.mjs`).

To publish a code change, from the project folder:

```powershell
npm install
npx @wix/cli@1.2.17 build
npx @wix/cli@1.2.17 release -c "what changed" -t minor
```

The first release goes to the **preview** site. The public site changes only when the migration is
completed (section 5).

## 4. Before taking real payments

1. **Claim your Wix Payments account.** The dashboard currently says payouts are blocked until the
   account is claimed. Customers can pay, but the money stays on hold until you do.
2. Make one small real purchase (a low-cost membership or a donation) and check the confirmation
   page and the order in the dashboard.
3. Until payments are fully set up, hosted checkout shows "We can't accept online payments."

## 5. Going live and rolling back

- The new site is a **preview** until the Wix migration is completed. Completing it makes the new
  site serve your domain. Wix finishes the switch on its side and notifies you in the dashboard.
- The migration can be reversed from the Headless settings in the dashboard (Reverse migration).
- Only one front end can be live at a time. The old Wix editor pages stop serving once the switch
  is made.
- After going live, check: the home page, an event page, the membership page, the donate page, the
  login page, and one old address (for example `/membership`) to confirm it redirects.

## 5b. Domain

- **Primary domain: `wocra.org`**; the previous domain (`wocretailalliance.org`) redirects to it. Domains are managed in the Wix dashboard (Domains).
- Canonical and social-share addresses follow the primary domain automatically (taken from the address the visitor used), so no code change is needed when the primary domain changes.
- Changing the primary domain in the Wix dashboard (Domains) switches the live site by itself; this was tested on 2026-12-31. If the new primary ever shows "Page wasn't found" for more than a few minutes, run `npm run republish` in the project folder once (it builds and releases the site).
- The nameservers of `wocra.org` are at Wix (`ns4.wixdns.net`, `ns5.wixdns.net`); DNS records are managed in the Wix dashboard.
- Events, blog posts and other Wix item pages already use the primary domain from Wix's own settings.

## 6. Known limits right now

- **Groups:** the Groups page lists groups only. Group posts and comments are not on the new site.
- **Members:** members can sign in and see an account page. There is no member directory.
- **B.I.G. Summit speaker directory** and **Book Online** from the old site are not rebuilt.
- **Instagram strip:** it links to the Instagram profile. It does not yet show live posts.
- **Return on Connection calculator:** shows the number of people only. Introductions and learning
  hours appear once WOCRA provides the figures (`src/data/organizations.ts`).
- **Privacy policy** is a placeholder outline until WOCRA supplies the approved text.
- **Sign-up:** new members pass a reCAPTCHA. Wix creates the member when they sign up, before the
  email is verified, and sends you a "new member" email. Notification settings are in the dashboard.

## 7. Safe handling

- The file `.env.local` holds Wix credentials. Never share it or commit it to git.
- The reCAPTCHA site key in it is public by design. The Wix client secret is not.
- The code is in a local git repository (`git log`). Copy the folder or push it to a private
  repository to keep an off-computer backup.

## 8. Who to ask

- Anything inside the dashboard (payments, plans, forms, members): Wix support.
- Anything about the design or code: your developer. Give them this file and `README.md`.
