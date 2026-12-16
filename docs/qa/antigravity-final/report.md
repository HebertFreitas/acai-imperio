⚠️ DEGRADED: single-context (delegated read-only run)

# Revisão Final Antigravity após Correções F1–F10 — Açaí Império

- **Alvo avaliado:** `http://127.0.0.1:5173/` (`index.html`, `src/style.css`, `src/main.js`)
- **Relatório anterior comparado:** `docs/qa/antigravity-review/report.md` (achados `F1–F10`)
- **Viewports e modos testados:** Desktop `1440×900` (`dpr=1`) e Mobile `390×844` (`dpr=2`, `hasTouch: true`, `isMobile: true`), ambos em scroll real nos dois sentidos (`p=0.00` até o fim de `#essencia` e retorno completo para `p=0.75`, `p=0.48`, `p=0.25`, `p=0.00`), interações de CTA/toast/foco/skip-link/`#textura`, e `prefers-reduced-motion: reduce` (além de checagem de overflow horizontal em `320×844`).
- **Skill utilizada:** `.agent/skills/impeccable/SKILL.md` — **versão `4.13.16`** (`pbakaus/impeccable`).
- **Fluxo da skill executado:**
  1. `SKILL.md` → **Setup**: execução única de `.agent/skills/impeccable/scripts/impeccable context` na raiz do projeto (carregando `PRODUCT.md`, `DESIGN.md` e `.impeccable/surfaces/home.md`).
  2. `reference/critique.md` → **Assessment Orchestration: Read-only or delegated run** + `reference/critique-rubric.md`:
     - **Assessment A** concluído integralmente antes do detector, com inspeção visual direta das 52 capturas reais em Chromium headless (Playwright) e avaliação de Design Specificity, Cognitive Load, Emotional Journey, 10 Heurísticas de Nielsen e Personas (`Jordan`, `Riley`, `Casey`, `Sam`).
     - **Assessment B** executado em seguida via `.agent/skills/impeccable/scripts/impeccable detect --json` em source (`index.html`, `src/main.js`) e na URL `http://127.0.0.1:5173/` em `--viewport 1440x900` e `--viewport 390x844` (sem `live-server`/overlay e sem escrita em `.impeccable/critique/` para manter o repositório intacto).
  3. `reference/audit.md` → **Diagnostic Scan** nas 5 dimensões técnicas (Accessibility, Performance, Theming, Responsive Design, Implementation Integrity).
- **Evidências salvas:** `docs/qa/antigravity-final/` (**52 capturas PNG + este relatório `docs/qa/antigravity-final/report.md`**). Nenhum arquivo de código, conteúdo, estilo ou configuração do app foi modificado.

---

## Veredito Executivo: Há Bloqueio Visual Restante?

**SIM — há 3 bloqueios visuais impeditivos para aprovação final (`F7 · P0`, `F4 · P1` e `F3 · P1`).**

As correções do Codex resolveram muito bem **6 de 10 achados** (`F1`, `F2`, `F5`, `F6`, `F8` e `F9`), zeraram todos os alertas reais do detector determinístico (`impeccable detect --json`) e mantiveram zero erros de console/JS, zero overflow horizontal (`1440px`, `390px`, `320px`) e reversibilidade perfeita do scroll (`varsMatch=true`, `panelsMatch=true`).

Contudo, **três defeitos visuais graves permanecem ou regrediram**:
1. **[F7 · P0 — Regressão Bloqueante] `.scene-curtain` com `overflow: visible` vaza barras roxas retas permanentes no topo e na base de quase toda a página:** entre `p=0.00` e `p=0.84`, `.scene-curtain::before` (`top: -10%`, `z-index: 10`, borda superior totalmente reta) invade **90px** (desktop) / **84px** (mobile) na base da viewport, **enterrando completamente `"Role para descobrir"` (`.scroll-cue`), `"Alegações em validação"` (`.scene-caption`) e ~80% da tigela no mobile**; em `p=0.88–0.96`, os pseudoelementos com `border-radius` invertido continuam cortando pote e título em linha horizontal reta (criando entalhes creme laterais em `p=0.96`); e em `p=1.00` / fim da página (`#essencia`), `.scene-curtain::after` (`bottom: -13%`) permanece pendurado **117px** (desktop) / **110px** (mobile) no topo, **cobrindo quase todos (desktop) ou 100% (mobile) dos pingos `.essence-drips`**.
2. **[F4 · P1 — Aberto / Bloqueante] Derramamento continua visualmente quebrado no desktop E no mobile (NÃO é limitação aceitável de 2.5D):** no **desktop** (`p=0.72–0.82`), uma ponta quadrada roxa aparece acima da borda traseira da boca do pote e o jato sai **por baixo do fundo do copo**, parecendo um espeto atravessando o pote verticalmente; no **mobile** (`p=0.72–0.82`), o traço SVG é **cortado em linha vertical reta à direita** pela caixa `clip-path`, contorna **pela frente do copo** (`z-index: 4`) e termina suspenso sobre a parede inferior esquerda sem entrar na tigela, enquanto a base do pote toca a borda da tigela (que está 80% oculta atrás da faixa de `F7`). **Julgamento explícito:** isso **não** é uma limitação aceitável de mockup 2.5D para a primeira versão — é um defeito visual impeditivo nos dois viewports.
3. **[F3 · P1 — Parcialmente corrigido / Regressão Bloqueante] Sobreposição ilegível de textos entre os painéis `02` e `03` em `p=0.52–0.56`:** embora a zona morta `p=0.45–0.56`, o corte superior da tampa no desktop e a colisão da tampa com o CTA no mobile tenham sido corrigidos, a sobreposição das janelas de opacidade (`texture` sai em `0.51–0.56` enquanto `pour` entra em `0.52–0.58`) renderiza `"Abra. Sinta o brilho."` + chips **em cima** de `"03 · DO POTE À TIGELA / Cremosidade que escorre devagar."` em `p=0.54` (desktop e mobile).

