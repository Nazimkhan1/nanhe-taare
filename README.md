# Nanhe Taare (नन्हे तारे · ছোট্ট তারা) — kids learning PWA by NextGrade

**Live:** https://nanhe-taare.nextgrade.in — GitHub Pages (main, /), Cloudflare CNAME `nanhe-taare → nazimkhan1.github.io` (DNS only).
**Plan:** my-plans `kids-app/KIDS-APP-PLAN.md`. PWA first, TWA / Play Store last (P7).
**Release rule:** push to `main` = live. Build each feature on a branch and merge only when the user says "live karo".
Still `noindex` + robots.txt `Disallow` — remove at P7 together with the landing page.

## What is in it (29 Nov 2026)
- Welcome (first open): language (हिंदी / English / Hinglish / বাংলা), child's name + buddy, age band. Stored only on the phone.
- App shell like desi-games: sticky header (Taara + name, today's ⭐, sound, language menu), bottom bar (Ghar · Seekho · Taara = today's pick · Rang · Inaam), short footer line.
- **Seekho:** 15 flashcard sets, 285 cards, recorded voice from nextgrade.in (`data/seekho.json`).
- **Rang Bharo:** 18 own line pictures (`rang.js`), 12 speaking colours, undo / clear / save PNG / next, colours remembered per picture.
- Inaam (today / total stars, streak), Mummy-Papa behind a sum lock (language, profile, sound, install, privacy, reset, parents' text + FAQ).
- Khelo, Likho, Gaao, Kahani: placeholder cards (🌱) for later phases.

## Files
- `index.html` — one page, hash routes (`#ghar`, `#seekho/<set>`, `#rang/<picture>`, …)
- `app.js` — all screens + 4-language text · `app.css` — styles · `rang.js` — pictures + colours
- `data/seekho.json` — made by `node scripts/gen-seekho.mjs ../nextgrade-site` from nextgrade-site's kids sets (re-run after those change)
- `sw.js` (scope `/`, bump `VER` on each release) · `manifest.json` · `icons/` (own Taara star) · `CNAME` · `.nojekyll` · `robots.txt`
- Fonts and kids audio load from nextgrade.in (self-hosted fonts, CORS ok).
