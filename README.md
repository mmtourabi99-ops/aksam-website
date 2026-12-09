# AKSAM — Alf Kessab Al Maghreb

Official web showcase, B2B lead capture backend (Cloudflare D1 + Google Sheets sync), and `/admin` leads dashboard for **AKSAM (Alf Kessab Al Maghreb S.A.R.L.)**, an industrial compound animal feed manufacturer and cereal trading company in Bir Jdid, Morocco.

## Features

- **Trilingual (`FR` / `عربي` RTL / `EN`):** Organic brand identity (**Cormorant Garamond** + **Montserrat** + **Amiri / IBM Plex Sans Arabic**) with official AKSAM logo & favicons.
- **Product Lines & Technical Datasheets:** `BOVI`, `VLC GHANI`, `V+Intaj`, `Agneau Aïd`, `AKSAMIX™ CMV`, poultry/equine, and bulk grain trading, with printable PDF datasheets.
- **Interactive Photo Gallery & Lightbox:** Filterable 8-photo showcase of the Bir Jdid plant, `AKSAM Lab`, and SIAM Meknès.
- **B2B Ration & Tonnage Estimator:** Estimates monthly/seasonal tonnage and 50 kg sacks and pre-fills the quote form.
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

## Local Development & Deployment

```bash
npm install
npx wrangler d1 migrations apply aksam-inquiries --local
npm run dev
```

Deploy to production:

```bash
npm run deploy
```
