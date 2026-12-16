⚠️ DEGRADED: single-context (delegated read-only run)

# Revisão Visual e Auditoria — Açaí Império (Home / Hero)

- **Alvo avaliado:** `http://127.0.0.1:5173/` (`index.html`, `src/style.css`, `src/main.js`)
- **Viewports testados:** Desktop `1440×900` (`dpr=1`) e Mobile `390×844` (`dpr=2`, `hasTouch: true`, `isMobile: true`), ambos em modo padrão (scroll para frente e para trás) e em `prefers-reduced-motion: reduce`.
- **Skill carregada:** `.agent/skills/impeccable/SKILL.md` — **versão `4.13.16`** (`pbakaus/impeccable`).
- **Seções/fluxos da skill executados:**
  1. `SKILL.md` → **Setup** (`.agent/skills/impeccable/scripts/impeccable context`).
  2. `reference/critique.md` → **Assessment Orchestration: Read-only or delegated run** + `reference/critique-rubric.md` (**Assessment A** inline concluído antes do detector, cobrindo Design Specificity, Cognitive Load, Emotional Journey, Nielsen's 10 Heuristics e Personas Jordan/Riley/Casey/Sam; **Assessment B** via `.agent/skills/impeccable/scripts/impeccable detect --json` em source e na URL em `1440x900` e `390x844`; sem persistência em `.impeccable/critique/` para manter o repositório intacto).
  3. `reference/audit.md` → **Diagnostic Scan** nas 5 dimensões técnicas (Accessibility, Performance, Theming, Responsive Design, Implementation Integrity).
- **Evidências salvas:** `docs/qa/antigravity-review/` (38 capturas PNG + este relatório). Nenhum arquivo de código, estilo, conteúdo ou configuração do app foi alterado.

---

## Design Health Score (`critique.md`)

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Zona morta sem copy em `p=0.45–0.56` e em `p=0.36`; toast `#order-status` sem botão fechar (`F3, F9 -> 3`) |
| 2 | Match System / Real World | 1 | Tampa se desprende do pote no giro e no mobile `p=0`; jato de derramamento flutua desconectado e pote atravessa a tigela (`F2, F4 -> 3`) |
| 3 | User Control and Freedom | 2 | Toast `#order-status` não pode ser dispensado (nem via botão nem via `Esc`) e cobre elementos da cena; link "Conhecer a textura" pula toda a história até `#essencia` (`F9 -> 3`) |
| 4 | Consistency and Standards | 2 | Layout `prefers-reduced-motion` no desktop corta ~75% do pote fora da tela; bug CSS `p:last-child` inverte hierarquia em Nossa Essência; wordmark cola em `AçaíImpério` (`F1, F5, F6 -> 3`) |
| 5 | Error Prevention | 3 | CTA sem URL configurado informa claramente em vez de quebrar ou navegar para `#`, mas falta escape/dismiss no aviso (`F9 -> 4`) |
| 6 | Recognition Rather Than Recall | 3 | Ações e marcadores de validação são diretos, mas textos de `7px–9px` no mobile reduzem legibilidade imediata (`F8 -> 4`) |
| 7 | Flexibility and Efficiency | n/a | Superfície única de apresentação/conversão (`Persuade`/`Experience`), sem fluxos repetitivos de usuário avançado |
| 8 | Aesthetic and Minimalist Design | 2 | Frame inicial desktop é forte, mas tampa cortada no topo, colisão com CTA no mobile, borda reta da cortina e nota de validação maior que o texto em Nossa Essência quebram o acabamento (`F1, F3, F4, F5, F7 -> 3`) |
| 9 | Error Recovery | n/a | Sem formulários ou fluxos destrutivos com estados de erro recuperáveis além do canal ainda não configurado |
| 10 | Help and Documentation | n/a | Landing editorial de superfície única sem necessidade de central de ajuda |
| **Total** | | **15/28 (54%)** | **Acceptable — melhorias significativas necessárias antes de liberar** |

## Audit Health Score (`audit.md`)

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Contraste excelente (8.81:1 a 17.17:1) e foco/skip-link corretos, porém `prefers-reduced-motion` quebra severamente no desktop (`F1`), há `0.01ms` global kill (`F9`) e textos funcionais abaixo de 11px (`F8`) |
| 2 | Performance | 3 | Fontes WOFF2 auto-hospedadas, zero erros de console/rede, `rAF` + `IntersectionObserver`; `will-change` permanente em 5 elementos mesmo em repouso (`F10`) |
| 3 | Theming | 3 | Paleta do briefing bem aplicada em tokens CSS, mas `:root { color-scheme: light }` em fundo escuro e `#4c3b4d` fora da paleta formal (`DESIGN.md`) afetando `.validation-note` (`F5, F10`) |
| 4 | Responsive Design | 1 | Mobile `390×844` sofre com tampa desconectada já em `p=0`, tampa saindo pela borda esquerda em `p=0.25`, colisão da tampa com o CTA em `p=0.65–0.84`, jato flutuante no ar em `p=0.75–0.82` e badge/CTA de `7px`/`9px` (`F2, F3, F4, F8`) |
| 5 | Implementation Integrity | 2 | Direção editorial autêntica e fiel ao produto, mas acoplamento espacial entre tampa/pote/jato/tigela, janela de opacidade do painel `texture` e seletor `p:last-child` têm bugs concretos de implementação (`F1–F5`) |
| **Total** | | **11/20** | **Acceptable — requer correções estruturais antes de aprovar** |

---

## Design Specificity Verdict

- **Avaliação de Direção (Assessment A — antes do detector):** **Aprovada na direção editorial, reprovada na execução cinemática e responsiva.** O sistema visual é genuinamente autoral para o Açaí Império — não é template genérico. A paleta vinho/ameixa/polpa (`#140617`, `#280B2B`, `#340C38`, `#47102E`), os acentos ouro e lima (`#F2C94C`, `#B8D935`), a tipografia `Fraunces` + `Plus Jakarta Sans`, o logotipo oficial nítido dentro do escudo sem quadrado artificial e a abertura em creme de "Nossa Essência" honram `docs/briefs/approved-visual-direction.md`. Contudo, assim que o usuário interage com o scroll ou abre no mobile/reduced-motion, a coreografia do objeto e regras de layout se desarticulam.
- **Scan Determinístico (Assessment B — `impeccable detect --json`):**
  - **Escaneado:** `index.html`, `src/main.js` (17 alertas); `http://127.0.0.1:5173/` em `1440x900` (16 alertas) e `390x844` (11 alertas).
  - **Confirmados (reais):**
    - `undersized-ui-text`: `.prototype-badge` (`10px` desktop, **`7px` mobile**), `.header-cta` (**`9px` mobile**), `.eyebrow` (`10px` desktop, `9px` mobile), `.scene-caption` (`10px` desktop, `9px` mobile), `.dark-eyebrow` (`10px` desktop, `9px` mobile).
    - `design-system-color`: `rgb(76, 59, 77)` aplicado indevidamente em `p.validation-note` (corrobora `F5`).
    - `straggler`: `"você."` órfã na 2ª linha do parágrafo de Nossa Essência no desktop (5% da largura, agravado por `max-width: none` em `F5`) e `"validação."` órfã em `p.validation-note` no mobile.
  - **Falsos positivos / sobrescritos pelo briefing ("The brief wins"):**
    - `ai-color-palette` (gradientes roxos/violeta em `.curtain`, `.glow`, `.scene-curtain`, `.essence-drops i`): roxo de polpa de açaí é a identidade central fixada pelo briefing.
    - `overused-font` (`Fraunces` e `Plus Jakarta Sans`): fontes fixadas explicitamente no briefing aprovado.
    - `hero-eyebrow-chip` / `kicker-above-heading`: eyebrows editoriais numerados fazem parte do copy/briefing aprovado (o defeito real neles é o tamanho `9–10px`, não a existência).
    - `cramped-padding` em `<section class="essence">`: falso positivo estrutural — o container externo acomoda `.essence-drips` full-bleed no topo, enquanto `.essence-content` possui margens amplas.
    - `dark-glow` no `.button-gold`: sombra `0 8px 25px rgb(242 201 76 / 15%)` está explicitamente documentada em `DESIGN.md`.
- **Overlays visuais:** Não injetados (`live-server` omitido conforme protocolo `Read-only or delegated run` de `critique.md`); inspeção visual conduzida diretamente em Chromium via Playwright com capturas em todos os estados de scroll e modo reduzido.

---

## Overall Impression

O **frame inicial desktop (`1440×900`, `p=0`)** acerta o tom editorial botânico: o logotipo oficial está nítido e muito bem integrado no rótulo em escudo sem caixa quadrada, a tipografia tem presença, e o contraste supera WCAG AAA em todos os textos. Porém, **o restante da experiência falha na execução**: no desktop `prefers-reduced-motion`, o pote é decepado para fora da tela; no scroll, a tampa descola do pote e some para a esquerda durante o giro, há uma zona morta completamente vazia sem texto entre `p=0.45` e `p=0.56`, o jato de derramamento flutua desconectado no mobile e sai por trás da lateral do pote no desktop enquanto o pote fura a tigela, a cortina de polpa corta com uma linha horizontal reta rígida, e na seção "Nossa Essência" um bug de especificidade CSS faz o aviso de validação ficar maior que o parágrafo principal.

---

## Itens Aprovados (What's Working)

1. **Logotipo oficial no rótulo (`p=0`, desktop e mobile):** `acai-imperio-logo.webp` (`600×600`, carregado sem distorção) encaixa perfeitamente no `.label-plate` (`#47102e`) em formato orgânico de escudo, nítido e sem nenhum quadrado estranho ou recorte abrupto (`desktop-1440x900-p00-start.png`, `mobile-390x844-p00-start.png`).
2. **Contraste tipográfico e paleta fiel ao briefing:** Todos os pares de texto testados superam WCAG AAA (`8.81:1` a `17.17:1`), usando fielmente vinho (`#140617`), ameixa (`#280B2B`), polpa (`#340C38`), lima (`#B8D935`), ouro (`#F2C94C`), creme (`#F4EFE6`) e tinta (`#230B28`), sem azul/laranja/turquesa ou estética esportiva.
3. **Scroll determinístico e reversível:** Ao rolar de `p=1.0` de volta para `p=0.75`, `p=0.48` e `p=0.0`, todas as variáveis CSS (`--pot-*`, `--lid-*`, `--curtain-y`, `--stream-*`, `--bowl-*`) e opacidades dos painéis retornaram exatamente idênticas (`varsMatch=true` em ambos os viewports; `desktop-1440x900-reverse-p00.png`).
4. **Foco visível, ordem de Tab e alvos mínimos no estado inicial:** `skip-link`, `wordmark`, `header-cta`, `button-gold` e `text-link` recebem `outline: 3px solid #f2c94c` bem visível (`desktop-1440x900-focus-cta.png`, `mobile-390x844-focus-cta.png`), todos com altura ≥ 44px (`44px–52px`), painéis ocultos usam `inert` + `aria-hidden="true"`, zero erros de console/rede e fontes WOFF2 auto-hospedadas carregam sem falha.

---

## Achados Prioritários e Lista Completa (com Severidade, Reprodução e Evidências)

### [F1 · P0 — Bloqueante] Layout quebrado em `prefers-reduced-motion: reduce` (pote cortado em ~75% no desktop, tampa descolada e barra da cortina atravessando o texto)
- **Onde:** `src/style.css` linhas 86, 254–260 (`.reduced-motion .scene-frame`, `.reduced-motion .product-stage`, `.reduced-motion .product`, `.reduced-motion .hero-backdrop`).
- **Reprodução:**
  - **Viewport:** `1440×900` (e `390×844` para tampa/cortina), com `prefers-reduced-motion: reduce` ativo, scroll `y=0` até o fim.
  - **O que ocorre:** No desktop, `.reduced-motion .scene-frame` herda `display: flex` (linha) de `.scene-frame`. Com `.copy-column` ocupando `760px` à esquerda, `.reduced-motion .product-stage` aplica `position: relative; left: 50%; transform: translateX(-50%)`, empurrando o pote para `x: 1218.7px` e `right: 1692.7px` num viewport de `1440px` — **~253px (~75%) do pote é decepado na borda direita** (mascarado no `scrollWidth` por `body { overflow-x: clip }`). Além disso, `.reduced-motion .product` reduz apenas o corpo para `scale(.8)` sem escalar `.lid-pivot`, deixando uma tampa gigante flutuando acima do pote (desktop e mobile). Por fim, `.reduced-motion .hero-backdrop` fixa `height: 100svh`, fazendo `.curtain-bottom` cortar horizontalmente no meio da coluna de texto (entre os painéis 01 e 02 no desktop e atrás do título do painel 03 no mobile).
- **Evidências:** `desktop-1440x900-reduced-motion-top.png`, `desktop-1440x900-reduced-motion-full.png`, `mobile-390x844-reduced-motion-full.png`.
- **Correção:** Em `.reduced-motion .scene-frame`, usar `display: grid; grid-template-columns: minmax(0, 1fr) auto;` (com `left: auto; transform: none;` em `.product-stage`) ou `display: block;` empilhado; remover `height: 100svh` de `.reduced-motion .hero-backdrop` (usar `inset: 0; height: auto;` ou ocultar `.curtain-bottom`); escalar o conjunto pote+tampa juntos.
- **Comando sugerido:** `/impeccable adapt` / `/impeccable layout`.

---

### [F2 · P1 — Maior] Tampa descolada e fora de proporção em `p=0` no mobile e voando para fora da cena durante o giro (`p=0.14–0.36`)
- **Onde:** `index.html` linhas 72–83 (`.lid-pivot` irmão de `.product`), `src/style.css` linhas 110–118 e 209, `src/main.js` linhas 90–111.
- **Reprodução:**
  - **Mobile `390×844`, `p = 0.0`:** `.product` recebe `--pot-scale: 0.78` (`transform-origin: 50% 60%`), encolhendo o corpo do pote, enquanto `.lid-pivot` permanece em `scale(1)` no topo. Resultado: **já no frame inicial, a tampa é visivelmente mais larga que o pote e flutua ~25–30px acima da borda** (`mobile-390x844-p00-start.png`).
  - **Mobile `390×844` e Desktop `1440×900`, `p = 0.25` (meio do giro):** `.lid-pivot` gira `rotateY(180deg)` em torno de `transform-origin: 16% 76%` (sua dobradiça esquerda, não o centro do pote!). Com isso, a tampa se projeta para longe à esquerda — **saindo metade para fora da tela no mobile** (`mobile-390x844-p25-spin-back.png`) e flutuando solta à esquerda do pote no desktop (`desktop-1440x900-p25-spin-back.png`).
  - **Desktop `1440×900`, `p = 0.36` (fim do giro, antes da abertura):** `.product` deslocou `+8vw` (~115px) para a direita via `--pot-x`, mas `.lid-pivot` não acompanha `--pot-x`; a tampa pousa ~115px desalinhada à esquerda da boca do pote (`desktop-1440x900-p36-spin-return.png`).
- **Evidências:** `mobile-390x844-p00-start.png`, `mobile-390x844-p25-spin-back.png`, `mobile-390x844-p36-spin-return.png`, `desktop-1440x900-p25-spin-back.png`, `desktop-1440x900-p36-spin-return.png`.
- **Correção:** Aninhar `.lid-pivot` dentro de um container único do pote que compartilhe `--pot-x`, `--pot-y`, `--pot-tilt`, `--pot-scale` e o giro centralizado (`transform-origin: 50% 50%`), aplicando `transform-origin: 16% 76%` apenas num nó interno da tampa para a rotação de abertura `--lid-angle`.
- **Comando sugerido:** `/impeccable animate`.

---

### [F3 · P1 — Maior] Zona morta sem texto em `p=0.45–0.56` (e `p=0.36`), tampa cortada no topo do desktop e colidindo com o CTA no mobile
- **Onde:** `src/main.js` linhas 64–70 (`ranges.texture`), linhas 108–110 (`--lid-y`/`--lid-angle`); `src/style.css` linhas 167, 207.
- **Reprodução:**
  - **Desktop `1440×900` e Mobile `390×844`, `p = 0.45–0.56` (testado em `p = 0.48` e `p = 0.54`) e `p = 0.36`:** Em `src/main.js:68`, `texture` está definido como `{ start: 0.36, enter: 0.40, exit: 0.40, end: 0.45 }` — tem **platô zero** (começa a desaparecer no exato instante em que atinge opacidade 1) e some completamente em `p = 0.45`, enquanto `pour` só começa em `p = 0.56`. Durante toda a fase de abertura/desencaixe da tampa (`p = 0.45–0.56`), **nenhum painel editorial aparece na tela** (metade da viewport completamente vazia). Em `p = 0.36`, também há um vão com todos os painéis em `opacity: 0`.
  - **Desktop `1440×900`, `p = 0.48–0.84`:** A tampa aberta (`--lid-y: -100px`, `--lid-angle: -70deg`) ultrapassa o topo da tela e é **cortada abruptamente** por `.scene-frame { overflow: hidden }` (`desktop-1440x900-p48-lid-opened.png`, `p54`, `p65`, `p75`, `p82`).
  - **Mobile `390×844`, `p = 0.65–0.84`:** A tampa aberta invade a área superior de texto e **colide diretamente atrás do canto inferior direito do botão "Montar meu açaí ↗"** (`mobile-390x844-p65-tilt.png`, `p75`, `p82`).
- **Evidências:** `desktop-1440x900-p48-lid-opened.png`, `desktop-1440x900-p54-lid-popped.png`, `mobile-390x844-p48-lid-opened.png`, `mobile-390x844-p54-lid-popped.png`, `mobile-390x844-p65-tilt.png`.
- **Correção:** Ajustar os intervalos de `updatePanel` para continuidade narrativa sem lacunas (ex.: `texture: { start: 0.35, enter: 0.39, exit: 0.52, end: 0.56 }`, e `label` saindo em `0.36–0.38` com crossfade suave); limitar o deslocamento vertical da tampa no desktop e reduzir/esmaecer a tampa ao entrar em `tilt/pour` no mobile para manter respiro claro abaixo do CTA.
- **Comando sugerido:** `/impeccable animate` / `/impeccable layout`.

---

### [F4 · P1 — Maior] Derramamento (`p=0.70–0.84`) desconectado no ar e pote atravessando a tigela
- **Onde:** `index.html` linhas 70–71 (`.pour-stream`, `.bowl`), `src/style.css` linhas 121–127 e 208, `src/main.js` linhas 93–117.
- **Reprodução:**
  - **Mobile `390×844`, `p = 0.75` e `p = 0.82`:** Em `p = 0.75`, `.pour-stream` aparece como um **bloco/retângulo roxo solto flutuando no vazio** à direita da boca do pote (`mobile-390x844-p75-pour-mid.png`). Em `p = 0.82`, o fluxo nasce no ar acima e à direita do pote, contorna por fora e entra na tigela enquanto a base do pote está cravada dentro da tigela (`mobile-390x844-p82-pour-full.png`).
  - **Desktop `1440×900`, `p = 0.75` e `p = 0.82`:** Em `p = 0.75`, o fluxo está **invisível** (escondido atrás de `.product` por ter `z-index: 2` contra `3`, `desktop-1440x900-p75-pour-mid.png`). Em `p = 0.82`, o jato surge estranhamente **por trás da parede lateral inferior direita do pote**, em vez de escorrer pela boca aberta, enquanto a base esquerda do pote **invade/atravessa a borda e o interior da tigela** (`desktop-1440x900-p82-pour-full.png`).
- **Evidências:** `desktop-1440x900-p75-pour-mid.png`, `desktop-1440x900-p82-pour-full.png`, `mobile-390x844-p75-pour-mid.png`, `mobile-390x844-p82-pour-full.png`.
- **Correção:** Reposicionar a tigela claramente abaixo e à direita da boca inclinada do pote (elevando `--pot-y` ou afastando `.bowl`), ancorar o início do `<path>` de `.pour-stream` nas coordenadas exatas da borda direita da boca inclinada e ajustar a ordem de camadas para que o fluxo saia da abertura do pote e caia dentro do preenchimento da tigela.
- **Comando sugerido:** `/impeccable animate` / `/impeccable polish`.

---

### [F5 · P1 — Maior] Bug CSS (`p:last-child`) em "Nossa Essência" deixa o parágrafo principal sem estilo e infla a nota de validação acima do texto principal
- **Onde:** `index.html` linha 95, `src/style.css` linhas 140–141 e 218.
- **Reprodução:**
  - **Desktop `1440×900` e Mobile `390×844`, `p = 0.96–1.0` / `#essencia`:** O seletor `.essence-content > p:last-child` (especificidade `0,2,1`) foi escrito antes de `<p class="validation-note">` existir como último filho. Assim:
    1. O texto editorial principal (`"Uma origem que se sente em cada colherada..."`) fica **sem estilo de autor**: `font-size: 16px`, `line-height: normal`, `max-width: none` (`820px` de largura no desktop, gerando a palavra órfã `"você."`), `margin-top: 16px`.
    2. `p:last-child` vence `.essence-content > .validation-note` (especificidade `0,2,0`), fazendo `"Origem e atributos do produto aguardam validação."` renderizar com **`19.44px`, `font-weight: 600`, `line-height: 35px`, `#4c3b4d`** no desktop — **maior e mais pesado visualmente que o próprio corpo da seção!**
- **Evidências:** `desktop-1440x900-p100-end-story.png`, `desktop-1440x900-essencia-bottom.png`, `mobile-390x844-p100-end-story.png`.
- **Correção:** Trocar `.essence-content > p:last-child` por uma classe explícita (ex. `.essence-lead`) ou `.essence-content > p:not(.eyebrow):not(.validation-note)` e aplicar `text-wrap: pretty` para eliminar as palavras órfãs (`"você."` e `"validação."`), devolvendo `12px` e `#4a1a7e` à `.validation-note`.
- **Comando sugerido:** `/impeccable typeset`.

---

### [F6 · P2 — Menor] Wordmark no cabeçalho colapsa o espaço entre palavras (`"AçaíImpério"`)
- **Onde:** `index.html` linha 29 (`<a class="wordmark">Açaí <span>Império</span></a>`), `src/style.css` linha 73 (`.wordmark { display: inline-flex; }`).
- **Reprodução:** Desktop `1440×900` e Mobile `390×844`, `p = 0.0`. Como `.wordmark` usa `display: inline-flex`, o espaço em branco entre o nó de texto `"Açaí "` e `<span>Império</span>` é colapsado pelo flex layout, exibindo **`AçaíImpério`** colado sem espaço.
- **Evidências:** `desktop-1440x900-p00-start.png`, `mobile-390x844-p00-start.png`.
- **Correção:** Adicionar `gap: 0.24em;` em `.wordmark` (ou remover `inline-flex` usando `display: inline-block; line-height: 44px;`).
- **Comando sugerido:** `/impeccable typeset`.

---

### [F7 · P2 — Menor] Cortina de polpa (`p=0.84–1.0`) corta a cena e o título com borda horizontal reta rígida
- **Onde:** `src/style.css` linhas 132–134 (`.scene-curtain { overflow: hidden; }`).
- **Reprodução:** Desktop `1440×900` e Mobile `390×844`, em `p = 0.88` (subida cobrindo o pote) e `p = 0.96` (subida revelando "Nossa Essência"). Porque `.scene-curtain` tem `overflow: hidden`, suas curvas `::before`/`::after` ficam cortadas pela caixa retangular do elemento, gerando uma **linha horizontal reta dura** fatiando o pote (`p=0.88`) e fatiando o texto `"NOSSA ESSÊNCIA"` (`p=0.96`).
- **Evidências:** `desktop-1440x900-p88-curtain-cover.png`, `desktop-1440x900-p96-curtain-rise.png`, `mobile-390x844-p88-curtain-cover.png`, `mobile-390x844-p96-curtain-rise.png`.
- **Correção:** Remover `overflow: hidden` de `.scene-curtain` (deixando o clipping a cargo de `.scene-frame`) e posicionar a borda curva/SVG orgânica projetando-se para fora das extremidades superior e inferior da cortina.
- **Comando sugerido:** `/impeccable polish`.

---

### [F8 · P2 — Menor] Textos funcionais abaixo de 11px (`7px–10px`) e cabeçalho apertado no mobile `390×844`
- **Onde:** `src/style.css` linhas 75, 90, 128–129, 189–190, 196, 211–212, 228–234.
- **Reprodução:**
  - **Mobile `390×844`, `p = 0.0`:** Para caber 3 elementos na linha do header, `.prototype-badge` encolhe para **`7px`** (quebrando em 3 linhas minúsculas dentro de um oval de `90×39px`) e o botão `.header-cta` ("Pedir agora ↗") encolhe para **`9px`**. Além disso, `.eyebrow`, `.quality-list li` (`≤390px`), `.scene-caption` e `.scroll-cue` ficam em `9px` (e `10px` no desktop). Ainda no mobile, dois avisos de revisão redundantes (`.prototype-badge` no topo centro + `.scene-caption` "Alegações em validação" logo abaixo à direita) poluem a área acima do título.
- **Evidências:** `mobile-390x844-p00-start.png`, `desktop-1440x900-p00-start.png`, saída `impeccable detect --json` (`undersized-ui-text`).
- **Correção:** Elevar `.header-cta` para `≥11–12px`, eyebrows/captions para `≥11px`, e em `≤390px` mover ou consolidar `.prototype-badge` fora da linha principal do cabeçalho para que o topo exiba com folga apenas o wordmark e o CTA.
- **Comando sugerido:** `/impeccable adapt` / `/impeccable typeset`.

---

### [F9 · P2 — Menor] Toast `#order-status` sem botão fechar (sobrepõe UI), link "Conhecer a textura" pula para outra seção e `0.01ms` global em `reduced-motion`
- **Onde:** `index.html` linhas 48, 100; `src/main.js` linhas 165–175; `src/style.css` linhas 152, 248–251.
- **Reprodução:**
  1. Clicar em `"Pedir no Delivery ↗"`, `"Pedir agora ↗"` ou `"Montar meu açaí ↗"` em `1440×900` ou `390×844`: o aviso `#order-status` abre fixo cobrindo `.scene-caption` (desktop) e `.scroll-cue` (mobile), sem botão de fechar, sem tecla `Esc` e sem auto-fechamento (`desktop-1440x900-order-feedback.png`, `mobile-390x844-order-feedback.png`).
  2. Clicar em `"Conhecer a textura ↓"` (`href="#essencia"`): pula todos os 3 painéis da história (incluindo `02 · TEXTURA REAL`) e aterrissa direto no fim em `"NOSSA ESSÊNCIA — Do Pará para sua mesa."`.
  3. `src/style.css:250` usa o kill global `*, *::before, *::after { transition-duration: .01ms !important; }`, removendo até micro-feedbacks sutis de foco/hover (flag explícita em `audit.md`).
- **Evidências:** `desktop-1440x900-order-feedback.png`, `mobile-390x844-order-feedback.png`.
- **Correção:** Adicionar botão fechar acessível e suporte a `Escape` em `#order-status`; alinhar o rótulo ou o destino do link secundário (`"Conhecer nossa essência ↓"` ou rolar para o estágio `02`); escopar `@media (prefers-reduced-motion: reduce)` em vez do seletor universal `0.01ms`.
- **Comando sugerido:** `/impeccable clarify` / `/impeccable harden`.

---

### [F10 · P3 — Acabamento] Detalhes finos de SVG, `:root color-scheme` e `will-change` permanente
- **Onde:** `index.html` linhas 78, 94; `src/style.css` linhas 35, 110–121, 132, 142.
- **Reprodução:**
  1. Na base do copo SVG (`index.html:78`), `<path d="M50 417Q180 453 310 417" stroke="#18051d" stroke-width="18"/>` excede a silhueta cônica, criando dois pequenos "degraus/entalhes" escuros nos cantos inferiores do pote (`desktop-1440x900-p00-start.png`, `mobile-390x844-p00-start.png`).
  2. Em `.essence-drips` (`index.html:94`), o fechamento `0 57Z` deixa um pequeno pixel/risco escuro na borda extrema esquerda (`x=0, y=57px`), e `preserveAspectRatio="none"` estica os pingos em estalactites muito pontudas no mobile `390px` (`desktop-1440x900-p100-end-story.png`, `mobile-390x844-p100-end-story.png`).
  3. `src/style.css:35` declara `color-scheme: light;` sobre uma página predominantemente vinho escuro (`#140617`), e `will-change` fica ligado permanentemente em 5 camadas (`.product`, `.cup-shell`, `.lid-pivot`, `.pour-stream`, `.scene-curtain`).
- **Correção:** Clipar o stroke da base ao contorno do copo; fechar `.essence-drips` suavemente fora da borda esquerda e usar `viewBox` dedicado (ou `xMidYMin slice`) no mobile; remover `will-change` permanente em repouso/reduced-motion.
- **Comando sugerido:** `/impeccable polish` / `/impeccable optimize`.

---

## Persona Red Flags (`critique-rubric.md`)

*(Selecionadas conforme tabela do rubric para Landing page / marketing + acessibilidade: Jordan, Riley, Casey, Sam; `PRODUCT.md` mantém `## Users` em aberto, logo sem personas inventadas.)*

- **Jordan (Visitante de primeira viagem):** Clica em `"Conhecer a textura ↓"` esperando ver a textura do açaí, mas é jogado diretamente para `"Do Pará para sua mesa."` pulando a história; ao rolar devagar entre `p=0.45` e `p=0.56`, encontra uma tela com metade em branco sem explicação; em "Nossa Essência", lê primeiro `"Origem e atributos do produto aguardam validação."` porque está maior que o texto da marca (`F3, F5, F9`).
- **Casey (Usuário mobile distraído, 390×844):** Já na primeira dobra vê a tampa solta flutuando acima do pote e o botão `"Pedir agora"` em `9px` ao lado de um badge ilegível de `7px`; ao rolar até `"Montar meu açaí ↗"`, a tampa cruza atrás do CTA enquanto um bloco roxo flutua no ar ao lado do pote; ao tocar no CTA, o toast `#order-status` trava sobre o rodapé sem botão para dispensar (`F2, F3, F4, F8, F9`).
- **Sam (Usuário com `prefers-reduced-motion` / navegação por teclado):** Ativa movimento reduzido no desktop para evitar desconforto vestibular e encontra ~75% do produto cortado para fora da borda direita da tela e uma barra roxa rasgando o meio dos textos; ao clicar no CTA, não consegue dispensar o aviso `#order-status` via `Esc` (`F1, F9`).
- **Riley (Stress tester):** Rola rapidamente para frente e para trás — **ponto positivo**, o estado retorna deterministicamente (`varsMatch=true`) sem travar; porém ao inspecionar `p=0.25`, `p=0.36`, `p=0.48`, `p=0.75` e `p=0.88`, expõe facilmente a tampa desconectada, a lacuna de texto, o jato desconectado e a borda reta da cortina (`F2, F3, F4, F7`).

---

## Tabela Consolidada de Achados (`All Findings` — 10 achados)

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P0 | H4/H8 | `src/style.css:86,254-260` (`desktop 1440×900` & `mobile 390×844`, `prefers-reduced-motion: reduce`) | Pote deslocado para `x:1218.7..1692.7` (~75% cortado fora da tela no desktop), tampa sem `scale(.8)` flutuando acima do copo e `.curtain-bottom` de `100svh` atravessando o meio do texto | Corrigir `.reduced-motion .scene-frame` para grid/block sem `left:50%`, escalar pote+tampa juntos e ajustar `.hero-backdrop` para `height:auto` |
| F2 | P1 | H2/H4 | `index.html:72-83`, `src/style.css:110-118,209`, `src/main.js:90-111` (`mobile p=0, p=0.25`; `desktop p=0.25, p=0.36`) | Tampa maior e flutuando acima do pote já em `p=0` no mobile; no giro (`p=0.25`) gira em torno de `16%` e voa para fora da borda esquerda; em `p=0.36` desktop fica ~115px deslocada porque não segue `--pot-x` | Aninhar `.lid-pivot` no mesmo wrapper transformado do pote com giro centralizado `50% 50%` e dobradiça `16% 76%` apenas no nó interno |
| F3 | P1 | H1/H8 | `src/main.js:68,108-110`, `src/style.css:167,207` (`desktop` & `mobile`, `p=0.36`, `p=0.45–0.56`, `p=0.65–0.84`) | `texture` tem platô zero (`enter:0.40, exit:0.40, end:0.45`), deixando vazio total de copy em `p=0.45–0.56`; tampa cortada no topo no desktop e colidindo atrás do CTA `"Montar meu açaí"` no mobile | Estender platô de `texture` até `0.52–0.56` e limitar trajetória/opacidade da tampa em `p>0.48` para não cortar no topo nem tocar no CTA |
| F4 | P1 | H2/H8 | `index.html:70-71`, `src/style.css:121-127,208`, `src/main.js:93-117` (`desktop` & `mobile`, `p=0.70–0.84`) | Fluxo de derramamento aparece como bloco solto no ar no mobile (`p=0.75–0.82`), oculto/saindo da parede lateral no desktop (`p=0.75–0.82`), enquanto a base do pote perfura a tigela | Reposicionar pote e tigela sem intersecção, ancorar o `<path>` do fluxo na boca inclinada e ajustar `z-index` para cair dentro da tigela |
| F5 | P1 | H4/H8 | `index.html:95`, `src/style.css:140-141,218` (`desktop` & `mobile`, `p=0.96–1.0` / `#essencia`) | `.essence-content > p:last-child` estiliza `.validation-note` (`19.44px` negrito) em vez do parágrafo editorial principal (`16px` sem estilo, `max-width:none`, palavra órfã `"você."`) | Usar classe `.essence-lead` (ou `:not(.eyebrow):not(.validation-note)`), restaurar `12px`/`#4a1a7e` em `.validation-note` e aplicar `text-wrap: pretty` |
| F6 | P2 | H4/H8 | `index.html:29`, `src/style.css:73` (`desktop` & `mobile`, `p=0`) | `display: inline-flex` em `.wordmark` colapsa espaço entre `"Açaí "` e `<span>Império</span>`, exibindo `"AçaíImpério"` | Adicionar `gap: 0.24em` em `.wordmark` ou usar `display: inline-block` |
| F7 | P2 | H8 | `src/style.css:132-134` (`desktop` & `mobile`, `p=0.88` e `p=0.96`) | `.scene-curtain { overflow: hidden }` corta as curvas `::before`/`::after` em uma linha horizontal reta rígida sobre o pote e sobre `"NOSSA ESSÊNCIA"` | Remover `overflow: hidden` de `.scene-curtain` e projetar borda curva/SVG orgânica nas extremidades |
| F8 | P2 | H6/H8 | `src/style.css:75,90,128-129,189-190,228-234` (`mobile 390×844` e `desktop 1440×900`) | Textos funcionais abaixo de 11px: `.prototype-badge` (`7px` mobile / `10px` desktop), `.header-cta` (`9px` mobile), `.eyebrow` / `.scene-caption` / `.scroll-cue` (`9–10px`), e header mobile apertado com avisos duplicados | Subir textos funcionais para `≥11–12px` e reorganizar/consolidar `.prototype-badge` fora da linha do header em `≤390px` |
| F9 | P2 | H3/H1 | `index.html:48,100`, `src/main.js:165-175`, `src/style.css:152,248-251` (`desktop` & `mobile`) | `#order-status` sem botão fechar/`Esc` cobre `.scene-caption`/`.scroll-cue`; link `"Conhecer a textura ↓"` salta para `#essencia`; kill global `0.01ms` em `prefers-reduced-motion` | Incluir botão fechar + `Esc` no toast, alinhar texto/destino do link secundário e escopar regras de `reduced-motion` |
| F10 | P3 | H8 | `index.html:78,94`, `src/style.css:35,110-132` (`desktop` & `mobile`) | Stroke da base do copo cria cantos chanfrados; `.essence-drips` tem tick na borda esquerda e espicha em pontas no mobile; `color-scheme: light` em hero escuro; `will-change` fixo em repouso | Clipar stroke da base do copo, suavizar `.essence-drips` no mobile e aplicar `will-change` apenas durante interação |

---

## Questions to Consider

1. Na abertura/inclinação do pote (`p=0.48–0.84`), a tampa deve permanecer visível em cena (reposicionada dentro do quadro sem cortar no topo nem tocar o CTA) ou sair suavemente de quadro com `opacity -> 0` após o pop para dar protagonismo total ao derramamento?
2. Em `prefers-reduced-motion: reduce`, a equipe prefere uma composição editorial em 2 colunas (texto à esquerda + pote estático sticky/alinhado à direita no desktop) ou uma leitura vertical sequencial com o pote em destaque logo após a introdução?

---

## Limitações do Teste & Run Notes

- **Método:** `⚠️ DEGRADED: single-context (delegated read-only run)` — seguindo exatamente `reference/critique.md` (linha 36), sem subagentes, sem escrita em `.impeccable/critique/` ou `.impeccable/audit/`, e sem `live-server`/overlay no DOM.
- **Ambiente de navegador:** Chromium headless (Playwright `chromium-1259`) em macOS contra `http://127.0.0.1:5173/`. Mobile `390×844` avaliado em viewport emulado com `hasTouch: true, isMobile: true, deviceScaleFactor: 2` (não em dispositivo físico iOS/Android real; gestos inerciais de Safari iOS e barra dinâmica `svh` não puderam ser medidos em hardware físico).
- **Alcance do teste:** Focado nas larguras pedidas (`1440×900` e `390×844`); não incluiu captura dedicada de `320px` nem modo sem JavaScript (`.no-js`), pois estavam fora do escopo solicitado para esta rodada.
- **Snapshot:** Persistência em `.impeccable/critique/` e `.impeccable/audit/` ignorada intencionalmente para respeitar a restrição de não alterar arquivos do app/configuração (evidências salvas exclusivamente em `docs/qa/antigravity-review/`).

Questions skipped: delegated run

---

## Resultado da correção e revalidação

**Severidades confirmadas:** F1 P0; F2–F5 P1; F6–F9 P2; F10 P3. As 38 capturas originais foram usadas como evidência; as capturas finais ficam em `docs/qa/antigravity-fix/`.

| Achado | Correção aplicada | Evidência final |
|---|---|---|
| F1 — P0 | Reduced motion agora usa composição estática sequencial, backdrop dimensionado pelo conteúdo e sem cortina atravessando texto; pote e tampa ficam completos no quadro | `desktop-reduced.png`, `mobile-reduced.png` |
| F2 — P1 | Tampa aninhada ao conjunto móvel do pote; giro e abertura/pop com deslocamento local limitado | `desktop-p00.png`, `desktop-p25.png`, `desktop-p41.png`, `desktop-p54.png`; equivalentes mobile |
| F3 — P1 | Janela da textura estendida até a transição para o derramamento; link aponta para `#textura`; tampa some antes do corte/CTA | `desktop-texture-link.png`, `desktop-p54.png`, `mobile-p54.png` |
| F4 — P1 | Pote reduz trajetória no derramamento; tigela reposicionada; caminhos SVG de desktop/mobile direcionam o fluxo à tigela | `desktop-p75.png`, `mobile-p75.png` |
| F5 — P1 | Parágrafo recebe `.essence-lead` e `text-wrap: pretty`; aviso usa 12px, cor da paleta e peso auxiliar | `desktop-p100.png`, `mobile-p100.png` |
| F6 — P2 | Espaçamento explícito no wordmark separa “Açaí” e “Império” | `desktop-p00.png`, `mobile-p00.png` |
| F7 — P2 | Cortina sem recorte oculto, contorno inferior orgânico | `desktop-p88.png`, `desktop-p96.png`, `mobile-p88.png` |
| F8 — P2 | Textos funcionais sobem para pelo menos 11px; selo provisório ganha linha própria em telas até 390px e aviso duplicado é removido do mobile | `mobile-p00.png`, `mobile320-p00.png` |
| F9 — P2 | Toast ganha botão fechar e Escape; link navega à textura; kill global de 0.01ms removido | `desktop-focus.png`, `mobile-focus.png`, `desktop-texture-link.png` |
| F10 — P3 | `color-scheme` acompanha o tema escuro; cortina/curva refinadas; `will-change` removido de elementos estáticos; fluxo e tigela reposicionados | `desktop-p75.png`, `mobile-p75.png` |

### Revalidação executada

- Playwright instalado no workspace, Chromium headless, viewports 1440×900, 390×844 e 320×844; emulação mobile com touch e DPR 2.
- Conferidos início, giro, abertura e pop da tampa, derramamento, cortina, seção seguinte, retorno do scroll, links, CTAs, toast, foco/skip-link e `prefers-reduced-motion`.
- Passaram: hash `#textura`; aviso visível; Escape e botão fecham; primeiro Tab foca o skip-link; Enter chega ao `main-content`; estado p=.75 se repete após retorno por p=.25; console sem erros; nenhuma largura horizontal excede a viewport.
- `npm run build`: passou. Preview ativo em `http://127.0.0.1:5173/`.
- Limitação: mobile validado por emulação Chromium, sem aparelho iOS/Android físico. O mockup SVG/CSS continua ilustrativo; durante o derramamento mobile, o fluxo se sobrepõe parcialmente à borda inferior do pote, mas termina dentro da tigela e o resultado é menos natural que no desktop.

## Substituição do mockup 2.5D por produto 3D — 2026-12-16

As severidades exatas da revisão permanecem **F1 P0; F2–F5 P1; F6–F9 P2; F10 P3**. As 38 capturas iniciais continuam como evidência histórica; as capturas novas desta rodada estão em `docs/qa/3d-reference-pass/`.

### Referência de movimento

O endereço original `https://tropical-superfoods-nicolasdev.vercel.app/` abriu no browser com HTTP 200 (título `Tropical Superfoods · Premium Brazilian Açaí, Made in Dubai`). Inspecionei brevemente o documento e o source: canvas do pote, Three.js carregado por `/js/pote.js`, GSAP/ScrollTrigger e Lenis. Consultei o código somente para medir a coreografia; não reutilizei o modelo/código nem a marca, logo, copy ou paleta Tropical. Açaí Império mantém a paleta aprovada e scroll progress nativo, sem GSAP.

Marcos do roteiro medidos na referência: deslocamento lateral inicia em `p=.25` e retorna até `.50`; giro Y de `-15°` até `345°` em `.41`, fechando em `360°` em `.50`; abertura da tampa `.595–.69`; jato `.755–.985`; cortina perto de `.84`. A nova coreografia conserva marcos, ordem e trajetória geral. A curva de movimento, altura e escala foram aproximadas para caber na composição própria; no mobile a inclinação e posição final são comprimidas para manter pote, jato e tigela visíveis. Sem o modelo físico da embalagem, a semelhança da silhueta é aproximada.

### Mudança e resolução dos achados

`src/product-3d.js` substitui o pote SVG/CSS 2.5D por cena Three.js/WebGL: corpo cônico e parede interior em `LatheGeometry`, superfície de açaí e polpa, rótulo frontal curvo com textura Canvas usando o logo oficial `public/assets/brand/acai-imperio-logo.webp`, tampa como mesh independente que se solta e gira, tigela 3D e jato contínuo `TubeGeometry`. Materiais físicos e luz ambiente, principal e violeta modelam o volume. O selo continua como **“Mockup 3D provisório”**.

| Achado | Severidade | Correção/evidência desta versão |
|---|---|---|
| F1 — reduced motion | P0 | Composição estática sequencial; pote completo e sem cortina sobre copy. `3d-desktop-reduced.png`. |
| F2 — tampa/giro | P1 | Tampa separada com pivô real acompanha o corpo; abertura e giro sincronizados. `3d-desktop-spin-lid.png`. |
| F3 — lacuna de copy/colisão | P1 | Painéis de copy mantidos na progressão; transição contínua sem pausa adicional vazia. `3d-desktop-spin-lid.png`, `3d-desktop-curtain-transition.png`. |
| F4 — derramamento | P1 | Jato 3D contínuo parte da boca inclinada e chega à tigela; enquadramento móvel contido. `3d-desktop-pour.png`, `3d-mobile-pour.png`. |
| F5 — parágrafo/nota | P1 | Classe semântica do texto principal e estilo auxiliar da nota preservados. `3d-desktop-curtain-transition.png`. |
| F6 — wordmark | P2 | Espaçamento explícito entre Açaí e Império. `3d-desktop-start.png`, `3d-mobile-start.png`. |
| F7 — borda da cortina | P2 | Contorno de transição orgânico. `3d-desktop-curtain-transition.png`. |
| F8 — texto mobile | P2 | Tamanhos funcionais e selo legível mantidos; em 320px não há overflow. `3d-mobile-start.png`. |
| F9 — toast/link | P2 | Link de textura e toast dispensável por botão/Escape mantidos; CTA, links e foco revisados nesta rodada. |
| F10 — acabamento | P3 | Geometria suavizada, iluminação/material de produto e logo frontal em textura; console sem erros. |

### Validação desta mudança

- Playwright/Chromium no preview ativo: 1440×900, 390×844 e 320×844. WebGL inicializou; console sem erros; sem overflow horizontal. Reduced motion foi conferido em desktop e mobile.
- Início, giro/tampa, derramamento, cortina e seção seguinte, além do retorno do scroll, conferidos em 1440×900 e 390×844; o hash da imagem em `p=0` repetiu após voltar de `p=.82`, confirmando estado determinístico.
- Evidências novas (oito capturas): `docs/qa/3d-reference-pass/3d-desktop-{start,spin-lid,pour,curtain-transition,reduced}.png` e `3d-mobile-{start,pour,curtain-transition}.png`.
- `npm run build` passou. Three.js é chunk separado de 137.49 kB gzip. Não usei skill GSAP pois mantive progressão nativa; usei Playwright instalado no projeto para inspeção/validação.
- Preview continua respondendo HTTP 200 em `http://127.0.0.1:5173/`. Limite: emulação Chromium, sem teste em aparelho físico ou hardware GPU lento; a geometria da embalagem permanece provisória por falta de CAD/modelo real.

## Alinhamento da coreografia à referência — 2026-12-16

A pedido do usuário, alinhei o movimento às pistas do source original `https://tropical-superfoods-nicolasdev.vercel.app/js/pote.js`. A curva entre keyframes agora usa o interpolador cúbico monótono Fritsch–Carlson da referência; os valores de giro Y, tombo X, inclinação Z, posição X/Y e altura/escala desktop/mobile foram copiados ponto a ponto. A câmera usa a lente 20° e distância 17 da referência; o posicionamento é normalizado pela largura/altura visível e preserva o cálculo responsive de retrato/tela estreita. O rótulo continua sendo o logo oficial Açaí Império.

A tampa conserva o timing `p=.595–.69`, tremor antecipatório, vetor de voo `x=1.6`, `y=2.3+1.4t²`, `z=.9`, curva cúbica de saída e rotações do source. Jato inicia em `.755` e o trecho visível cresce conforme o progresso original até `.985`; a peça não desaparece no meio do gesto. Removi também o fade do pote em `.92–.96` que não existe no roteiro base. Após concluir a implementação, `npm run build` passou e uma única passada de Playwright percorreu `p=0,.25,.41,.63,.82,1,0` em 1440×900 e 390×844: WebGL ativo, sem erros de console ou overflow, retorno a `p=0` e cortina posicionada conforme o progresso. Não gerei capturas; esta passada confirma execução/estados, não certifica equivalência visual pixel a pixel.

## Reprodução da página de referência por solicitação do usuário — 2026-12-16

O usuário esclareceu que deseja a página da URL original praticamente igual, substituindo Tropical por Açaí Império. `index.html`, `css/estilo.css`, `js/site.js` e `js/pote.js` agora usam a estrutura, estilo, cenas e roteiro originais. O modelo 3D é o próprio `pote.js` da referência; GSAP 3.12.5, ScrollTrigger e Lenis mantêm suas versões e integrações originais. Troquei o wordmark/favicons e a textura frontal do pote pelo logo oficial Açaí Império, e a imagem de reserva de WebGL usa mockup da marca.

A skill oficial `gsap-scrolltrigger` foi instalada no escopo do projeto em `.agents/skills/gsap-scrolltrigger/SKILL.md` a partir de `greensock/gsap-skills` (branch `main`) e aplicada à reprodução com GSAP/ScrollTrigger. Uma comparação única no frame `p=.50`, 1440×900, carregou WebGL e a mesma cena no site original e no preview local; a marca da embalagem local é Açaí Império. O build Vite passou e o servidor `127.0.0.1:5173` respondeu HTTP 200.

Limite explícito: os arquivos rasterizados de fotografia das seções inferiores são do site de referência e ainda contêm embalagens/logos Tropical dentro dos pixels; textos, wordmark e embalagem 3D do hero foram substituídos. A correspondência da página e animação do hero vem diretamente do source, mas essas fotos secundárias ainda precisam de substituição/edição de marca para cumprir literalmente “só trocar a marca” em todas as seções.

## Medição Lighthouse mobile do build 3D — 2026-12-16

Uma execução do Lighthouse **13.8.0** no preview de produção do build atual (`127.0.0.1:4173`, Chromium for Testing), preset mobile e throttling simulado padrão: viewport 412×823, DPR 1.75, CPU 4×, RTT 150 ms e download 1,638.4 Kbps. Performance **71/100**; LCP **0.8 s**; TBT **2,230 ms**; CLS **0**. FCP 0.8 s e Speed Index 3.4 s.

O diagnóstico atribui aproximadamente 4.6 s de bootup/scripting e 47 KiB de JavaScript não usado naquele primeiro carregamento ao chunk assíncrono do Three.js (~137.6 kB transferidos), que hoje é importado no início para apresentar a cena 3D no estado de entrada. Não alterei a cena: adiar o módulo esconderia o produto no primeiro quadro ou exigiria um substituto 2D. Sem comprometimento visual, não havia correção pontual segura; essa carga inicial permanece como limitação. Sem screenshots ou repetição da medição. `npm run build` passou; preview de desenvolvimento em `127.0.0.1:5173` permaneceu ativo.
