# Home QA inventory

QA ran against the local Vite production build and the local development preview. The prototype marker and copy validation notice remain visible; product copy is not signed off as factual.

| Requirement / control | Functional check | State / viewport | Evidence / result |
|---|---|---|---|
| Start state, one H1, provided copy, logo, provisional badge | Loaded p=0; verified title, heading count, label logo and visible delivery channel status | Desktop 1440×900; mobile 390×844 and 320×640 | Pass: `01-desktop-start.png`, `07-mobile-start.png`, `11-mobile-320.png` |
| Label rotation and reversal | Used native wheel forward/back at the same progress; compared product transforms; visited back-label and returned front | Desktop; normalized p≈0.25 and p≈0.46 | Pass: same transform at repeated p=0.23; `03-desktop-label-back.png`, `02-desktop-lid-open.png` |
| Lid opening, copy exit and quality chips | Checked the labels at p≈0.41; they fade out by p=0.45 before the lid's pop starts at p=0.48; p≈0.50 confirms the separate lid in flight | Desktop and mobile; copy/lid spacing checked on 390×844 | Pass: `15-desktop-texture.png`, `16-desktop-lid-pop.png`, `17-mobile-texture.png`, `02-desktop-lid-open.png` |
| Tilt, pour, bowl, copy and order action | Scrolled to p≈0.83; inspected product, stream, bowl, body copy and CTA | Desktop and mobile | Pass: `04-desktop-pour.png`, `09-mobile-pour.png` |
| Curtain and “Nossa Essência” transition | Visited p≈0.96 then p=1 and confirmed cream section, title, intro and validation note | Desktop and mobile | Pass: `05-desktop-reveal.png`, `06-desktop-essencia.png`, `10-mobile-essencia.png` |
| Mobile layout and overflow | Checked normal and compact widths; document width equals viewport; actions stay clear of the pot | 390×844 and 320×640 | Pass: CTA bottom 307 px and pot starts 329 px at 320×640; no horizontal overflow; `07-mobile-start.png`, `11-mobile-320.png` |
| Reduced motion | Emulated `prefers-reduced-motion: reduce`; verified non-sticky static content and all story panels available | Desktop and mobile | Pass: desktop story 1632 px, mobile story 1468 px; `12-desktop-reduced-motion.png`, `13-mobile-reduced-motion.png` |
| Keyboard and skip link | Tab focused skip link; Enter moved focus to `main`; verified visible focus path | Desktop | Pass |
| Anchors and ordering CTA | Clicked “Conhecer a textura” and wordmark; verified `#essencia` and `#inicio`; clicked header delivery CTA | Desktop | Pass; CTA announces that official order channel still needs configuration |
| No-JavaScript fallback | Disabled JavaScript; confirmed stylesheet, hero copy, all four content panels, and in-page targets remain | Desktop | Pass: `14-no-js-static.png` |
| Indexing and public metadata | Built with blank `VITE_SITE_URL`; checked `noindex,nofollow`, no canonical, robots disallow, and absent sitemap | Production build / preview | Pass: `dist/robots.txt` disallows crawling; `/sitemap.xml` returns 404; no JSON-LD |
| Mobile lab performance | Lighthouse 13.8.0 against production preview with simulated mobile throttling at 390×844 | Local production preview `127.0.0.1:4173` | Score 100; FCP 0.8 s, LCP 0.8 s, TBT 10 ms, CLS 0; `lighthouse-mobile.json` |
| Exploratory: hidden tab and out-of-viewport rendering | Source review confirms IntersectionObserver and `visibilitychange` pause scheduled scroll rendering; scroll state resumes from current position | Desktop code path | Pass by source review; not an OS-tab timing benchmark |
| Exploratory: 320 px viewport and reverse phase input | Checked the smallest supported width, safe-area padding, button targets, and reverse wheel input across a phase | 320×640; desktop wheel input | Pass |

## Signoff boundaries

- Desktop scrub length is 580svh and mobile is 460svh; native wheel reversal reproduces the same transformed state at the same normalized progress.
- The açaí pot and lid are original provisional SVG/CSS artwork; there is no physical packaging model, so the shape and rotation are illustrative.
- Açaí Império as an açaí brand and the goal of leading to delivery orders are the only confirmed product facts. Amazonian/Pará origin, purity, ice/syrup, texture, creaminess, density, and fulfillment claims remain pending validation and are flagged in the interface and README.
- The delivery URL and target audience are not configured. Buttons show an accessible notice until `VITE_ORDER_URL` is supplied.
- Lighthouse is a simulated lab result for this local production preview. It does not represent field Core Web Vitals.
- No domain, production deployment, HTTPS verification, Search Console access, or production indexing check was available. `VITE_SITE_URL`, production robots/noindex policy, canonical/sitemap validation, GSC verification and sitemap submission remain dependent on an approved domain and access.

## Revalidação Antigravity — 2026-12-16

A revisão corretiva foi rodada com Playwright no preview ativo `http://127.0.0.1:5173/` (Chromium headless; emulação mobile com touch e DPR 2).

