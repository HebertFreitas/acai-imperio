/* =========================================================================
   Tropical Superfoods · site.js
   Lenis (rolagem suave) + GSAP/ScrollTrigger + interações da página
   + orquestra o pote 3D (js/pote.js, carregado sob demanda).

   Princípios:
   - O HTML já vem completo e visível. Todo estado escondido nasce aqui.
     Se o GSAP não carregar, a gente sai cedo e a página fica como está.
   - Entrada usa sempre expo.out; o que é preso à rolagem usa ease 'none'.
   - fromTo + immediateRender:false onde o mesmo elemento entra e sai,
     pra rolar de volta não "gravar" um valor do meio (armadilha conhecida).
   ========================================================================= */

const raiz = document.documentElement;
// avisa a rede de segurança do <head> que o script chegou (senão ela desliga a coreografia em 8 s)
window.__siteRodou = true;
const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const { gsap, ScrollTrigger } = window;

function iniciar() {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'expo.out', duration: 1.3 });

  if (movimentoReduzido) {
    // Nada de rolagem suave nem coreografia: hero vira 4 telas normais com a foto reserva
    raiz.classList.add('sem-pote');
    iniciarCabecalho();
    iniciarFlutuantes();
    return;
  }

  raiz.classList.add('coreografia');

  const lenis = iniciarLenis();
  iniciarAncoras(lenis);
  iniciarCabecalho();
  iniciarFlutuantes();
  const hero = iniciarHero();
  if (lenis) {
    // Ordem importa: primeiro a entrada do título termina (se for um pulo longe), depois o
    // ScrollTrigger desenha o quadro. Ao contrário, a saída da tela 1 rodava com a entrada pela metade.
    if (hero) lenis.on('scroll', hero.aoRolar);
    lenis.on('scroll', ScrollTrigger.update);
  }
  // ?debug na URL expõe o estado pra conferência automática (prints com a aba escondida)
  if (new URLSearchParams(window.location.search).has('debug')) window.__imperio = { lenis, estadoPote };
  iniciarTextos();
  iniciarMovimentos(lenis);
  if (hero) carregarPote(hero.el);

  // Fonte web e redimensionamento mudam a largura das letras: a textura se realinha a cada remedida
  ScrollTrigger.addEventListener('refresh', () => {
    document.querySelectorAll('.titulo-textura.dividido').forEach(alinharTextura);
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------------------------------------------------------------------------
   Rolagem suave
   --------------------------------------------------------------------------- */
function iniciarLenis() {
  if (!window.Lenis) return null;
  const lenis = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  // (o lenis.on('scroll', ScrollTrigger.update) é ligado no iniciar(), depois do hero: ver lá)
  // O relógio do GSAP move o Lenis: um loop só, sem briga de frame
  gsap.ticker.add((tempo) => lenis.raf(tempo * 1000));
  return lenis;
}

function iniciarAncoras(lenis) {
  const cabecalho = document.querySelector('[data-cabecalho]');
  document.addEventListener('click', (evento) => {
    const link = evento.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    if (id.length < 2) return; // "#" sozinho quebraria o querySelector
    const alvo = document.getElementById(id.slice(1));
    if (!alvo) return;
    evento.preventDefault();

    // Seção inteira encosta no topo (o cabeçalho some ao descer, e as seções já têm respiro em cima).
    // Qualquer outro alvo desconta a altura do cabeçalho: o lenis ignora scroll-margin-top.
    const offset = alvo.matches('section, footer') ? 0 : -cabecalho.offsetHeight;
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : alvo, { offset, duration: 1.6 });
    else alvo.scrollIntoView({ behavior: 'smooth' });

    // Leva o foco junto, pra quem navega por teclado continuar dali
    if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
    alvo.focus({ preventScroll: true });
    history.replaceState(null, '', id);
  });
}

/* ---------------------------------------------------------------------------
   Cabeçalho: some ao descer, volta ao subir; inverte as cores sobre seção clara
   --------------------------------------------------------------------------- */
function iniciarCabecalho() {
  const cabecalho = document.querySelector('[data-cabecalho]');
  if (!cabecalho) return;

  if (!movimentoReduzido) {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const descendo = self.direction === 1 && self.scroll() > 160;
        cabecalho.classList.toggle('cabecalho--escondido', descendo);
      },
    });
    // Quem navega por teclado nunca fica com o menu escondido
    cabecalho.addEventListener('focusin', () => cabecalho.classList.remove('cabecalho--escondido'));
  }

  // Conjunto de seções claras ativas: entrar numa e sair de outra no mesmo frame não pisca
  const ativas = new Set();
  document.querySelectorAll('[data-tema="claro"]').forEach((secao) => {
    ScrollTrigger.create({
      trigger: secao,
      start: 'top 60px',
      end: 'bottom 60px',
      onToggle: (self) => {
        if (self.isActive) ativas.add(secao);
        else ativas.delete(secao);
        cabecalho.classList.toggle('cabecalho--claro', ativas.size > 0);
      },
    });
  });
}