---

## Design Health Score (`critique.md`)

| # | Heuristic | Score | Anterior | Key Issue |
|---|---|---|---|---|
| 1 | Visibility of System Status | **2** | 2 | Toast com fechar/`Esc` e fim da zona morta melhoraram, mas faixa fixa da cortina (`F7`) oculta `.scroll-cue` e `.scene-caption` de `p=0` a `p=0.84` e painéis `02`/`03` colidem em `p=0.54` (`F7, F3 -> 3`) |
| 2 | Match System / Real World | **2** | 1 | Tampa agora acompanha o pote e respeita proporção (`F2` corrigido), porém derramamento atravessa o fundo do pote no desktop e fica cortado/flutuando na frente do copo no mobile (`F4 -> 3`) |
| 3 | User Control and Freedom | **4** | 2 | Toast dispensa via botão e `Esc`, `"Conhecer a textura ↓"` leva exatamente ao painel `#textura` (`p=0.405`), scroll nativo determinístico nos dois sentidos e skip-link funcional |
| 4 | Consistency and Standards | **3** | 2 | `prefers-reduced-motion` (`F1`), hierarquia de Nossa Essência (`F5`) e espaçamento do wordmark (`F6`) corrigidos; apenas as barras vazadas da cortina (`F7`) quebram a consistência das bordas (`F7 -> 4`) |
| 5 | Error Prevention | **4** | 3 | Canal de pedidos não configurado informa com clareza sem quebrar navegação, permite fechamento imediato e link secundário cumpre exatamente o destino anunciado |
| 6 | Recognition Rather Than Recall | **3** | 3 | Legibilidade mobile corrigida (`>=11px`, `F8`), mas o indicador `"Role para descobrir"` está escondido sob a barra de `F7` no carregamento inicial (`F7 -> 4`) |
| 7 | Flexibility and Efficiency | `n/a` | `n/a` | Superfície única editorial/conversão (`Persuade`/`Experience`), sem fluxos repetitivos de usuário avançado |
| 8 | Aesthetic and Minimalist Design | **2** | 2 | Excelente ganho em `reduced-motion`, cabeçalho mobile, wordmark, tampa e Nossa Essência, mas barras retas da cortina (`F7`), jato quebrado (`F4`) e colisão de texto em `p=0.54` (`F3`) comprometem o acabamento (`F7, F4, F3 -> 3`) |
| 9 | Error Recovery | `n/a` | `n/a` | Sem formulários ou fluxos destrutivos além do aviso informativo de canal pendente |
| 10 | Help and Documentation | `n/a` | `n/a` | Landing editorial de superfície única sem necessidade de central de ajuda |
| **Total** | | **20/28 (71%)** | 15/28 (54%) | **Good na base, mas BLOQUEADO para liberação pelos achados P0/P1 (`F7`, `F4`, `F3`)** |

## Audit Health Score (`audit.md`)

