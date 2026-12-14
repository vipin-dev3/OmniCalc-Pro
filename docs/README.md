# Documentation Assets

Screenshots in `docs/screenshots/` are generated automatically from the live production build using Playwright—never hand-edited.

## Regenerating Screenshots

```bash
npm run build
npx playwright install chromium   # one-time browser setup if not already cached
npm run docs:screenshots
```

This runs [`capture-screenshots.mjs`](./capture-screenshots.mjs) against `vite preview` and regenerates:

- `docs/screenshots/scientific-obsidian.png`
- `docs/screenshots/programmer-braun.png`
- `docs/screenshots/converter-fx.png`
- `docs/screenshots/financial-emi.png`
- `docs/screenshots/graphing-plotter.png`
