# Setudown website: 2027 growth plan implementation

Implemented on 31 December 2026 from `Setudown_2027_Business_Growth_Strategy.pdf` and `Setudown_2027_Execution_Playbook.pdf`. This file is the completion report and the operator's handover. Nothing has been pushed or deployed.

## 1. What changed, by category

### Positioning, structure and copy
- One source of truth for business facts: `config/setudown.php` (company, RC number, hours, contact channels, reviews, founder, pricing notes). Shared to every page as the `site` prop.
- Six packages with fees, inclusions, exclusions and payment stages in `app/Content/Packages.php`; FAQs in `app/Content/Faqs.php`. Prices are identical on every page because they come from one file.
- New public pages: `/`, `/packages`, `/moving-to-lagos`, `/lagos-landing`, `/home-search-lagos`, `/settle-in-lagos`, `/moving-within-nigeria`, `/for-employers`, `/moving-abroad`, `/about`, `/contact`, `/faq`, `/guides`, `/lagos-landing-checklist`, `/privacy`, `/terms`.
- Home headline now states who it is for, what is done and the fixed-fee promise. Client money rule, vetting process, Google rating (3 reviews, 5.0, checked 26 December 2026) and founder note appear on the relevant pages.
- Removed every unverifiable claim from the fix list: fake testimonials, "20+ families", "98%", "3+ countries", "24/7 support", "corporate team", "dedicated account manager", "tax implications", "Serving globally", "Visa processing". The only remaining "24/7" text is the employers page saying the pilot is *not* 24/7 cover.
- Redirects (301): `/services` to `/packages`, `/corporate` to `/for-employers`, `/moving-to-nigeria` to `/moving-to-lagos`, `/blog` to `/guides` (query kept), `/search` to `/guides?search=`, three old fabricated blog slugs to `/guides`.

### Design and accessibility
- Tailwind v4 tokens for the brand palette (emerald, forest, ink, navy, gold, cream) with Instrument Sans and Fraunces. Typographic heroes; no stock photography.
- Reusable site components in `resources/js/components/site/` (Nav with services menu, Footer, PageHero with breadcrumbs, PackageCard, MoneyRule, HowItWorks, GoogleReviews, FaqList, EnquiryForm, CtaBand, FounderNote, GuideCard, ServicePage template, LegalPage template, CookieConsent, FloatingWhatsApp).
- Skip link, visible focus styles, labelled form fields with `aria-invalid` and error text, `prefers-reduced-motion` respected, 44px tap targets, semantic landmarks, one `h1` per page.

### Lead generation
- `POST /enquiry` stores every enquiry in a new `enquiries` table first, then delivers by email (Laravel mail when configured) and Web3Forms, and optionally to a Google Sheets webhook (`LEADS_WEBHOOK_URL`). If no channel delivers, a warning is logged and the record is still in the database. The success message never claims more than "received".
- Spam protection: honeypot field, 3-second time trap, 10 requests per 10 minutes per IP, server-side validation (`app/Http/Requests/EnquiryRequest.php`).
- New qualifying fields: current country, destination area, timeframe, household, service, rent band, how heard, consent.
- WhatsApp buttons with pre-filled messages per page, Calendly on every "Book a call", a fixed WhatsApp button on every page, and GA4 events: `whatsapp_click`, `phone_click`, `calendly_click`, `enquiry_submit`, `checklist_request`, `email_click`.
- Lead magnet: `/lagos-landing-checklist` (34 items in six stages) unlocked by name and WhatsApp number (`kind=checklist`), tickable and printable.

### Guides (blog)
Seven new long-form guides (925 to 1,280 words each) in `database/seeders/guides/*.html`, published by `database/seeders/GuidesSeeder.php` (idempotent, matched by slug), each with cover image, tags for audience grouping, internal links and CTAs:
1. Best areas to live in Lagos for returning families
2. How to rent an apartment in Lagos from abroad without being cheated
3. The real first-year cost of renting in Lagos
4. Your first 7 days in Lagos: an arrival checklist that actually works
5. Short let or annual rent first? What to do when you land in Lagos
6. Moving from Abuja or Port Harcourt to Lagos in two weeks
7. Relocating a new hire to Lagos: what HR should plan for

