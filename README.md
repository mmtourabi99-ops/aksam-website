# AKSAM — Alf Kessab Al Maghreb

Official web showcase and B2B digital platform for **AKSAM (Alf Kessab Al Maghreb S.A.R.L.)**, an industrial compound animal feed manufacturer and cereal trading company based in Bir Jdid (Casablanca-Settat, Morocco).

## Highlights

- **Trilingual (FR / AR RTL / EN):** Full French, Arabic (right-to-left with `IBM Plex Sans Arabic`), and English (Export) language switching.
- **Product Lines & Technical Datasheets:** Ruminant (`BOVI` beef fattening, dairy cows, sheep), poultry & equine compound feeds, and wholesale cereal trading, with printable technical specification sheets.
- **Interactive B2B Ration & Tonnage Estimator:** Helps livestock breeders and regional resellers estimate monthly feed tonnage and 50 kg sack requirements and request a quote in one click.
- **Export & Institutional Desk:** Dedicated logistics and partnership showcase highlighting dual-port access (Casablanca & Jorf Lasfar) and West/Sub-Saharan Africa supply capability.
- **Cloudflare Workers Backend (`/api/inquiry`, `/api/health`):** Validates B2B quote inquiries, logs structured telemetry with Workers Logs & Traces enabled, and generates a pre-filled WhatsApp B2B handoff.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Workers

```bash
npm run deploy
```

Connect this GitHub repository in the Cloudflare Dashboard under **Workers & Pages → Workers Builds** to enable automatic deployments on every push to `main`.
