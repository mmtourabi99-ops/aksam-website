# Design: AKSAM (Alf Kessab Al Maghreb)

## The idea
The site borrows from the AKSAM sacks: white ground, one strong colour per animal, the family name set up the side, heavy rounded lettering. A buyer picks their animal by colour, sees the ration and number of sacks, then asks for a quote.

Everything else stays quiet. If a new element needs attention, it should replace something, not add to it.

## Colour
| Use | Token | Value |
| --- | --- | --- |
| Ground | `--white`, `--weave` | `#fff`, `#edf2ee` |
| Text | `--ink`, `--ink-2` | `#10231a`, `#45564c` |
| AKSAM green, dark and action | `--pine`, `--green` | `#0b3d27`, `#14783f` |
| Main call to action on dark, distributor band | `--maize` | `#f5bc2f` |
| Beef | `--c-bovi` | `#b52b25` |
| Dairy | `--c-dairy` | `#1b5fa6` |
| Sheep and goats | `--c-sheep` | `#b4590c` |
| AKSAMIX minerals | `--c-cmv` | `#14783f` |
| Poultry and grain | `--c-cereals` | `#75591f` |

A species colour only ever means that species. Set `data-cat` (or `data-species`) on the element and use `var(--c)`. Every species colour carries white text at 4.5:1 or better.

## Type
Alexandria for French, Arabic and English, served from `public/fonts` (no request to Google). It is the closest open typeface to the sack lettering that draws Latin and Arabic as one family. The serif belongs to the logo only, as an image.

## Layout
- Products are rows grouped by animal (`.range`), not cards.
- The feeding guide lives inside the calculator. Rations are in `FEEDING` in `public/catalog.js`; the estimate uses the middle of the range shown.
- Sub-pages take the colour of their animal; service pages stay green.
- `site.css` serves the home page and sub-pages, `guide.css` adds the sub-page parts, and `/plaquette` and `/admin` repeat the same values inline.

## Avoid
Small capital labels above headings, 01/02/03 on lists that are not steps, strings joined with middle dots, arrows on buttons, gradients, shadows, scroll-in animations, cream backgrounds and thin serif headlines.

## Photos
- Real AKSAM photographs only: no generated or stock plants, labs or livestock.
- `plant-*.webp` and `og-image.jpg` are crops of the poster `gallery-plant-siam.webp`; the only retouch is plain sky where the logo card was. Replace them when the original plant photo is available. The source is 1024px wide, so do not run it full width.
- Captions and alt text describe what the photo shows. If no real photo exists (Holstein heifers), show none on the home page.

## Always
Logical properties for right-to-left, touch targets of 44px or more, visible focus, `prefers-reduced-motion` respected, and all copy in French, Arabic and English.