/* ---------------------------------------------------------------------------
   Botões flutuantes (pedido / unidades)
   --------------------------------------------------------------------------- */
function iniciarFlutuantes() {
  const flutuantes = document.querySelector('.flutuantes');
  if (!flutuantes) return;

  // Da seção de contato pra baixo eles saem; no rodapé eles cobriam a marca
  // gigante e os links. Só entrar/voltar: o contato e o rodapé são o fim da página, não tem "depois".
  ScrollTrigger.create({
    trigger: '.rodape',
    start: 'top 85%',
    onEnter: () => flutuantes.classList.add('flutuantes--fora'),
    onLeaveBack: () => flutuantes.classList.remove('flutuantes--fora'),
  });

  // Na história, o texto dos cartões da coluna da direita passa exatamente pela faixa dos botões (canto
  // de baixo à direita) e em 1280 eles cobriam o título do cartão 02. Enquanto um desses textos está
  // nessa faixa, os botões saem; o texto passou, eles voltam. Só no layout de 2 colunas.
  const cobrindo = new Set();
  gsap.matchMedia().add('(min-width: 901px)', () => {
    document.querySelectorAll('.marco:nth-child(even) .marco__texto').forEach((texto) => {
      ScrollTrigger.create({
        trigger: texto,
        start: 'top bottom-=40px',   // o número do cartão (26 px abaixo do topo) chega nos botões...
        end: 'bottom bottom-=110px', // ...até sair por cima deles (72 px + 26 px do chão + folga)
        onToggle: (self) => {
          if (self.isActive) cobrindo.add(texto);
          else cobrindo.delete(texto);
          flutuantes.classList.toggle('flutuantes--licenca', cobrindo.size > 0);
        },
      });
    });
    return () => { cobrindo.clear(); flutuantes.classList.remove('flutuantes--licenca'); };
  });

  // Sobre seção clara o "Order" inverte (amarelo sobre amarelo sumia). A linha de referência é a
  // altura dos botões (rodapé da tela), não a do cabeçalho.
  const ativas = new Set();
  document.querySelectorAll('[data-tema="claro"]').forEach((secao) => {
    ScrollTrigger.create({
      trigger: secao,
      start: 'top bottom-=62px',
      end: 'bottom bottom-=62px',
      onToggle: (self) => {
        if (self.isActive) ativas.add(secao);
        else ativas.delete(secao);
        flutuantes.classList.toggle('flutuantes--claro', ativas.size > 0);
      },
    });
  });
}

/* ---------------------------------------------------------------------------
   Quebra de texto (sem dependência): palavras e, se pedido, letras.
   Mantém <br> e spans de destaque; acento fica junto da letra (Intl.Segmenter).
   Leitor de tela lê a frase inteira numa cópia invisível; os pedaços ficam aria-hidden.
   --------------------------------------------------------------------------- */
const segmentador = typeof Intl !== 'undefined' && Intl.Segmenter
  ? new Intl.Segmenter('en', { granularity: 'grapheme' })
  : null;
const grafemas = (texto) => (segmentador ? Array.from(segmentador.segment(texto), (s) => s.segment) : Array.from(texto));

function dividir(el, porLetra = false) {
  if (el._divisao) return el._divisao;
  const palavras = [];
  const letras = [];
  // acender só mexe na opacidade: não precisa de máscara cortando
  const mascarar = !('acende' in el.dataset);
  const leitura = el.textContent.replace(/\s+/g, ' ').trim();

  const percorrer = (origem, destino) => {
    origem.childNodes.forEach((no) => {
      if (no.nodeType === Node.TEXT_NODE) {
        no.textContent.split(/(\s+)/).forEach((parte) => {
          if (!parte) return;
          if (/^\s+$/.test(parte)) { destino.append(' '); return; }
          const palavra = document.createElement('span');
          palavra.className = 'palavra';
          if (porLetra) {
            grafemas(parte).forEach((g) => {
              const letra = document.createElement('span');
              letra.className = 'letra';
              letra.textContent = g;
              palavra.append(letra);
              letras.push(letra);
            });
          } else {
            palavra.textContent = parte;
          }
          palavras.push(palavra);
          if (mascarar) {
            const mascara = document.createElement('span');
            mascara.className = 'mascara';
            mascara.append(palavra);
            destino.append(mascara);
          } else {
            destino.append(palavra);
          }
        });
      } else if (no.nodeType === Node.ELEMENT_NODE) {
        if (no.tagName === 'BR') { destino.append(document.createElement('br')); return; }
        const copia = no.cloneNode(false);
        destino.append(copia);
        percorrer(no, copia);
      }
    });
  };

  const visual = document.createElement('span');
  visual.className = 'split';
  visual.setAttribute('aria-hidden', 'true');
  percorrer(el, visual);

  const leitor = document.createElement('span');
  leitor.className = 'sr-only';
  leitor.textContent = leitura;

  el.replaceChildren(leitor, visual);
  el.classList.add('dividido');
  el._divisao = { palavras, letras };
  return el._divisao;
}

