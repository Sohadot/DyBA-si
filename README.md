# Dyba.si

Conceptual reference page and strategic domain asset for **Dynamic Business Architecture × Superintelligence**, owned and developed by Sohadot.

Static site served by GitHub Pages at https://dyba.si/ (see `CNAME`).

## Files

- `index.html` — the whole page: thesis, six-layer reference architecture, deterministic workbench, ownership possibilities, vocabulary, acquisition. No build step, no external scripts or fonts.
- `assets/social-card.svg` / `.png` — 1200×630 social preview (PNG is rendered from the SVG by `.github/workflows/render-social-card.yml` on `feat/**` branches).
- `assets/favicon.svg` — site icon.
- `robots.txt`, `sitemap.xml`, `llms.txt` — discovery files.
- `tests/check.mjs` — static checks (IDs, anchors, metadata, JSON-LD, workbench determinism). Run `node tests/check.mjs`.
