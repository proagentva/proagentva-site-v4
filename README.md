# Pro Agent VA website, version 4

Current: 4.1. Every change is listed in `CHANGELOG.md`.

Dark, scroll-driven homepage. Vite, React, GSAP ScrollTrigger. Pushing to `main` updates https://proagentva-site-v4.vercel.app

- `src/App.jsx`: section order
- `src/sections/`: one file per section, with its own CSS
- `src/content/site.js`: clients, reviews, team, market stats with sources, and `VSL_ID` (put the sales video's YouTube ID here)
- `src/lib/motion.js`: helpers for the scroll scenes. With reduced motion turned on, every scene shows its finished state.

Sample data: Get ARV, CRM Pro, the call recording, text campaign, Meta ads and workflow windows. All are labelled on the page.

Before launch: remove `noindex` in `index.html`, set `VITE_GA4_ID` and `VITE_META_PIXEL_ID`, send one real test through the audit form.