// Textura dentro da letra: cada letra recebe o fundo deslocado pra mata parecer contínua
function alinharTextura(titulo) {
  titulo.querySelectorAll('.letra').forEach((letra) => {
    // offsetLeft/Top ignoram transform: mede a posição de descanso, não a do meio da animação
    let x = 0;
    let y = 0;
    let no = letra;
    while (no && no !== titulo.offsetParent) {
      x += no.offsetLeft;
      y += no.offsetTop;
      no = no.offsetParent;
    }
    letra.style.backgroundPosition = `${-(x - titulo.offsetLeft)}px ${-(y - titulo.offsetTop)}px`;
  });
}

/* ---------------------------------------------------------------------------
   HERO: 4 telas em camadas, coreografadas pelo progresso p (0..1) do hero.
   O caminho na tela segue o do pote (ROTEIRO do pote.js):
     p 0–.15 centro · .25–.42 direita (x +.45) · .50–.665 centro · .77–1 direita (x +.40)
   --------------------------------------------------------------------------- */
const estadoPote = { pote: null, gatilhoHero: null };

function iniciarHero() {
  const hero = document.querySelector('.hero');
  if (!hero) return null;
  const q = (s) => hero.querySelector(s);
  const qa = (s) => [...hero.querySelectorAll(s)];
  const vh = () => window.innerHeight;
  const vw = () => window.innerWidth;

  const tela1 = q('.tela--1 .tela__conteudo');
  const tela2 = q('.tela--2');
  const tela3 = q('.tela--3');
  const tela4 = q('.tela--4');

  // ---- Entrada da primeira tela (toca uma vez, ao abrir) ----
  // O wordmark raster é uma unidade: entra e sai inteiro, com o mesmo tempo da chamada tipográfica.
  const wordmark = q('.hero__amazonia');
  const intro = gsap.timeline({ delay: 0.15, paused: true, defaults: { ease: 'expo.out', duration: 1.6 } });
  intro
    .fromTo(wordmark, { y: 28, autoAlpha: 0, scale: 0.97 }, { y: 0, autoAlpha: 1, scale: 1 }, 0)
    .fromTo(q('.rota__linha'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 2.2 }, 0.55)
    .fromTo(qa('.rota__ponta'), { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, stagger: 0.12 }, 0.5)
    .fromTo(qa('.hero__chamada, .hero__rolar'), { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, stagger: 0.12 }, 0.85);
  // Só anima se a tela 1 ainda não apareceu (o <head> segura ela por no máx. 1,8 s, ver index.html) e a
  // página abriu no topo. Chegou tarde, recarregou no meio ou veio por link com #: fica parada, inteira.
  const animarEntrada = raiz.classList.contains('intro-espera') && window.scrollY < 2 && !window.location.hash;
  raiz.classList.remove('intro-espera'); // daqui em diante quem esconde é o GSAP (estado inicial do fromTo)
  if (animarEntrada) {
    // Espera a fonte do título: em 4G a Bricolage chegava no meio da entrada e o título "pulava" de
    // largura. O teto de 1,8 s conta da abertura da página (não de agora), pra não somar com o
    // tempo que o próprio site.js levou pra chegar.
    const fonteTitulo = document.fonts?.load ? document.fonts.load('800 100px "Bricolage Grotesque"') : Promise.resolve();
    const teto = new Promise((pronto) => setTimeout(pronto, Math.max(0, 1800 - performance.now())));
    Promise.race([fonteTitulo, teto])
      .catch(() => {})
      .then(() => { if (intro.progress() < 1) intro.play(); });
  } else {
    intro.progress(1);
  }
  // Pulo pra longe (menu, link) com a entrada no meio: ela termina na hora, pra quem voltar ao topo
  // achar o título inteiro. Rolagem curta não corta a entrada: ela segue até o fim sozinha.
  const terminarIntro = () => { if (intro.progress() < 1) intro.progress(1); };

  // ---- Linha do tempo presa à rolagem do hero ----
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        // reserva pra rolagem sem o Lenis (barra de rolagem, teclado): já passou do começo da saída
        if (self.progress > 0.06) terminarIntro();
        estadoPote.pote?.progresso(self.progress);
      },
    },
  });
  tl.set({}, {}, 1); // duração exata 1: posição na linha do tempo = p
  estadoPote.gatilhoHero = tl.scrollTrigger;
  // Com o Lenis: olha pro DESTINO da rolagem (não pra posição atual), então um clique no menu termina a
  // entrada antes do primeiro quadro da viagem. O iniciar() registra isto antes do ScrollTrigger.update.
  const aoRolar = (lenis) => {
    const st = tl.scrollTrigger;
    if (lenis.targetScroll > st.start + 0.06 * (st.end - st.start)) terminarIntro();
  };

  // Quem segue o pote: a foto reserva (sem WebGL) e o brilho lavanda atrás dele.
  // Mesmas chaves do pote.js (x, y normalizados: −1..1, y pra cima), pra tudo andar junto:
  // CAMINHO_X = ROTEIRO.x; CAMINHO_Y = [p, ROTEIRO.y, RETRATO.y]. Mudou lá, muda aqui.
  const seguidores = [q('.pote-reserva'), q('.hero__brilho')];
  const CAMINHO_X = [[0, 0], [0.15, 0], [0.25, 0.45], [0.42, 0.45], [0.5, 0], [0.665, 0], [0.77, 0.4], [1, 0.4]];
  const CAMINHO_Y = [[0, -0.13, 0.03], [0.15, -0.13, 0.03], [0.25, -0.02, 0.48], [0.42, -0.02, 0.48],
    [0.5, -0.05, 0.21], [0.665, -0.05, 0.21], [0.77, 0.12, -0.42], [1, 0.12, -0.42]];
  // Celular em pé: o pote não vai pros lados e procura outra altura (pote.js, RETRATO); o brilho vai junto.
  // Mesma rampa do pote.js: 1 a partir da proporção 0.95, 0 abaixo de 0.70.
  const fatorLado = () => {
    const t = Math.min(1, Math.max(0, (vw() / vh() - 0.7) / 0.25));
    return t * t * (3 - 2 * t);
  };
  const seguir = (chaves, prop, paraPx) => {
    for (let i = 0; i < chaves.length - 1; i++) {
      const de = chaves[i];
      const para = chaves[i + 1];
      // trecho parado é pulado, menos o primeiro: é ele que põe o seguidor no lugar certo antes da
      // 1ª rolagem (no celular em pé a abertura não fica na altura do CSS)
      if (i > 0 && de.every((v, j) => j === 0 || v === para[j])) continue;
      tl.fromTo(seguidores, { [prop]: () => paraPx(de) }, {
        [prop]: () => paraPx(para), duration: para[0] - de[0], ease: 'sine.inOut', immediateRender: i === 0,
      }, de[0]);
    }
  };
  seguir(CAMINHO_X, 'x', ([, v]) => (v * fatorLado() * vw()) / 2);
  // o CSS já posiciona os dois no y −0.13 da abertura no desktop; aqui só o deslocamento a partir dele
  seguir(CAMINHO_Y, 'y', ([, deitado, retrato]) => {
    const f = fatorLado();
    return (-(deitado * f + retrato * (1 - f) + 0.13) * vh()) / 2;
  });

  // Folhagem sobe devagar: profundidade sem custo
  tl.fromTo(q('.hero__folhas'), { y: 0 }, { y: () => -vh() * 0.3, duration: 1 }, 0);

  // Tela 1 sai pra cima enquanto o pote começa a ir pra direita. As letras saem pela mesma máscara
  // por onde entraram e o resto some rápido: fade longo deixava o amarelo cáqui e o creme cinza
  // sobre o índigo, um quadro sujo a cada troca de tela.
  // (palavras e caixas, não as letras da entrada: ver o comentário da entrada)
  tl.fromTo(tela1, { y: 0 }, { y: () => -vh() * 0.28, duration: 0.1, immediateRender: false }, 0.06);
  tl.fromTo(wordmark, { yPercent: 0, autoAlpha: 1 }, { yPercent: -118, autoAlpha: 0, duration: 0.06, immediateRender: false }, 0.06);
  tl.fromTo(qa('.hero__rota, .hero__rodape'), { autoAlpha: 1, y: 0 }, {
    autoAlpha: 0, y: -40, duration: 0.025, immediateRender: false,
  }, 0.06);

  // Tela 2 (pote à direita, .25–.42): entra, as palavras acendem uma a uma, sai
  const acesas = qa('.tela--2 [data-acende]').flatMap((el) => dividir(el).palavras);
  tl.fromTo(tela2, { autoAlpha: 0, y: () => vh() * 0.22 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.17);
  tl.fromTo(acesas, { opacity: 0.16 }, {
    opacity: 1, duration: 0.03, stagger: (0.39 - 0.23 - 0.03) / Math.max(1, acesas.length - 1),
  }, 0.23);
  // sai subindo; a opacidade cai bem mais rápido que o movimento (menos quadro meio apagado)
  tl.fromTo(tela2, { y: 0 }, { y: () => -vh() * 0.22, duration: 0.045, immediateRender: false }, 0.405);
  tl.fromTo(tela2, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.02, immediateRender: false }, 0.405);

  // Tela 3 (pote no centro, .50–.665): letras texturizadas sobem, texto aparece, ícones entram girando
  const titulo3 = q('.titulo-textura');
  const letras3 = dividir(titulo3, true).letras;
  alinharTextura(titulo3);
  const itens3 = qa('.icone-circulo');
  const discos3 = qa('.icone-circulo__disco');
  // As letras só sobem depois que o pote termina de passar de ponta-cabeça por cima delas (pote.js,
  // tomba .45–.525): começando em .455, o título nascia escondido atrás do pote e ninguém via a entrada.
  // Subida mais curta e mais junta pra ainda sobrar um respiro com a palavra inteira antes da saída.
  tl.fromTo(tela3, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.015 }, 0.48);
  tl.fromTo(letras3, { yPercent: 118 }, { yPercent: 0, duration: 0.035, stagger: 0.0015 }, 0.495);
  tl.fromTo(qa('.tela3__rotulo, .tela3__texto'), { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.04, stagger: 0.012 }, 0.49);
  tl.fromTo(itens3, { x: -250, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.05, stagger: 0.012 }, 0.5);
  tl.fromTo(discos3, { rotation: 50 }, { rotation: 0, duration: 0.05, stagger: 0.012 }, 0.5);
  // Sai ANTES da tampa saltar (pote.js: TAMPA_INI .595): letras voltam pela máscara, o resto some rápido.
  // A tampa voando por cima do título e dos ícones era bagunça, não drama: o palco fica limpo pra ela.
  tl.fromTo(letras3, { yPercent: 0 }, { yPercent: -118, duration: 0.024, stagger: 0.001, immediateRender: false }, 0.585);
  tl.fromTo(qa('.tela3__rotulo, .tela3__texto, .icone-circulo'), { autoAlpha: 1 }, {
    autoAlpha: 0, duration: 0.018, immediateRender: false,
  }, 0.585);
  tl.fromTo(tela3, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.01, immediateRender: false }, 0.65);

  // Tela 4 (pote à direita derramando, .77–1): fica presa até o fim do hero
  const palavras4 = dividir(q('.tela--4 [data-split]')).palavras;
  tl.fromTo(tela4, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.015 }, 0.7);
  tl.fromTo(palavras4, { yPercent: 118 }, { yPercent: 0, duration: 0.05, stagger: 0.009 }, 0.705);
  tl.fromTo(qa('.tela--4 .rotulo, .tela4__texto, .tela--4 .botao'), { autoAlpha: 0, y: 40 }, {
    autoAlpha: 1, y: 0, duration: 0.05, stagger: 0.012,
  }, 0.735);

  // estados iniciais aplicados: libera as telas que o CSS segurava desde o <head>
  raiz.classList.add('hero-pronto');
  return { el: hero, aoRolar };
}

