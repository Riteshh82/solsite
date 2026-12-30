# solsite

Websites with sunshine.

Agency website for solsite (solsite.in / @solsite.in), built with Next.js
(App Router). No external fonts, images or assets — system fonts and inline
SVG only, so pages stay fast even on weak internet connections.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build & static export

```bash
npm run build
```

`next.config.mjs` uses `output: "export"`, so the build produces a fully
static site in `out/` — deploy that folder to GitHub Pages, Vercel, Netlify
or any static host. For GitHub Pages project sites, set `basePath` in
`next.config.mjs` if the site is served from a sub-path.

## Structure

- `app/layout.js` — root layout + metadata
- `app/page.js` — homepage composition
- `app/globals.css` — all styles and animations (transform/opacity only,
  `prefers-reduced-motion` respected)
- `components/` — Header, Hero, Ticker, Services (accessible tabs),
  Work, Trust, Process, Pricing, Faq, Contact, Cta, Footer, Reveal
  (scroll-reveal), SunLogo
- `components/services-data.json` — the six service pages' content

## Notes

Some sections contain clearly labelled placeholders (photo, WhatsApp,
reviews, sample projects, pricing) to be replaced with real details.
No fake clients, reviews or prices are shown.
