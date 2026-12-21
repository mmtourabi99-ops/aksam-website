# Design: AKSAM (Alf Kessab Al Maghreb)

## Scope
- All routes (`/`, `/plaquette`, `/admin`) share one unified **organic agro-industrial** brand system faithful to AKSAM's official style guide.
- Homepage `/` uses `public/site.css`; `/plaquette` and `/admin` carry matching self-contained tokens so each standalone view remains crisp and print-ready.

## Direction: Organic Industrial Prestige
- **Hero**: Copy on deep forest beside the real Bir Jdid plant photo (`plant-bir-jdid.webp`), with a transparent-to-ivory header and an anchored 4-metric rail. The photo source is only 1024px wide, so it is shown near native size, never full-bleed.
- **Tonal gradients from the emblem**: Smooth, restrained transitions between deep forest green (`#0E2C1B` / `#156936`), olive sage (`#5D7430`), and warm chestnut brown (`#855324`) paired with generous crisp off-white negative space (`#FAF9F5`, `#F1EFE8`).
- **Editorial pacing**: Crisp off-white chapters alternate with warm alabaster stone and the deep forest-earth AKSAM Lab canopy chapter. Product families use subtle muted range accents (`3px–4px` top/left bars and small color dots) rather than heavy banners or drop shadows.

## Typography
- **Latin display**: `Cormorant Garamond` (`500–700`, classic flared serif) for headlines, section titles, product names, and large numerical proofs.
- **Latin UI & subheadings**: `Montserrat` (`400–700`) with wide-tracked uppercase `.eyebrow` labels (`0.16em–0.2em`).
- **Arabic RTL**: `Amiri` for prestigious editorial display headings paired with `Cairo` for crisp UI/body readability (zero artificial letter-spacing, taller line-height).

## Rules
- No neon colors, heavy drop shadows, or distressed grunge textures; vector-sharp hairlines and `3px` control radius.
- Real AKSAM photographs only: no generated or stock plants, labs or livestock. `plant-*.webp` and `og-image.jpg` are crops of the AKSAM poster `gallery-plant-siam.webp`; the only retouch is plain sky where the logo card was. Replace them when the original plant photo is available.
- Captions and alt text describe what the photo shows. If no real photo exists (Holstein heifers), show none.
- Logical properties (`inline-start/end`), full trilingual FR/AR/EN support with bidi isolation, `>= 44px` mobile touch targets, and `prefers-reduced-motion` respected.
