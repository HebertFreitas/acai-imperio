# Açaí Império

Home editorial para apresentar a marca e conduzir a pessoa visitante ao canal de pedidos por delivery. Feita em Vite + JavaScript vanilla, com mockup SVG/CSS 2.5D provisório; não usa WebGL, Three.js, React, GSAP ou Lenis.

## Rodar localmente

```sh
npm install
npm run dev -- --host 127.0.0.1
```

O servidor de desenvolvimento abre em `http://127.0.0.1:5173`. Para validar o pacote de produção, rode `npm run build`.

## Anexos e mídia

- `public/assets/brand/acai-imperio-logo.png`: arquivo original fornecido.
- `public/assets/brand/acai-imperio-logo.webp`: derivado WebP otimizado e redimensionado para o rótulo (600 × 600, 14 KB); o original é mantido para compartilhamento e referência.
- `public/assets/fonts/`: Fraunces e Plus Jakarta Sans hospedadas localmente.
- `docs/references/visual-scope-reference.png`: imagem de escopo fornecida.

## Scroll e acessibilidade

No desktop o percurso sticky ocupa 580svh; em telas pequenas, 460svh com pote centralizado e camadas simplificadas. `src/main.js` calcula progresso normalizado de 0 a 1 a partir da posição nativa de rolagem e resolve cada propriedade com funções determinísticas `smoothstep`; rolar para trás reverte o mesmo estado. Não há timeline independente. O render é agendado por `requestAnimationFrame` e pausado fora da viewport ou quando a aba fica oculta.

O pote e a tampa são formas SVG próprias, separados por um pivô de tampa, com rotação, abertura, inclinação, fluxo e cortina controlados por transforms e opacidade. O mockup não veio de um modelo ou desenho técnico da embalagem e é provisório. A ilustração contém uma representação de tigela e fluxo estilizados.

`prefers-reduced-motion: reduce` remove a rolagem sticky e a coreografia; o conteúdo passa ao fluxo estático, com a seção seguinte logo após ele. Sem JavaScript, o copy e a ilustração continuam disponíveis como página estática. O conteúdo fora da fase atual fica `inert` e fora da árvore de acessibilidade. Há link para pular conteúdo, foco de teclado visível e botões/tamanhos de toque com ao menos 44px de altura.

## Dados e dependências de publicação

Os únicos fatos confirmados para esta entrega são que Açaí Império é uma marca de açaí e que a home deve conduzir a pedidos via delivery. O público principal, área de atendimento, endereço, telefone, horário, preços, canal oficial e domínio público permanecem em aberto. O pedido mostra um aviso acessível até a marca configurar `VITE_ORDER_URL`.

As frases fornecidas sobre origem amazônica ou paraense, pureza da polpa, ausência de gelo ou excesso de xarope e atributos de cremosidade, densidade, textura ou entrega são **alegações pendentes de validação**, não fatos confirmados. O selo da prévia informa que o mockup é provisório e que o copy precisa ser validado. Esses dados não entram em JSON-LD nem em outras estruturas factuais. Validar ou substituir esse copy antes de publicar.

Configure o domínio exclusivamente por `VITE_SITE_URL` (HTTPS). Sem domínio configurado, a página leva `noindex,nofollow`, `robots.txt` bloqueia a indexação e o build não emite canonical ou sitemap. Com domínio configurado, o build gera canonical, `og:url`, imagem OG absoluta, `robots.txt` e sitemap de uma URL. Para uma prévia pública fora de busca, defina também `VITE_NOINDEX=true`; esse modo emite noindex e mantém o crawl permitido para que buscadores leiam a instrução. `VITE_ORDER_URL` é opcional, mas necessário para que os CTAs abram o canal oficial em vez do aviso da prévia.

Não houve publicação ou acesso de produção/Search Console. HTTPS no domínio publicado, checagem de `noindex` em prévias públicas e produção, canonical/sitemap definitivos, verificação no Google Search Console e envio do sitemap dependem do domínio publicado e de acesso autorizado. A prévia local não usa localhost como canonical; não alegar Core Web Vitals de campo sem tráfego real.

## Skills e QA

- Impeccable 4.13.16 foi copiado do repositório oficial para `.agent/skills/impeccable/` (Antigravity) e `.agents/skills/impeccable/` (Codex). Playwright Interactive foi instalado em `.agents/skills/playwright-interactive/`; as duas skills foram lidas durante a implementação.
- QA usou Playwright 1.66.0 como dependência de desenvolvimento, Chromium e Lighthouse 13.8.0. A medição mobile do build local marcou 100 no laboratório, com FCP/LCP 0,8 s, TBT 10 ms e CLS 0; isso não representa Core Web Vitals de campo.
- A matriz, capturas e evidências dos comandos estão em `docs/qa/`. Impeccable deve ser carregado pelo Antigravity durante sua revisão.
