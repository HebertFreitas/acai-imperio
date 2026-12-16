# Tooling, skills and verification

## Project scoped skills

| Skill | Source | Installed for this project | Version / source revision | Result |
|---|---|---|---|---|
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Antigravity: `.agent/skills/impeccable/SKILL.md`; Codex: `.agents/skills/impeccable/SKILL.md` | Skill metadata 4.13.16; upstream revision `637e3ad` | Loaded and read in this Codex run; the `.agent/skills` copy is in Antigravity's workspace skill location for its review run. `impeccable shot` captured desktop and mobile first views in `.impeccable/review/`. The bundled `detect --json` ran once after UI edits. |
| Playwright Interactive | [openai/skills: playwright-interactive](https://github.com/openai/skills/tree/main/skills/.curated/playwright-interactive) | `.agents/skills/playwright-interactive/SKILL.md` | Upstream revision `49f948f`; local Playwright package 1.66.0 | Loaded and read in this Codex run. Used a persistent Node REPL with Chromium, plus viewport emulation and screenshots in `docs/qa/`. |

Both skills are project scoped; neither was installed globally. Vite vanilla remains the stack, so the React Best Practices and GSAP ScrollTrigger skills are not applicable.

## Playwright setup evidence

The skill's ESM bootstrap first returned `SyntaxError: The requested module './index.js' does not provide an export named 'default'`. Loading the workspace package with Node `createRequire` succeeded from `node_modules/playwright/index.js`. The first browser launch reported `browserType.launch: Executable doesn't exist at /Users/hebert.freitas/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell`; installing the matching browser with `npx playwright install chromium` resolved it. Chromium then launched and the browser checks completed.

## QA evidence

- `npm run build` passed with Vite 6.4.6; generated page CSS is 19.76 kB (5.35 kB gzip) and JavaScript is 4.92 kB (1.97 kB gzip). The production assets include the 600×600, 14 kB WebP label logo; the supplied PNG remains intact for sharing and reference.
- Playwright checked native wheel reversal, the six scroll phases, anchors, order status, skip-link keyboard focus, mobile dimensions, reduced-motion layouts, and no-JavaScript content. See [`inventory.md`](inventory.md) and its screenshots.
- Lighthouse 13.8.0 ran against the built production preview at `http://127.0.0.1:4173/`, in simulated mobile mode at 390×844 (`--throttling-method=simulate`). Result: performance 100, FCP 0.8 s, LCP 0.8 s, TBT 10 ms and CLS 0. This is a lab run, not field data or a Core Web Vitals claim.
- With `VITE_SITE_URL` blank, the built page has `noindex,nofollow`, no canonical and no sitemap file. The local `robots.txt` disallows crawling and the preview endpoint `/sitemap.xml` returns 404 instead of falling through to the app shell.

## Open publication inputs

The confirmed facts are limited to the brand being an açaí brand and the home page leading toward delivery orders. The audience, official order URL, public domain, service area, contact details, hours and prices are still open. Origin/Pará, pure pulp, ice or syrup, texture, creaminess, density and fulfillment language is pending validation. Before publication, supply approved product claims and `VITE_ORDER_URL`; set `VITE_SITE_URL` to the public HTTPS origin; set and verify preview/production `noindex` behavior; validate final canonical, robots and sitemap; then complete authorized HTTPS, Search Console verification and sitemap submission. No production or Search Console access was used.