/* ---------------------------------------------------------------------------
   Pote 3D: import dinâmico. Qualquer falha (sem WebGL, CDN, arquivo faltando)
   cai na foto reserva, e a página continua inteira.
   --------------------------------------------------------------------------- */
async function carregarPote(hero) {
  // o canvas mora fora do hero (depois do <main>) pra poder passar por cima da história
  const canvas = document.querySelector('.pote-palco');
  const historia = document.getElementById('story');
  if (!canvas) return;

  let desistiu = false;
  let relogio = 0;
  const limite = new Promise((_, rejeita) => {
    relogio = setTimeout(() => { desistiu = true; rejeita(new Error('o pote demorou demais pra carregar')); }, 25000);
  });
  limite.catch(() => {}); // perder a corrida não é erro: evita aviso de promessa rejeitada solta

  let pote;
  try {
    // ?sem-pote na URL simula aparelho sem WebGL (pra conferir a reserva sem desligar nada)
    if (new URLSearchParams(window.location.search).has('sem-pote')) throw new Error('reserva forçada pela URL');
    const carregando = import('./pote.js').then((modulo) => modulo.criarPote({ canvas, pasta: 'midia/pote/' }));
    // se chegar depois do tempo limite, libera a GPU em vez de deixar um pote órfão rodando
    carregando.then((p) => { if (desistiu) p?.destruir?.(); }, () => {});
    pote = await Promise.race([carregando, limite]);
    clearTimeout(relogio);
    if (!pote || typeof pote.progresso !== 'function') throw new Error('pote.js sem a API esperada');
  } catch (erro) {
    clearTimeout(relogio);
    console.warn('[pote] usando a imagem reserva:', erro?.message || erro);
    raiz.classList.add('sem-pote');
    return;
  }

  // a coreografia pode ter sido desligada por erro enquanto o pote carregava
  if (!raiz.classList.contains('coreografia')) { pote.destruir?.(); return; }
  estadoPote.pote = pote;
  pote.progresso(estadoPote.gatilhoHero ? estadoPote.gatilhoHero.progress : 0);
  raiz.classList.add('pote-ok');

  // Saída: na entrada da história o pote encolhe e some; depois o canvas sai do caminho
  const saida = ScrollTrigger.create({
    trigger: historia,
    start: 'top bottom',
    end: 'top 25%',
    scrub: true,
    onUpdate: (self) => {
      pote.saida?.(self.progress);
      canvas.classList.toggle('pote-palco--fora', self.progress >= 0.999);
    },
  });
  pote.saida?.(saida.progress);
  canvas.classList.toggle('pote-palco--fora', saida.progress >= 0.999);

  // Só renderiza enquanto o hero (ou a saída) está na tela e a aba está visível
  let visivel = true;
  const atualizarPausa = () => pote.pausar?.(document.hidden || !visivel);
  const janela = ScrollTrigger.create({
    trigger: hero,
    start: 'top bottom',
    endTrigger: historia,
    end: 'top 25%',
    onToggle: (self) => { visivel = self.isActive; atualizarPausa(); },
  });
  visivel = janela.isActive;
  atualizarPausa();
  document.addEventListener('visibilitychange', atualizarPausa);

  // Mouse inclina o pote de leve. y positivo = em cima (mesma convenção do caminho do pote)
  let px = 0;
  let py = 0;
  let agendado = false;
  window.addEventListener('pointermove', (e) => {
    px = (e.clientX / window.innerWidth) * 2 - 1;
    py = -((e.clientY / window.innerHeight) * 2 - 1);
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => { agendado = false; pote.ponteiro?.(px, py); });
  }, { passive: true });
}

