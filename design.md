# Design: AKSAM (Alf Kessab Al Maghreb)

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Catalogue (draw c89867) · routes: `/` (page), `/plaquette` (page), `/admin` (app screen)
- Theme: brand (organic Moroccan agribusiness editorial: forest green, warm chestnut, olive sage, crisp off-white paper)
- Axes: light/high-contrast-serif/chromatic-green · posture: Restrained

## Tokens
`public/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97.8% 0.006 91); --color-paper-2: oklch(95.2% 0.009 89); --color-paper-3: oklch(91.8% 0.013 91);
  --color-ink: oklch(22.5% 0.025 155); --color-ink-2: oklch(35.8% 0.032 155); --color-muted: oklch(48.2% 0.028 155); --color-rule: oklch(83.5% 0.014 140);
  --color-accent: oklch(51.0% 0.130 151); --color-accent-ink: oklch(97.8% 0.006 91); --color-focus: oklch(48.0% 0.180 151);
  --color-earth: oklch(42.3% 0.081 59); --color-sage: oklch(55.2% 0.107 126); --color-canopy: oklch(20.5% 0.034 154);
  --font-display: "Cormorant Garamond", Georgia, serif; --font-body: "Montserrat", system-ui, -apple-system, sans-serif; --font-outlier: "IBM Plex Sans Arabic", system-ui, sans-serif;
  --radius-card: 4px; --radius-input: 4px; --radius-pill: 999px; --rule-hair: 1px; --shadow-card: none;
}
```
The spacing scale (4px steps), the fluid editorial type scale, the easings, and the durations are the scaffold’s and live in `public/tokens.css`.

## Controls
- Primary: `--color-accent` fill with `--color-accent-ink` · `4px` radius · `48px` height (`40px` height with `44px` hit target on `/admin`) · sentence case, untracked
- Secondary: transparent with `1px solid var(--color-rule)` or hairline link · same radius and height

## Motion
- Character: calm; `transform` and `opacity` only; no hover image zoom, no animated counters, no JS-gated invisible sections; under `prefers-reduced-motion: reduce` every transition completes immediately.

## Variants
- `/plaquette`: A4 print layout (`@page`, two sheets) reusing `tokens.css` and `base.css`, responsive table stacking below `48rem`.
- `/admin`: App screen (`--scope app`), fixed compact type scale (1.15 ratio), single-bar shell, loading/empty/error/full lead states.

## Exports
`public/tokens.css` and `public/base.css` in this project.
