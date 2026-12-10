# Design: AKSAM (Alf Kessab Al Maghreb)

## Scope
- All routes (`/`, `/plaquette`, `/admin`) share the unified "sack and tag" design system (`Archivo` + `Noto Kufi Arabic`, cool sack paper `#F2F3EE`, ink `#13241A`, brand green `#157A3C`, and the 5-colour AKSAMIX™ sack stripe).
- Homepage `/` uses `public/site.css`; `/plaquette` and `/admin` carry the same tokens inline so each standalone view remains self-contained and print-ready.

## Idea: sack and analysis tag
The identity comes from the product, not from a template. AKSAMIX sacks carry a colour-coded side stripe per range, and every lot carries an analysis tag. The page borrows both.
- **Sack stripe** (the one signature): five colours in a bar at the top of the header, the top of the hang tag, and the footer; as a vertical bar on the spotlight and network callout; as the left bar of every catalogue row (`data-cat`), species button (`data-species`) and filter swatch (`data-filter`).
- **Hang tag**: the hero facts (`.hero-facts`) are set as the tag on a lot: notched corner, punched hole, dashed rules, stripe on top.
- **Price-list rows** replace the card grid in the catalogue. Scan, compare, order.
- **Growth scale** for the feeding programme: bars lengthen from first to last stage.

## Tokens (see `:root` in `site.css`)
- Paper `#F2F3EE` (cool sack white, not cream), ink `#13241A`, brand green `#157A3C` (logo; actions and emphasis only).
- Range colours, sampled from the real sacks: bovins `#BF3B30`, laitières `#1F6FAE`, ovins `#E0801F`, minéraux = brand green, Aïd `#7A2234`, céréales `#8A7A4E`. Used as bars and swatches, never as text colour.
- Type: Archivo (variable width + weight). Headings at width 118% / weight 800; labels at width 86%. Arabic: Noto Kufi Arabic, letter-spacing and width reset, taller line-height.
- Radius: 2px on controls, none on panels. No shadows. Structure comes from 4px ink top rules and the stripe.

## Rules
- Sentence-case labels. No tracked caps eyebrows, no middle-dot meta strings, no arrows on buttons, no accent word in headlines.
- One CTA wording everywhere: "Demander un devis" (AR/EN equivalents live in `app.js`).
- Only real photos and real data. No decorative gradients or stock imagery.
- Logical properties (`inline-start/end`) so RTL mirrors without extra rules; the hang tag notch is the one explicit RTL override.
- Visible focus (blue ring, white on dark bands), 44px touch targets (32px on fine pointers), `prefers-reduced-motion` respected.
- Breakpoints: 75rem (catalogue rows), 60rem (nav to drawer, single column), 40rem (mobile).