/* ---------------------------------------------------------------------------
   Textos: data-split (sobe por trás da máscara), data-acende (acende no scrub),
   data-revela (sobe e aparece). O hero cuida dos dele na própria linha do tempo.
   --------------------------------------------------------------------------- */
const foraDoHero = (seletor) => [...document.querySelectorAll(seletor)].filter((el) => !el.closest('.hero'));

function iniciarTextos() {
  foraDoHero('[data-split]').forEach((el) => {
    const porLetra = el.dataset.split === 'letras';
    const { palavras, letras } = dividir(el, porLetra);
    gsap.fromTo(porLetra ? letras : palavras, { yPercent: 118 }, {
      yPercent: 0,
      duration: 1.5,
      stagger: porLetra ? 0.022 : 0.075,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  foraDoHero('[data-acende]').forEach((el) => {
    const { palavras } = dividir(el);
    gsap.fromTo(palavras, { opacity: 0.16 }, {
      opacity: 1,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true },
    });
  });

  // Só opacidade (não autoAlpha): com visibility:hidden o bloco sumia da árvore de acessibilidade e da
  // ordem do Tab até ser rolado na tela. Leitor de tela não ouvia os produtos, e o Tab pulava o
  // "Talk to our team".
  const revelar = foraDoHero('[data-revela]');
  gsap.set(revelar, { opacity: 0, y: 56 });
  // Em lote: o que entra junto na tela entra em cascata
  ScrollTrigger.batch(revelar, {
    start: 'top 92%',
    once: true,
    onEnter: (lote) => gsap.to(lote, { opacity: 1, y: 0, duration: 1.4, stagger: 0.1, overwrite: true }),
  });
  // Quem chega pelo teclado vê o bloco na hora em que o foco cai nele
  document.addEventListener('focusin', (evento) => {
    const bloco = evento.target.closest?.('[data-revela]');
    if (bloco && !bloco.closest('.hero')) gsap.to(bloco, { opacity: 1, y: 0, duration: 0.4, overwrite: true });
  });
}

/* ---------------------------------------------------------------------------
   Movimentos genéricos marcados no HTML
   --------------------------------------------------------------------------- */
function iniciarMovimentos(lenis) {
  // data-inclina="8": gira N° → 0 e escala .9 → 1 conforme entra
  document.querySelectorAll('[data-inclina]').forEach((el) => {
    const graus = parseFloat(el.dataset.inclina) || 8;
    gsap.fromTo(el, { rotation: graus, scale: 0.9 }, {
      rotation: 0, scale: 1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: true },
    });
  });

  // data-parallax="10": a imagem desliza N% dentro da moldura (escala o suficiente pra nunca mostrar borda)
  document.querySelectorAll('[data-parallax]').forEach((img) => {
    const n = parseFloat(img.dataset.parallax) || 10;
    gsap.set(img, { scale: 1 + (2 * n) / 100 + 0.02 });
    gsap.fromTo(img, { yPercent: -n }, {
      yPercent: n, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // data-desliza-x="50": bloco entra de N% → 0 na horizontal junto com a seção
  document.querySelectorAll('[data-desliza-x]').forEach((el) => {
    const n = parseFloat(el.dataset.deslizaX) || 50;
    gsap.fromTo(el, { xPercent: n }, {
      xPercent: 0, ease: 'none',
      scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'top 10%', scrub: true },
    });
  });

  // data-escorre: as gotas de purê crescem da borda da história junto com a saída do pote
  // (termina junto com o pote.saida do carregarPote). Começa um pouco depois dele e nasce transparente:
  // no fim do hero a borda amarela já aparece embaixo, e as gotas achatadas em 7% viravam pontinhos
  // roxos, uma emenda suja bem onde a pessoa para de rolar.
  document.querySelectorAll('[data-escorre]').forEach((el) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: el.parentElement, start: 'top 90%', end: 'top 25%', scrub: true },
    })
      .fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0)
      .fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0);
  });

  const qualidadeVideo = document.querySelector('.qualidade__moldura video');
  const qualidadeSom = document.querySelector('.qualidade__som');
  if (qualidadeVideo && qualidadeSom) {
    const alternarSom = () => {
      qualidadeVideo.muted = !qualidadeVideo.muted;
      if (!qualidadeVideo.muted) {
        qualidadeVideo.volume = 1;
        qualidadeVideo.play?.().catch(() => {});
      }
      const ativo = !qualidadeVideo.muted;
      qualidadeSom.setAttribute('aria-pressed', String(ativo));
      qualidadeSom.setAttribute('aria-label', ativo ? 'Silenciar vídeo' : 'Ativar som do vídeo');
      const texto = qualidadeSom.querySelector('span');
      if (texto) texto.textContent = ativo ? 'Som ativo' : 'Ativar som';
    };
    qualidadeSom.addEventListener('click', alternarSom);
    qualidadeVideo.addEventListener('click', alternarSom);
  }

  const pedidosTabs = document.querySelectorAll('.pedidos__tab');
  const pedidosPaineis = document.querySelectorAll('.pedidos__lista[data-painel]');
  if (pedidosTabs.length && pedidosPaineis.length) {
    pedidosTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const unidade = tab.dataset.unidade;
        pedidosTabs.forEach((btn) => btn.setAttribute('aria-selected', String(btn === tab)));
        pedidosPaineis.forEach((painel) => {
          painel.hidden = painel.dataset.painel !== unidade;
        });
      });
    });
  }

  const trilhoAvaliacoes = document.querySelector('.avaliacoes__trilho');
  const btnPrevAvaliacao = document.querySelector('.avaliacoes__seta--prev');
  const btnNextAvaliacao = document.querySelector('.avaliacoes__seta--next');
  if (trilhoAvaliacoes && btnPrevAvaliacao && btnNextAvaliacao) {
    const passo = () => Math.min(trilhoAvaliacoes.clientWidth * 0.78, 452);
    btnPrevAvaliacao.addEventListener('click', () => trilhoAvaliacoes.scrollBy({ left: -passo(), behavior: 'smooth' }));
    btnNextAvaliacao.addEventListener('click', () => trilhoAvaliacoes.scrollBy({ left: passo(), behavior: 'smooth' }));
  }

  // Rota da cadeia fria nos pilares da qualidade: a linha pontilhada se desenha enquanto a seção entra
  const pilares = document.querySelector('.pilares');
  if (pilares) {
    gsap.fromTo(pilares, { '--rota': 0 }, {
      '--rota': 1, ease: 'none',
      scrollTrigger: { trigger: pilares, start: 'top 88%', end: 'top 45%', scrub: true },
    });
  }

  // data-voa="-400,17": etiqueta voa X px e gira R° enquanto o bloco sai da tela
  document.querySelectorAll('[data-voa]').forEach((el) => {
    const [x, r] = el.dataset.voa.split(',').map(parseFloat);
    gsap.fromTo(el, { x: 0, rotation: 0 }, {
      x, rotation: r || 0, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top 12%', end: 'bottom top', scrub: true },
    });
  });

  // data-anda: o caminhão do tucano vem pela estrada na direção de quem olha (a foto é de frente:
  // andar de lado fazia ele deslizar como um recorte de papelão). Longe = menor e mais alto, perto do
  // horizonte; motor ligado = tremidinha, que só roda com a seção na tela.
  const loops = [];
  document.querySelectorAll('[data-anda]').forEach((el) => {
    gsap.fromTo(el, { scale: 0.45, yPercent: -14, transformOrigin: '50% 100%' }, {
      scale: 1, yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom 70%', scrub: true },
    });
    loops.push([gsap.to(el.querySelector('img') || el, { y: -3, duration: 0.16, repeat: -1, yoyo: true, ease: 'sine.inOut' }), el]);
  });

  // Logo gigante do rodapé sobe de trás de uma máscara: o último quadro da página também se mexe
  const gigante = document.querySelector('.rodape__gigante img');
  if (gigante) {
    gsap.fromTo(gigante, { clipPath: 'inset(100% 0% 0% 0%)', yPercent: 12 }, {
      clipPath: 'inset(0% 0% 0% 0%)', yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: gigante.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: true },
    });
  }

  // data-abre: foto se abre de dentro pra fora (usado na fábrica nova)
  document.querySelectorAll('[data-abre]').forEach((el) => {
    const gatilho = { trigger: el, start: 'top 95%', end: 'center 55%', scrub: true };
    gsap.fromTo(el, { clipPath: 'inset(16% 20% 16% 20% round 48px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: gatilho,
    });
    const img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { ...gatilho } });
  });

  // data-conta="80": contador. Aceita data-de, data-prefixo, data-sufixo, data-casas, data-agrupar="nao"
  document.querySelectorAll('[data-conta]').forEach((el) => {
    const fim = parseFloat(el.dataset.conta);
    const inicio = parseFloat(el.dataset.de) || 0;
    const casas = parseInt(el.dataset.casas, 10) || 0;
    const formato = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: casas, maximumFractionDigits: casas, useGrouping: el.dataset.agrupar !== 'nao',
    });
    const prefixo = el.dataset.prefixo || '';
    const sufixo = el.dataset.sufixo || '';
    const valor = { v: inicio };
    // guarda o número de verdade: se algo quebrar no meio, a rede de segurança devolve ele (e não "0")
    el.dataset.final = el.textContent;
    const escrever = () => { el.textContent = prefixo + formato.format(valor.v) + sufixo; };
    el.style.fontVariantNumeric = 'tabular-nums';
    escrever();
    gsap.to(valor, {
      v: fim, duration: 2.4, onUpdate: escrever,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // data-gira: rotação contínua (selos). "balanca" = vai e volta, pra selo com fita.
  // data-faixa: letreiro corrido. Os dois aceleram com a velocidade da rolagem.
  const giratorios = [];
  document.querySelectorAll('[data-gira]').forEach((el) => {
    if (el.dataset.gira === 'balanca') {
      loops.push([gsap.fromTo(el, { rotation: -6 }, { rotation: 6, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }), el]);
      return;
    }
    const giro = gsap.to(el, {
      rotation: 360, duration: parseFloat(el.dataset.gira) || 18, ease: 'none', repeat: -1, transformOrigin: '50% 50%',
    });
    giratorios.push(giro);
    loops.push([giro, el]);
  });
  document.querySelectorAll('[data-faixa]').forEach((el) => {
    const faixa = gsap.to(el, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });
    giratorios.push(faixa);
    loops.push([faixa, el]);
  });

  // Loop infinito só roda com a seção dele na tela: fora dela é trabalho de quadro (e bateria) à toa
  loops.forEach(([anim, el]) => {
    const st = ScrollTrigger.create({
      trigger: el.closest('section, .faixa') || el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? anim.play() : anim.pause()),
    });
    if (!st.isActive) anim.pause();
  });

  if (lenis && giratorios.length) {
    let alvo = 1;
    let atual = 1;
    lenis.on('scroll', ({ velocity }) => { alvo = 1 + Math.min(Math.abs(velocity) * 0.35, 6); });
    gsap.ticker.add(() => {
      alvo += (1 - alvo) * 0.06; // volta sozinho ao normal quando a rolagem para
      atual += (alvo - atual) * 0.12;
      giratorios.forEach((anim) => anim.timeScale(atual));
    });
  }
}

