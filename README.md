# Pro Agent VA — version 4

Dark, scroll-driven homepage. In progress: only the own-apps section (Get ARV and CRM Pro) is built. The full brief is in the Project as `claude/website-v4-brief.md`.

```bash
npm install
npm run dev
npm run build
```

- `src/sections/OwnApps.jsx` — the scene and its timeline. Positions on the timeline run from 0 to about 14.8.
- `src/sections/GetArv.jsx`, `CrmPro.jsx` — the two windows. All sizes are in em, so a window scales as one piece. All data is sample data.
- `src/lib/motion.js` — GSAP setup, counting numbers, typed text

Every push to `main` updates https://proagentva-site-v4.vercel.app. It carries `noindex`.