| Fluxo / controle | Verificação | Viewport / estado | Evidência |
|---|---|---|---|
| Início, wordmark, logotipo e selo | Wordmark espaçado; largura do documento igual à viewport | 1440×900, 390×844, 320×844 | `antigravity-fix/desktop-p00.png`, `mobile-p00.png`, `mobile320-p00.png` |
| Giro e scroll reversível | Estado p=.75 repetido após voltar por p=.25 produz as mesmas variáveis | Desktop e mobile | `desktop-p25.png`, `desktop-p75.png`, `desktop-reverse-p00.png`; equivalência confirmada |
| Abertura/pop da tampa | Inspecionados p=.41 e p=.54; tampa acompanha o pote | Desktop e mobile | `desktop-p41.png`, `desktop-p54.png`, `mobile-p41.png`, `mobile-p54.png` |
| Derramamento e tigela | Fluxo SVG direcionado à tigela em p=.75 | Desktop e mobile | `desktop-p75.png`, `mobile-p75.png` |
| Cortina e próxima seção | Passagem por p=.88/.96/p=1 sem borda horizontal reta | Desktop e mobile | `desktop-p88.png`, `desktop-p96.png`, `desktop-p100.png` e equivalentes `mobile-*` |
| Link “Conhecer a textura” | Abre `#textura` e leva à etapa de textura | Desktop e mobile | `desktop-texture-link.png`, `mobile-texture-link.png` |
| CTA/toast | Aviso aparece; Escape e botão “Fechar” dispensam | Desktop e mobile | `desktop-focus.png`, `mobile-focus.png`; estados confirmados |
| Foco e skip-link | Tab foca skip-link; Enter chega ao `main-content` | Desktop | `desktop-focus-skip.png` |
| Reduced motion | Layout sequencial com produto completo e sem cortina sobre texto | Desktop e mobile | `desktop-reduced.png`, `mobile-reduced.png` |
| Exploratório: largura compacta | Sem overflow; selo sob o cabeçalho | 320×844 | `mobile320-p00.png`, `mobile320-p75.png` |

Resultado: sem erros JavaScript; sem overflow horizontal nas três larguras; controles, foco e reversibilidade passaram. Preview permaneceu ativo e `npm run build` passou.

## Revalidação do produto 3D — 2026-12-16

O mockup 2.5D foi substituído por cena Three.js/WebGL em `src/product-3d.js`: corpo cônico, interior e superfície do açaí, rótulo curvo com logo oficial texturizado, tampa separada que se solta/gira, tigela e jato 3D contínuo. A animação usa scroll progress nativo; os keyframes, câmera, pivô e timing de giro, pop e derramamento agora usam os valores e interpolador cúbico monótono do source original. O enquadramento responsive usa as mesmas curvas mobile/retrato da referência; o selo provisório segue visível.

| Controle | Viewports/estados | Resultado/evidência |
|---|---|---|
| Início, giro/tampa, jato e cortina | 1440×900, 390×844 | WebGL carregado e estados visuais conferidos; `3d-reference-pass/3d-desktop-{start,spin-lid,pour,curtain-transition}.png`, `3d-mobile-{start,pour,curtain-transition}.png` |
| Scroll reversível | Desktop e mobile, retorno de p=.82 a p=0 | Hash visual de início igual após retorno; sem erro JS |
| Reduced motion | 1440×900 e 390×844 | Produto completo estático, sem scroll animado/cortina móvel; `3d-reference-pass/3d-desktop-reduced.png` |
| Largura compacta | 320×844 | WebGL iniciou; `documentElement.scrollWidth` = 320 |
| Build e preview | Vite | `npm run build` passou; `127.0.0.1:5173` respondeu HTTP 200 |

Limites: Chromium headless/emulado, sem aparelho físico; sem arquivo CAD do produto real. Three.js pesa 137.49 kB gzip em chunk assíncrono.

## Reprodução da página original — 2026-12-16

O usuário pediu a página `tropical-superfoods-nicolasdev.vercel.app` como base e troca de Tropical para Açaí Império. O preview agora executa `css/estilo.css`, `js/site.js` e `js/pote.js` da própria referência, com GSAP/ScrollTrigger/Lenis e modelo Three.js originais; a textura frontal do pote usa o logo oficial Império. Skill GSAP oficial instalada em `.agents/skills/gsap-scrolltrigger/SKILL.md` e aplicada à integração original.

Validação essencial única: screenshot comparativo do frame p=.50 em 1440×900 confirmou mesma estrutura/stage e WebGL em original e local; navegação local também percorreu p=.55. `npm run build` passou e `127.0.0.1:5173` respondeu 200.

Limite: algumas fotos rasterizadas de produto nas seções inferiores ainda incluem a marca Tropical gravada nos pixels; o HTML, wordmark e textura do hero usam Açaí Império. Fonte de imagem externa, GSAP, ScrollTrigger, Lenis e Google Fonts dependem de rede para reproduzir fielmente.