/* ---------------------------------------------------------------------------
   Partida (no fim do arquivo: as constantes lá de cima já existem aqui)
   --------------------------------------------------------------------------- */
if (gsap && ScrollTrigger) {
  try {
    iniciar();
  } catch (erro) {
    // Rede de segurança: se algo quebrar no meio, desfaz a coreografia e devolve a página estática
    console.error('[site] animações desligadas por erro:', erro);
    ScrollTrigger.getAll().forEach((st) => st.kill());
    gsap.globalTimeline.clear();
    raiz.classList.remove('coreografia', 'pote-ok', 'intro-espera');
    raiz.classList.add('sem-pote');
    estadoPote.pote?.destruir?.();
    estadoPote.pote = null;
    document.querySelectorAll('[style]').forEach((el) => {
      if (el.closest('svg')) return;
      ['opacity', 'visibility', 'transform', 'clip-path', '--rota'].forEach((prop) => el.style.removeProperty(prop));
    });
    // contadores voltam ao valor final definido no HTML
    document.querySelectorAll('[data-conta]').forEach((el) => {
      if (el.dataset.final) el.textContent = el.dataset.final;
    });
    // a borda de purê é <svg>: o laço acima pula ela de propósito, aqui volta inteira
    document.querySelectorAll('[data-escorre]').forEach((el) => {
      el.style.removeProperty('transform');
      el.style.removeProperty('opacity');
    });
  }
} else {
  // Sem GSAP (CDN fora do ar): página estática, imagem no lugar do pote.
  // A coreografia nasce no <head>: sem GSAP ela tem que sair, senão o hero fica com as telas guardadas.
  raiz.classList.remove('coreografia', 'intro-espera');
  raiz.classList.add('sem-pote');
}