| # | Dimension | Score | Anterior | Key Finding |
|---|---|---|---|---|
| 1 | Accessibility | **3** | 2 | `prefers-reduced-motion` corrigido em desktop/mobile (`F1`), kill global `0.01ms` removido (`F9`), foco/skip-link/teclado/`Esc` aprovados e contraste AAA; restam `.order-feedback-close` com `36px` de altura (passa WCAG 2.5.8 24px, abaixo do ideal de 44px) e oclusão visual de `.scroll-cue`/`.scene-caption` por `F7` |
| 2 | Performance | **3** | 3 | Zero erros JS/rede, fontes WOFF2 auto-hospedadas, `will-change` reduzido de 5 para 3 camadas, mas ainda ativo em repouso em `.cup-shell`, `.pour-stream` e `.scene-curtain` (`F10`) |
| 3 | Theming | **4** | 3 | `:root { color-scheme: dark }`, remoção de `#4c3b4d` fora da paleta e uso consistente de todos os tokens de `DESIGN.md` |
| 4 | Responsive Design | **2** | 1 | Zero overflow em `1440px`, `390px` e `320px`; cabeçalho mobile (`F8`) e tampa (`F2`) bem resolvidos; penalizado pelo derramamento/tigela quebrados no mobile (`F4`), barra inferior cobrindo a tigela (`F7`) e sobreposição de texto em `p=0.54` (`F3`) |
| 5 | Implementation Integrity | **2** | 2 | Zero alertas reais restantes no `impeccable detect --json`; porém regressão da cortina (`F7`), geometria/recorte do jato (`F4`) e faixas sobrepostas de opacidade (`F3`) são defeitos objetivos de implementação |
| **Total** | | **14/20** | 11/20 | **Good (com 3 bloqueios visuais impeditivos antes de aprovar)** |

---

## Design Specificity Verdict

- **Avaliação de Direção (Assessment A — antes do detector):** **Direção visual autoral confirmada; execução melhorou bastante em tipografia, acessibilidade e encaixe inicial, mas ainda reprovada na coreografia de transição (`F3`, `F4`, `F7`).** O universo botânico/amazônico editorial (vinho `#140617`, polpa `#340C38`, ouro `#F2C94C`, lima `#B8D935`, creme `#F4EFE6`, `Fraunces` + `Plus Jakarta Sans`, escudo oficial nítido no rótulo) é coerente e específico da marca Açaí Império. Em `prefers-reduced-motion: reduce`, a página já entrega uma experiência editorial limpa, estável e pronta. No modo interativo padrão com scroll, porém, a faixa roxa permanente na base/topo (`F7`), a colisão de copy em `p=0.54` (`F3`) e o derramamento irreal (`F4`) quebram imediatamente a ilusão de acabamento.
- **Scan Determinístico (Assessment B — `impeccable detect --json`):**
  - **Escaneado:** `index.html`, `src/main.js` (**10 alertas**, antes 17); `http://127.0.0.1:5173/` em `1440×900` (**11 alertas**, antes 16) e `390×844` (**5 alertas**, antes 11).
  - **Alertas reais confirmados:** **0**. Todos os problemas determinísticos da rodada anterior (`undersized-ui-text`, `design-system-color` `#4c3b4d` e `straggler` em Nossa Essência) foram completamente eliminados.
  - **Falsos positivos / sobrescritos pelo briefing ("The brief wins"):**
    - `ai-color-palette` (gradientes roxos em `.curtain`, `.glow`, `.scene-curtain`, `.essence-drops i`): identidade central de polpa de açaí fixada pelo briefing.
    - `overused-font` (`Plus Jakarta Sans` e `Fraunces`): fontes aprovadas e auto-hospedadas conforme `DESIGN.md`.
    - `hero-eyebrow-chip` e `kicker-above-heading`: kickers editoriais fazem parte do copy aprovado (e agora respeitam `11px`).
    - `cramped-padding` em `<section class="essence">`: falso positivo estrutural porque o container externo abriga `.essence-drips` full-bleed enquanto `.essence-content` tem margens generosas.
    - `dark-glow` em `.button-gold`: sombra explicitamente documentada em `DESIGN.md`.
- **Overlays visuais:** Não injetados (`live-server` omitido conforme protocolo `Read-only or delegated run` de `critique.md`); evidências geradas via Chromium headless (Playwright) em 52 capturas.

---

## Overall Impression

O salto de qualidade em `F1`, `F2`, `F5`, `F6`, `F8` e `F9` é nítido: o modo `prefers-reduced-motion` foi de bloqueador P0 para um dos pontos mais bonitos do projeto; o cabeçalho mobile ficou equilibrado e legível; o wordmark exibe `"Açaí Império"` com respiro exato; a tampa agora nasce ajustada ao pote e gira presa a ele sem voar para fora da tela; `"Nossa Essência"` recuperou hierarquia editorial digna de marca; e o toast com `"Fechar"` + `Esc` e o link `#textura` funcionam com precisão. No entanto, **o conserto da cortina (`F7`) introduziu uma regressão P0 visível já no primeiro segundo do carregamento** (faixa roxa reta de 90px/84px escondendo `.scroll-cue`, `.scene-caption`, a tigela mobile e, ao final, os próprios `.essence-drips`), **o derramamento (`F4`) continua quebrado nos dois viewports**, e **os painéis `02` e `03` se sobrepõem de forma ilegível em `p=0.54` (`F3`)**. Corrigir esses 3 pontos pontuais destrava a aprovação completa da versão.

---

## Itens Aprovados (What's Working)

