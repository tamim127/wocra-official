# Production QA report: wocra.org (31 Dec 2026)

Tested on the live site (https://www.wocra.org) after go-live. "Checked" = verified by script or in a browser on production.

## Checked and working
| Area | Result |
|---|---|
| Domains | wocra.org primary; wocretailalliance.org (with and without www) and www.wocra.org redirect with a 301, path kept. HTTPS certificate valid. |
| Pages | 24 pages and 73 sitemap URLs crawled; all return 200 except old URLs that now redirect (see Fixed). Real 404 page for unknown URLs. |
| Links and images | 136 internal and external links and every image checked; no broken ones (LinkedIn answers bots with 999, which is normal). |
| SEO | robots.txt and sitemap.xml present; one `<h1>`, title, description, canonical (= the primary domain) on every page. |
| Mobile | No horizontal overflow at 375 px on home, about, community, programs, organizations, plans, donate, events, login. Mobile menu opens. |
| Forms (4) | "Get on the List", "Subscribe", "Get In Touch", "Contact us": field validation messages appear, valid submissions are saved in Wix Forms (Dashboard > Forms > submissions), the contact is created, the thank-you message shows. Real visitors have already used Subscribe on 29-30 Dec. |
| Form automations | An owner-notification automation exists for each of the four forms ("New submission received for ..."), and "Show submissions in Inbox". Email delivery itself cannot be seen from the API: please confirm the notification mail arrived in the owner inbox. |
| Membership plans | 8 plans listed with price; plan pages open; Subscribe opens the secure Wix checkout on wocra.org with "Sign Up / Log In" and the order summary. |
| Donations | Donate page; Donate $20 opens the secure Wix checkout (Apple Pay, PayPal, Venmo, Google Pay). |
| Events | Upcoming/past lists, event pages, "This event has ended" state. |
| Members | /login shows Sign in and Sign up with the reCAPTCHA; the auth endpoints answer 400 to incomplete requests, never 500; /account shows the visitor state. |
| CMS | Editing a field in Wix CMS changes the live page in under 30 seconds (tested on the live site and reverted). |

## Fixed during this check
1. **Empty form submission.** "Get on the List" had no required field, so an empty form was accepted (an empty submission was recorded). Email is now required on any form where the owner left every field optional.
2. **Old URLs that returned 404** (they were in the sitemap): `/events/<event>/form`, `/big-summit-speakers/<name>`, `/members-area/<name>/profile` now redirect to the event, the Summit page and the community page.
3. Canonical and share-image addresses now follow the primary domain automatically.

## Could not be tested by an assistant (please test once by hand)
- **Member sign-up / verification code / sign-in / sign-out.** Wix protects sign-up with a CAPTCHA that automation must not bypass, and real passwords must not be typed by the tester. Steps: open /login > Sign up > tick the CAPTCHA > create an account with a real mailbox > enter the verification code from the email > you land on /account > sign out > sign in again. Then delete that test member in Dashboard > Contacts.
- **A paid subscription or donation.** Wix Payments is in "accepting payments only" mode until the owner claims the Wix Payments account (payouts blocked). Do one small real donation or the cheapest plan and refund it.
- **Event registration / tickets:** there is no upcoming event right now. Create a free test event and register once.
- **Email arrival** of the form notifications and the welcome email for new members.

## Known and harmless
- Browser console shows `403 .../members/v1/members/my` and `AppId ... Client 404` on every page: Wix platform calls made for anonymous visitors. No effect on visitors.
- The Associate Board and founder interest forms use the general "Contact us" form until dedicated forms are built in Wix.
- Donation checkout still names the campaign "WOC Retail Alliance" (edit the campaign in Wix Donations).

## Test data left behind (delete in the dashboard)
Five form submissions and one contact created by this check, all with `wocra-qa-test@example.com`:
Dashboard > Forms > submissions (Get on the List x2 incl. one empty, Subscribe, Get In Touch, Contact us) and Contacts.