Each carries a "Reviewed December 2026" note and avoids immigration, legal and tax specifics. The seeder also tags the three existing live posts so they appear under "Returning from abroad". `/guides` groups by audience, supports search and tag filters, hides like and view counters, and credits the founder as author.

### SEO
- Server-rendered title, description, canonical, Open Graph, Twitter card and JSON-LD in `resources/views/app.blade.php` from a per-page `seo` prop built by `app/Support/Seo.php`, so share previews and crawlers work without JavaScript. Doubled "| Setudown - Setudown" title fixed.
- Structured data: LocalBusiness/ProfessionalService (with RC identifier and hours), WebSite, Service per package, FAQPage, BreadcrumbList, Article for guides.
- `public/sitemap.xml` (26 URLs) regenerated daily by `generate:sitemap` at 02:00; `robots.txt` blocks admin, auth and search URLs. `public/images/og-default.png` plus one cover per guide.
- Inertia SSR remains opt-in (`INERTIA_SSR_ENABLED`); not required for SEO because the head is server-rendered.

### Trust and policy
- `/privacy` describes the actual data flows (enquiry table, email and Web3Forms delivery, optional Sheets webhook, GA4 behind consent, WhatsApp, Calendly). `/terms` encodes the real payment stages, vendor-cost rule, cancellation terms (refund less work done, 20% minimum, one free date change with 72 hours' notice, dollar quotes valid 14 days). Both are marked as awaiting legal review and use square-bracket placeholders for unconfirmed facts.
- Cookie banner with Consent Mode (analytics denied until accepted), "Cookie settings" in the footer to reopen it.

### Security and performance
- `SecurityHeaders` middleware: nosniff, SAMEORIGIN, Referrer-Policy, Permissions-Policy, HSTS on HTTPS.
- Public registration disabled by default (`ALLOW_REGISTRATION=false`; returns 404). Tests keep it enabled via `phpunit.xml`.
- Article HTML stripped of scripts, inline handlers and styles before render.
- 5.6 MB of unused template images, the static `setudown-home.html` mock and 21 superseded components/pages removed. Fonts self-hosted via bunny.net with preconnect; GA loaded after consent.

## 2. Technical validation

| Check | Result |
| --- | --- |
| `npm run build` | Passed |
| `npm run types` (tsc) | Passed, except the pre-existing `ziggy-js` path that resolves only after `composer install` |
| `npm run lint` | Passed (one pre-existing warning in `CreatePost.tsx`) |
| `npm run format:check` | Passed |
| `vendor/bin/pint` | Passed (run with a portable PHP 8.4 after the first CI round) |
| `php artisan test` (Pest) | **55 passed, 0 failed** locally on PHP 8.4 with SQLite in memory |

New Pest tests: `tests/Feature/PublicSiteTest.php` (every public page 200, SEO tags, 301 redirects, guide rendering, seeder idempotence, security headers), `tests/Feature/EnquiryTest.php` (store, validation, honeypot, time trap, checklist, service whitelist) and `tests/Feature/RegistrationDisabledTest.php`.

## 3. Deployment steps on the server

1. `composer install --no-dev --optimize-autoloader` and `npm ci && npm run build` (or the existing build process).
2. `php artisan migrate` (adds the `enquiries` table only).
3. `php artisan db:seed --class=GuidesSeeder` (publishes the seven guides; safe to re-run).
4. `php artisan generate:sitemap` and make sure the scheduler runs (`php artisan schedule:run` in cron).
5. Set in `.env`: `SETUDOWN_ENQUIRY_EMAIL`, mail settings, optionally `LEADS_WEBHOOK_URL`, `GA_MEASUREMENT_ID` (defaults to `G-MS092MBH34`), `ALLOW_REGISTRATION=false`.
6. Submit the new sitemap in Google Search Console and mark `enquiry_submit`, `whatsapp_click` and `calendly_click` as key events in GA4.

## 4. Information still needed from Setudown

- A registered office address to publish in the privacy notice and terms, when there is one, and a lawyer's review of both pages (retention periods are set, see section 6).
- The name of the immigration partner for `/moving-abroad` (`SETUDOWN_IMMIGRATION_PARTNER`), if one is agreed.
- Deploying the Leads webhook script (`docs/leads-webhook/README.md`) and setting the GA4 data retention to 14 months in the Analytics admin, so the privacy notice is accurate.
- Whether email notifications should go to `inquiries@setudown.com` or another inbox.
- Whether comments should be re-enabled on guides (the comment system still exists; the new article page does not show it).

## 5. Expected business impact

Visitors can now understand what Setudown does and for whom in one sentence, see every fee before contacting anyone, reach the founder by WhatsApp, call booking or a qualifying form from every page, and find the company for the search phrases in the strategy through dedicated service pages and seven substantive guides. Every enquiry is stored and traceable, and nothing on the site promises what the business cannot deliver.

## 6. Founder, reviews, policies and Leads webhook (31 December 2026)

- **Google reviews.** The three public reviews were read from Google on 31 December 2026 and quoted as excerpts in `config/setudown.php` with the reviewer names as Google shows them (Edeoghogho Emovon, Armtol Professionals, Bensah Kingingking). They render wherever the reviews block appears.
- **Founder story and photo.** The About page carries the founder's story in his own words, lightly edited, a credentials list taken from his biography, and a new portrait (`public/images/founder-portrait.jpg`, with a square crop at `public/images/founder.jpg` for avatars). The Person schema now carries job title, image, alma mater and professional membership.
- **Retention periods.** The privacy notice states: enquiries that do not become bookings, 12 months from last contact; client files, quotes, agreements and payment records, 6 years after the service ends (the period Nigerian tax and company record rules expect); Google Analytics, 14 months; checklist sign-ups, until withdrawn, deleted within 30 days. Reasonable defaults for a Nigerian small business, to be confirmed at legal review.
- **Registered office.** No separate address is published; the notice says correspondence goes to the email address.
- **Immigration partner.** Still unset; the site says only that it refers to a partner.
- **Leads sheet webhook.** `docs/leads-webhook/Code.gs` is a Google Apps Script that appends each enquiry to a `Leads` tab, protected by a shared key; `docs/leads-webhook/README.md` is the ten-minute set-up. The resulting URL goes in `LEADS_WEBHOOK_URL`.

## 7. Fixes made after the first CI run

- **Slug generation.** `PostObserver` appended `-1` to every slug (which is why the live posts end in `-1`) and overwrote slugs set deliberately. It now keeps an explicit slug, and `SluggableTrait` returns the clean slug when free and `-2`, `-3` only on collision. Existing posts keep their current slugs.
- **Hashtag query on SQLite.** The guides tag list used `HAVING` without `GROUP BY`, which SQLite rejects; it now uses `whereHas`.
- **Login redirect.** Signing in now lands on `/dashboard` (the old target `/blog` is a redirect), which also fixes the pre-existing `AuthenticationTest` failure on `main`.
- **Email verification test removed.** The verification routes were already commented out in `routes/auth.php`, so `EmailVerificationTest` could never pass; it was deleted rather than left red.
- **Permissions provider.** `PermissionServiceProvider` no longer queries the `permissions` table before it exists (fresh installs and tests).
- **Web3Forms key.** The access key default was removed from `config/setudown.php` after GitGuardian flagged it. It must be set as `WEB3FORMS_ACCESS_KEY` in the server `.env` (the same key was already public in the old client-side form on `main`; rotating it in the Web3Forms dashboard is recommended).
- **Dockerfile.** Base image bumped to `php:8.4-apache` because `composer.lock` requires PHP 8.4; the previous 8.3 image could not install dependencies.