1. **`prefers-reduced-motion: reduce` exemplar (Desktop e Mobile):** Composição estática clara, sem cortes do pote (`potClippedRight: false`, `potClippedLeft: false`), tampa proporcionalmente acoplada, fundo cobrindo todo o conteúdo e transição limpa para "Nossa Essência" com `.essence-drips` totalmente visíveis (`desktop-1440x900-reduced-motion-full.png`, `mobile-390x844-reduced-motion-full.png`).
2. **Acoplamento da tampa, cabeçalho mobile, wordmark e hierarquia de "Nossa Essência":** Wordmark com espaço real (`5.3px` desktop / `3.8px` mobile), badge provisório deslocado para linha própria em `≤390px`, todos os textos funcionais em `≥11px`, tampa proporcional e estável de `p=0` a `p=0.48`, e `.essence-lead` (`19.44px` / `16px`, `text-wrap: pretty`, sem órfãs) claramente hierarquizada sobre `.validation-note` (`12px`, `#4a1a7e`).
3. **Interações, acessibilidade de teclado e scroll determinístico:** Zero erros JS/console/rede; zero overflow horizontal em `1440px`, `390px` e `320px`; scroll reverso 100% determinístico (`varsMatch: true`, `panelsMatch: true` em `p=0.75`, `0.48`, `0.25`, `0.00`); primeiro `Tab` foca `.skip-link` e `Enter` leva a `#main-content`; anéis de foco `#f2c94c` bem visíveis; toast abre nos 3 CTAs e fecha via botão `"Fechar"` e tecla `Escape`; `"Conhecer a textura ↓"` navega para `#textura` (`p=0.405`, painel `02` visível).

---

## Comparativo Completo F1–F10 (Anterior vs. Estado Corrigido)

