# AKSAM — Alf Kessab Al Maghreb

Official web showcase, B2B lead capture backend (Cloudflare D1 + Google Sheets sync), and `/admin` leads dashboard for **AKSAM (Alf Kessab Al Maghreb S.A.R.L.)**, an industrial compound animal feed manufacturer and cereal trading company in Bir Jdid, Morocco.

## Features

- French, Arabic (RTL) and English, all set in Alexandria (served from `public/fonts`). See `design.md` for the design rules.
- **Product Lines & Technical Datasheets:** `BOVI`, `VLC GHANI`, `V+Intaj`, `Agneau Aïd`, `AKSAMIX™ CMV`, poultry/equine, and bulk grain trading, with printable PDF datasheets.
- **B2B Ration & Tonnage Estimator:** Shows the ration for each stage, estimates tonnage and 50 kg sacks, then pre-fills the quote form or a WhatsApp message.
- **Cloudflare D1 Persistence + `/admin` Leads Dashboard:** Every quote submission (`POST /api/inquiry`) is persisted in Cloudflare D1 (`aksam-inquiries`), viewable and manageable at `/admin` (status updates, internal notes, 1-click WhatsApp reply, Excel-ready UTF-8 CSV export).
- **Google Sheets Live Sync:** Automatically pushes every new inquiry via `ctx.waitUntil` to a bound Google Apps Script webhook (`scripts/google-sheets-webhook.gs`), with a 1-click backfill button in `/admin`.

## Required Cloudflare Worker Secrets

Set these securely via Wrangler (never commit secret values to Git):

```bash
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put ADMIN_SESSION_SECRET
npx wrangler secret put GOOGLE_SHEETS_WEBHOOK_SECRET
npx wrangler secret put GOOGLE_SHEETS_WEBHOOK_URL
```

## Anti-Spam & Brute-Force Protection

- **Rate limits (per client IP, 5 requests / 60 s):** `INQUIRY_LIMITER` guards `POST /api/inquiry` and `ADMIN_LIMITER` guards `POST /api/admin/login`. They are declared in `wrangler.jsonc` and activate on deploy. Without the binding (local dev) the Worker fails open.
- **Honeypot + timing:** the quote form carries a hidden `hp_site` field and sends the time-to-submit. Bots that fill the field or submit in under 1.5 s get a fake success and nothing is stored (`b2b_inquiry_spam_blocked` in the logs). A missing timing value is accepted on purpose, so visitors holding an older cached `app.js` never lose a lead.
- **Cloudflare Turnstile (opt-in):** create a Turnstile widget in the Cloudflare dashboard, then set the public site key and the secret. Until both exist the form works without it.

```bash
npx wrangler secret put TURNSTILE_SECRET_KEY
# Site key is public: add it to the "vars" block of wrangler.jsonc as "TURNSTILE_SITE_KEY".
```

When the secret is set, submissions without a valid token are rejected (`403`, `code: "captcha"`). If Cloudflare's verification endpoint is unreachable the Worker fails open and logs `turnstile_verify_unavailable`.

## Public pages and search

French uses the bare path. Arabic uses `?lang=ar` and English uses `?lang=en`. The Worker renders the homepage catalog and all 17 detail pages in the requested language before JavaScript runs. The French brochure at `/plaquette` has one canonical URL.

- Edit products, specifications and translations in `public/catalog.js`. The homepage and standalone sheets share this data.
- Edit ranges, services and product paths in `src/sections.js` and `public/catalog.js`. Templates are in `src/pages.js`, with styles in `public/guide.css`.
- Edit homepage search text in `public/head-meta.json`. The Worker builds metadata, structured data, `/robots.txt` and `/sitemap.xml` in `src/seo.js`. Keep the default static asset fallback disabled so that unknown pages return HTTP 404.
- Run `node scripts/check-search.mjs http://127.0.0.1:8787` with the local Worker running. For a live check, supply the public HTTPS origin instead. The check reads each sitemap URL, validates metadata and language links, follows the internal link graph, and checks preview images. It submits no forms.

### Connecting the company domain

1. Confirm the preferred hostname, current website URLs and DNS provider with AKSAM. Record the current DNS configuration, especially mail and verification records. Use the confirmed factory address of Km 5,3 RP 3475, Laghdira, 24150 Bir Jdid, Maroc.
2. Connect the hostname to the existing Worker and check HTTPS before redirecting any traffic. Set `SITE_ORIGIN` in `wrangler.jsonc` to the preferred HTTPS origin, then deploy. Leave the existing D1 binding and secrets in place.
3. Redirect alternate site hostnames permanently to the preferred host, preserving paths and query parameters. Map any changed legacy pages to the closest corresponding pages. Keep the old hostname available for redirects.
4. Run the live check against the new origin and verify redirects, the brochure, the quote form and the admin login. Verify the domain in Google Search Console, submit `/sitemap.xml` and inspect representative product and language URLs.

## Local Development & Deployment

```bash
npm install
npx wrangler d1 migrations apply aksam-inquiries --local
npm run dev
```

## Browser tests

The tests start a local Worker on port 8792 and intercept inquiry submissions. They cover the sitemap, language links, non-JavaScript catalog, responsive navigation, keyboard access, printing, estimated tonnage and quote requests.

```bash
npx playwright install chromium
npm test
```

Set `CHROMIUM_EXE` to use an existing Chromium executable. For a manual end-to-end test with local D1, use the development instructions above and leave the Google Sheets webhook unconfigured.

## Production deployment

```bash
npm run deploy
```