| ID | Status | Severidade Atual | Verificação no Estado Atual | Evidências (`docs/qa/antigravity-final/`) |
|---|---|---|---|---|
| **F1** | **Corrigido** | Resolvido (era P0) | Desktop e mobile em `prefers-reduced-motion: reduce` exibem pote + tampa completos dentro do quadro (`potClippedRight: false`, `overflowX: false`), backdrop acompanha toda a altura da seção e não há cortina cortando o texto. | `desktop-1440x900-reduced-motion-top.png`, `desktop-1440x900-reduced-motion-full.png`, `mobile-390x844-reduced-motion-top.png`, `mobile-390x844-reduced-motion-full.png` |
| **F2** | **Corrigido** *(nota P3)* | Resolvido (era P1) | `.lid-pivot` agora é filho de `.product`: tampa nasce proporcional e encaixada no mobile (`p=0`), permanece sobre o pote no giro (`p=0.25`) sem sair da tela e acompanha o deslocamento `+8vw` no desktop (`p=0.36`). *Nota P3:* pequeno degrau de 3D na junção da borda traseira em `mobile p=0.25`. | `mobile-390x844-p00-start.png`, `mobile-390x844-p25-spin-back.png`, `desktop-1440x900-p25-spin-back.png`, `desktop-1440x900-p36-spin-return.png` |
| **F3** | **Aberto (Parcial / Regressão)** | **P1 — Bloqueante** (era P1) | **Corrigido:** zona morta `p=0.45–0.56` eliminada, tampa não corta no topo do desktop (`y >= 13.6px`) e fica `>=26px` abaixo do CTA no mobile desaparecendo antes do tilt. **Aberto/Regressão:** faixas de opacidade sobrepostas (`texture` sai `0.51–0.56`, `pour` entra `0.52–0.58`) causam **colisão ilegível de texto duplo** em `p=0.54` (desktop e mobile); ainda há quadro vazio momentâneo em `p=0.14` e `p=0.36`. | `desktop-1440x900-p48-lid-opened.png`, `desktop-1440x900-p54-lid-popped.png`, `mobile-390x844-p48-lid-opened.png`, `mobile-390x844-p54-lid-popped.png`, `mobile-390x844-p65-tilt.png`, `desktop-1440x900-p36-spin-return.png` |
| **F4** | **Aberto** | **P1 — Bloqueante** (era P1) | **Desktop (`p=0.72–0.82`):** ponta quadrada do jato aparece acima da borda traseira do copo e o traço emerge **do fundo da base do pote** até a tigela (efeito de "espeto" atravessando o pote). **Mobile (`p=0.72–0.82`):** traço cortado verticalmente em linha reta pela borda direita de `.pour-stream`/`clip-path`, passa **na frente do corpo do pote** (`z-index: 4`) e termina no ar sem alcançar a tigela; base do pote toca a borda da tigela (que está 80% enterrada sob a faixa de `F7`). **Não aceitável para v1.** | `desktop-1440x900-p72-pour-start.png`, `desktop-1440x900-p75-pour-mid.png`, `desktop-1440x900-p82-pour-full.png`, `mobile-390x844-p72-pour-start.png`, `mobile-390x844-p75-pour-mid.png`, `mobile-390x844-p82-pour-full.png` |
| **F5** | **Corrigido** | Resolvido (era P1) | `.essence-lead` aplica `19.44px` (desktop) / `16px` (mobile), `max-width: 570px`, `text-wrap: pretty`, `rgb(35, 11, 40)` sem órfãs; `.validation-note` volta a `12px`, `font-weight: 600`, `#4a1a7e`. *(Nota: os `.essence-drips` acima da seção ficam cobertos em scroll normal por causa da regressão `F7`, não por `F5`.)* | `desktop-1440x900-p100-end-story.png`, `mobile-390x844-p100-end-story.png`, `desktop-1440x900-reduced-motion-full.png` |
| **F6** | **Corrigido** | Resolvido (era P2) | `gap: .24em` em `.wordmark` separa nitidamente `"Açaí Império"` com `5.3px` (desktop) e `3.8px` (mobile). | `desktop-1440x900-p00-start.png`, `mobile-390x844-p00-start.png` |
| **F7** | **Aberto (Regressão Crítica)** | **P0 — Bloqueante** (subiu de P2) | `overflow: visible` em `.scene-curtain` com `--curtain-y` limitado a `100%..-100%` e `border-radius` invertido em `::before`/`::after` gera: (1) **barra roxa reta permanente de 90px/84px na base** de `p=0.00` a `p=0.84` escondendo `.scroll-cue`, `.scene-caption` e ~80% da tigela mobile; (2) **cortes retos horizontais + entalhes creme laterais** em `p=0.88` e `p=0.96`; (3) **barra escura reta permanente de 117px/110px no topo** em `p=1.00`/fim da página cobrindo quase todos (desktop) ou 100% (mobile) dos `.essence-drips`. | `desktop-1440x900-p00-start.png`, `mobile-390x844-p00-start.png`, `desktop-1440x900-p88-curtain-cover.png`, `desktop-1440x900-p96-curtain-rise.png`, `desktop-1440x900-p100-end-story.png`, `desktop-1440x900-essencia-bottom.png`, `mobile-390x844-p88-curtain-cover.png`, `mobile-390x844-p96-curtain-rise.png`, `mobile-390x844-p100-end-story.png`, `mobile-390x844-essencia-bottom.png` |
| **F8** | **Corrigido** | Resolvido (era P2) | Todos os textos funcionais sobem para `≥11px` (`11px–12px`), `.prototype-badge` ganha linha centralizada própria em `≤390px`, `.scene-caption` duplicado removido no mobile, zero alertas `undersized-ui-text` no detector e zero overflow em `390px` e `320px`. | `mobile-390x844-p00-start.png`, `desktop-1440x900-p00-start.png` |
| **F9** | **Corrigido** *(notas P3)* | Resolvido (era P2) | `#order-status` tem botão `"Fechar"` e fecha com `Escape`; `"Conhecer a textura ↓"` atualiza hash para `#textura` e rola até `p=0.405` (painel `02` ativo); kill global `0.01ms` removido (transição de botão `0.2s` preservada). *Notas P3:* `.order-feedback-close` tem `36px` de altura (abaixo de `44px`, mas passa WCAG AA `24px`); em `reduced-motion`, clique em `#textura` usa `targetProgress=0.405` em vez de `scrollIntoView()`, parando com `#textura` no terço inferior (`y=615.5px` desktop). | `desktop-1440x900-order-feedback.png`, `mobile-390x844-order-feedback.png`, `desktop-1440x900-texture-link-target.png`, `mobile-390x844-texture-link-target.png`, `desktop-1440x900-reduced-motion-texture-click.png` |
| **F10** | **Parcialmente Corrigido** | **P3 — Acabamento** (mantido P3) | **Corrigido:** `:root { color-scheme: dark; }` e remoção de `will-change` em `.product`/`.lid-pivot`. **Ainda aberto (P3):** stroke da base do copo SVG (`index.html:78`, `stroke-width="18"`) segue sem clip formando cantos chanfrados na base; `.essence-drips` (`index.html:94`) segue com `preserveAspectRatio="none"` esticando no mobile; `will-change` segue fixo em repouso em 3 camadas (`.cup-shell`, `.pour-stream`, `.scene-curtain`). | `desktop-1440x900-p00-start.png`, `mobile-390x844-p00-start.png`, `mobile-390x844-reduced-motion-full.png` |

---

## Priority Issues (Achados Bloqueantes e Abertos)

### [F7 · P0 — Bloqueante / Regressão] `.scene-curtain` projeta barras roxas retas permanentes na base do hero (`p=0–0.84`) e no topo de Nossa Essência (`p=1.0`), escondendo `.scroll-cue`, `.scene-caption`, a tigela mobile e `.essence-drips`
- **Onde:** `src/style.css:133–135`, `src/main.js:96–100`
- **Why it matters:** Logo na primeira dobra (`p=0`, desktop e mobile), uma faixa roxa horizontal reta de `90px` (desktop) / `84px` (mobile) ocupa a base da tela com `z-index: 10`, ocultando completamente `"Role para descobrir"` e `"Alegações em validação"`, além de enterrar ~80% da tigela no mobile durante o derramamento. Na transição (`p=0.88–0.96`), `::before` tem `border-radius: 0 0 50% 45%` (curvo embaixo e reto em cima) e `::after` tem `border-radius: 50% 45% 0 0` (curvo em cima e reto embaixo) — exatamente invertidos em relação às bordas de ataque e fuga, mantendo cortes retos horizontais e criando triângulos creme vazados nos cantos em `p=0.96`. Ao chegar em `"Nossa Essência"` (`p=1.00` e fim do scroll), `::after { bottom: -13% }` continua visível por `117px` / `110px` no topo, cobrindo os pingos orgânicos `.essence-drips`.
- **Fix:**
  1. Estender o curso de `--curtain-y` em `src/main.js:96–100` para sair totalmente da viewport incluindo as cristas (ex.: `118%` em repouso até `p=0.84`, passando por `0%` em `p=0.92`, até `-118%` em `p=1.00`, e opcionalmente `visibility: hidden` / `opacity: 0` quando `p <= 0.835` ou `p >= 0.999`).
  2. Inverter corretamente o `border-radius` (ou substituir `::before`/`::after` por uma crista SVG orgânica): a borda superior (`::before`) deve arredondar **em cima** (`border-radius: 50% 45% 0 0` sobreposto por cima da caixa principal) e a borda inferior (`::after`) deve arredondar **embaixo** (`border-radius: 0 0 48% 52%`), removendo `border-radius` conflitante na caixa `.scene-curtain` para eliminar os entalhes creme laterais em `p=0.96`.
- **Suggested command:** `/impeccable polish` / `/impeccable animate`

### [F4 · P1 — Bloqueante / Aberto] Derramamento (`p=0.70–0.84`) atravessa o fundo do pote no desktop e sofre corte vertical / sobreposição frontal desconectada no mobile
- **Onde:** `index.html:70–71`, `src/style.css:121–128, 211–216, 249–254`, `src/main.js:104–119`
- **Why it matters:** É o clímax da narrativa sensorial ("03 · DO POTE À TIGELA — Cremosidade que escorre devagar."). No desktop (`desktop-1440x900-p75-pour-mid.png`, `p82`), o caminho `M190 0...` começa acima da boca traseira do pote (gerando uma orelha quadrada roxa no topo), some atrás do copo (`z-index: 2` < `3`) e sai por baixo do fundo sólido do copo até a tigela — parecendo um pino atravessando o pote. No mobile (`mobile-390x844-p75-pour-mid.png`, `p82`), `.pour-stream` (`width: 80%`, `z-index: 4`) tem a curva `pour-path-mobile` decepada em linha vertical reta à direita pelo `clip-path: inset(0 0 var(--stream-clip) 0)` (que corta qualquer `overflow: visible` além do border-box!), cruza por cima da frente do rótulo/base do pote e termina suspensa à esquerda sem cair dentro da tigela. Isso **não** é uma limitação aceitável de 2.5D — é defeito visual impeditivo em ambos os viewports.
- **Fix:**
  1. Elevar e inclinar o pote claramente acima e à esquerda da tigela (desktop e mobile) para abrir um vão limpo entre a borda direita da boca aberta do pote e o centro do `.bowl-fill` (sem sobreposição entre base do pote e tigela).
  2. Garantir que todo o traço SVG do jato fique **100% dentro do `viewBox` e do border-box de `.pour-stream`** (para `clip-path: inset(...)` jamais fatiar o lado direito da curva), iniciando exatamente na borda frontal-direita da boca inclinada e descendo em curva contínua (com `z-index` acima do fundo da tigela e abaixo/encaixado na borda frontal da tigela) até o centro de `.bowl-fill`.
  3. Com `F7` corrigido, a tigela no mobile volta a ficar 100% visível sem ser escondida pela faixa roxa inferior.
- **Suggested command:** `/impeccable animate` / `/impeccable polish`

### [F3 · P1 — Bloqueante / Regressão] Sobreposição ilegível de copy entre os painéis `02` e `03` em `p=0.52–0.56` (e lacunas pontuais em `p=0.14` e `p=0.36`)
- **Onde:** `src/main.js:65–71` (`ranges`)
- **Why it matters:** Como todos os `.story-panel` ocupam exatamente a mesma posição absoluta dentro de `.copy-column`, definir `texture: { exit: 0.51, end: 0.56 }` em sobreposição a `pour: { start: 0.52, enter: 0.58 }` faz ambos os títulos, subtítulos e chips aparecerem simultaneamente empilhados em `p=0.54` (`texture: 0.35`, `pour: 0.26`), tornando a tela ilegível durante o pop da tampa em desktop e mobile (`desktop-1440x900-p54-lid-popped.png`, `mobile-390x844-p54-lid-popped.png`). Em paralelo, `p=0.14` e `p=0.36` ainda possuem um ponto de corte onde todos os painéis ficam em `opacity: 0`.
- **Fix:** Eliminar sobreposição simultânea de painéis no mesmo espaço físico: finalizar a saída de `texture` antes da entrada de `pour` (ex.: `texture: { start: 0.36, enter: 0.40, exit: 0.50, end: 0.53 }` e `pour: { start: 0.535, enter: 0.58, exit: 0.84, end: 0.875 }`), garantindo transição limpa (fade-out completo → fade-in imediato sem dupla exposição).
- **Suggested command:** `/impeccable animate`

---

## Persona Red Flags (`critique-rubric.md`)

*(Mesmas personas selecionadas na auditoria anterior conforme tabela do rubric para Landing page / marketing + acessibilidade: `Jordan`, `Riley`, `Casey`, `Sam`; `PRODUCT.md` mantém `## Users` em aberto.)*

- **Jordan (Visitante de primeira viagem):** Ao abrir a página, não vê o aviso `"Role para descobrir"` porque a barra roxa de `F7` o escondeu; ao clicar em `"Conhecer a textura ↓"`, agora chega exatamente ao painel `02 · TEXTURA REAL` (melhoria real!), mas ao continuar rolando um pouco até `p=0.54`, encontra dois blocos de texto misturados um em cima do outro (`F3`), e ao chegar em `"Do Pará para sua mesa."` vê uma barra escura reta tampando o topo decorativo da seção (`F7`).
- **Casey (Usuário mobile distraído, 390×844):** Primeira dobra muito mais legível e limpa (`F2`, `F6`, `F8` corrigidos), mas vê uma faixa roxa chapada na base do ecrã escondendo a pista de scroll (`F7`), encontra textos embaralhados em `p=0.54` (`F3`), e na cena principal do derramamento (`p=0.75–0.82`) vê uma faixa roxa cortada em linha reta passando na frente do pote sem cair na tigela (quase toda oculta pela barra inferior) (`F4`, `F7`).
- **Sam (Usuário com `prefers-reduced-motion` / teclado):** Experiência **substancialmente corrigida** (`F1`, `F9`): o layout reduzido no desktop e no mobile está limpo, sem cortes, com skip-link, foco visível e fechamento de toast via `Escape`. Único detalhe menor (P3): clicar em `"Conhecer a textura ↓"` no modo reduzido rola por porcentagem (`targetProgress=0.405`), posicionando `#textura` perto da base da janela (`y=615.5px`) em vez de alinhar no topo com `scrollIntoView()`, e o botão `"Fechar"` do toast mede `36px` de altura.
- **Riley (Stress tester):** Valida que o scroll rápido para frente e para trás é 100% determinístico (`varsMatch=true`, `panelsMatch=true`) sem erros JS e sem overflow até `320px`, mas ao parar em `p=0.00`, `p=0.54`, `p=0.75`, `p=0.88`, `p=0.96` e `p=1.00`, flagra de imediato as barras vazadas da cortina (`F7`), a colisão de texto (`F3`) e a geometria quebrada do jato (`F4`).

---

## Minor Observations (Não Bloqueantes — P3)

1. **`F10` remanescente (P3):** Stroke de `18px` na base do copo SVG (`index.html:78`) ainda cria dois pequenos entalhes escuros nos cantos inferiores do pote; `.essence-drips` (`index.html:94`) mantém `preserveAspectRatio="none"` (esticando no mobile); `will-change` segue ligado em repouso em 3 camadas (`.cup-shell`, `.pour-stream`, `.scene-curtain`).
2. **Alvo de toque de `.order-feedback-close` (P3):** Mede `62.1×36px` (atende WCAG 2.5.8 AA ≥24px com folga, mas elevar `min-height` de `36px` para `44px` iguala aos demais botões da interface).
3. **`#textura` em `prefers-reduced-motion` (P3):** `src/main.js:172–179` calcula `top` pela fração `0.405` mesmo com `reduced === true`, deixando `#textura` na parte inferior do viewport desktop (`y=615.5px`); usar `target.scrollIntoView({ behavior: 'auto', block: 'start' })` quando `reduced` é mais preciso.
4. **Junção 3D no giro mobile `p=0.25` (P3):** Pequeno degrau horizontal no encontro do topo de `.cup-back` com a tampa em `mobile-390x844-p25-spin-back.png`.

---

## All Findings (Achados Sobreviventes — 4 abertos)

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F7 | P0 | H1/H4/H6/H8 | `src/style.css:133–135`, `src/main.js:96–100` (`desktop` & `mobile`, `p=0.00–1.00`) | `.scene-curtain` com `overflow: visible` e `--curtain-y: 100%..-100%` mantém barra roxa reta fixa na base (`90px`/`84px`, cobrindo `.scroll-cue`, `.scene-caption` e ~80% da tigela mobile) e no topo de Nossa Essência (`117px`/`110px`, cobrindo `.essence-drips`), além de cortes retos e entalhes creme em `p=0.88–0.96` por `border-radius` invertido em `::before`/`::after` | Estender `--curtain-y` para `118% → 0% → -118%` (ocultando fora de `0.84–1.00`), corrigir direção das curvas (ou usar crista SVG orgânica) e remover `border-radius` conflitante da caixa base |
| F4 | P1 | H2/H8 | `index.html:70–71`, `src/style.css:121–128, 211–216`, `src/main.js:104–119` (`desktop` & `mobile`, `p=0.70–0.84`) | Jato de derramamento projeta ponta quadrada acima da borda traseira e sai do fundo do copo no desktop; no mobile sofre corte vertical reto pela caixa `clip-path`, cruza na frente do pote (`z-index: 4`) e termina no ar sem alcançar a tigela | Separar vertical/horizontalmente pote e tigela, manter todo o `<path>` dentro do `viewBox`/border-box de `.pour-stream` ancorado na boca inclinada até o centro de `.bowl-fill`, ajustando `z-index` para cair dentro da tigela |
| F3 | P1 | H1/H8 | `src/main.js:65–71` (`desktop` & `mobile`, `p=0.52–0.56`, `p=0.14`, `p=0.36`) | Sobreposição das faixas de `texture` (`exit: 0.51, end: 0.56`) e `pour` (`start: 0.52, enter: 0.58`) empilha dois painéis de copy ao mesmo tempo em `p=0.54`, gerando texto ilegível | Separar janelas de saída e entrada (`texture` termina antes de `pour` iniciar, ex.: `end: 0.53` → `start: 0.535`) sem dupla exposição |
| F10 | P3 | H8 | `index.html:78, 94`, `src/style.css:111, 121, 133, 157`, `src/main.js:172–179` (`desktop` & `mobile`) | Stroke da base do copo SVG sem clip gera cantos chanfrados; `.essence-drips` estica no mobile (`preserveAspectRatio="none"`); `will-change` fixo em repouso em 3 camadas; `.order-feedback-close` com `36px` e `#textura` impreciso em `reduced-motion` | Clipar stroke da base do copo, adaptar `viewBox`/aspecto de `.essence-drips` no mobile, restringir `will-change` à animação ativa, elevar `.order-feedback-close` para `44px` e usar `scrollIntoView` quando `reduced` |

---

## Run Notes

- **Método:** `⚠️ DEGRADED: single-context (delegated read-only run)` conforme `reference/critique.md` (linha 36), sem subagentes, sem `live-server`/overlay no DOM e sem escrita em `.impeccable/critique/` ou `.impeccable/audit/` para respeitar a restrição de salvar apenas capturas e relatório em `docs/qa/antigravity-final/`.
- **Ambiente de navegador:** Chromium headless (Playwright `^1.66.0`) em macOS contra `http://127.0.0.1:5173/`. Mobile `390×844` validado por emulação (`deviceScaleFactor: 2`, `hasTouch: true`, `isMobile: true`), sem hardware físico iOS/Android.
- **Capturas salvas (52 arquivos em `docs/qa/antigravity-final/`):**
  - Desktop `1440×900` (26): `desktop-1440x900-p00-start.png`, `p14-intro-to-label.png`, `p25-spin-back.png`, `p36-spin-return.png`, `p41-texture-open.png`, `p48-lid-opened.png`, `p54-lid-popped.png`, `p56-texture-to-pour.png`, `p65-tilt.png`, `p72-pour-start.png`, `p75-pour-mid.png`, `p82-pour-full.png`, `p88-curtain-cover.png`, `p92-curtain-peak.png`, `p96-curtain-rise.png`, `p100-end-story.png`, `essencia-bottom.png`, `reverse-p75.png`, `reverse-p00.png`, `texture-link-target.png`, `focus-skiplink.png`, `focus-cta.png`, `order-feedback.png`, `reduced-motion-top.png`, `reduced-motion-full.png`, `reduced-motion-texture-click.png`.
  - Mobile `390×844` (26): equivalentes com prefixo `mobile-390x844-*.png`.
- **Snapshot:** Persistência em `.impeccable/critique/` e `.impeccable/audit/` ignorada intencionalmente (run delegado read-only no app).

Questions skipped: delegated run
