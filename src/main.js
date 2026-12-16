const root = document.documentElement;
const story = document.querySelector('.scroll-story');
const stage = document.querySelector('.scroll-stage');
const productStage = document.querySelector('.product-stage');
const productCanvas = document.querySelector('#product-canvas');
const panels = [...document.querySelectorAll('[data-panel]')];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobilePreference = window.matchMedia('(max-width: 760px), (pointer: coarse)');
const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
const lowPerformance = Number(navigator.hardwareConcurrency || 8) <= 4;
const simplified = mobilePreference.matches || Boolean(connection?.saveData) || lowPerformance;

root.classList.remove('no-js');
root.classList.add('is-enhanced');
if (simplified) root.classList.add('simple-mode');

let reduced = motionPreference.matches;
let visible = true;
let pageVisible = !document.hidden;
let frameRequested = false;
let latestProgress = 0;
let product3d = null;

import('./product-3d.js').then(({ createAcaiProduct }) => createAcaiProduct(productCanvas)).then(model => {
  product3d = model;
  product3d.progress(reduced ? 0 : latestProgress);
}).catch(() => {
  productStage.classList.add('has-error');
  productStage.querySelector('.product-fallback').hidden = false;
});

const clamp01 = value => Math.min(1, Math.max(0, value));
const smooth = (from, to, value) => {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;
const unit = (from, to, progress) => smooth(from, to, progress);

function setReducedMode() {
  reduced = motionPreference.matches;
  root.classList.toggle('reduced-motion', reduced);
  if (reduced) {
    root.classList.remove('is-enhanced');
    panels.forEach(panel => {
      panel.classList.remove('is-current');
      panel.removeAttribute('aria-hidden');
      panel.inert = false;
    });
    renderStaticFrame();
  } else {
    root.classList.add('is-enhanced');
    requestRender();
  }
}

function renderStaticFrame() {
  latestProgress = 0;
  product3d?.progress(0);
  stage.style.setProperty('--curtain-y', '100%');
  stage.style.setProperty('--scene-opacity', '1');
}

function updatePanel(progress) {
  const ranges = {
    intro: { start: 0, enter: 0, exit: 0.12, end: 0.14 },
    label: { start: 0.14, enter: 0.17, exit: 0.32, end: 0.36 },
    texture: { start: 0.36, enter: 0.40, exit: 0.51, end: 0.56 },
    pour: { start: 0.52, enter: 0.58, exit: 0.84, end: 0.88 },
  };
  panels.forEach(panel => {
    const range = ranges[panel.dataset.panel];
    const enter = range.start === 0 ? 1 : smooth(range.start, range.enter, progress);
    const exit = 1 - smooth(range.exit, range.end, progress);
    const opacity = Math.min(enter, exit);
    const offsetY = 14 * (1 - enter) - 10 * (1 - exit);
    panel.style.setProperty('--panel-opacity', String(opacity));
    panel.style.setProperty('--panel-y', `${offsetY}px`);
    const available = opacity > 0.06;
    panel.classList.toggle('is-current', opacity > 0.72);
    panel.setAttribute('aria-hidden', String(!available));
    panel.inert = !available;
  });
}

function render(progress) {
  const p = clamp01(progress);
  latestProgress = p;
  if (reduced) return;
  const curtainY = p < 0.84
    ? 100
    : p < 0.92
      ? mix(100, 0, unit(0.84, 0.92, p))
      : mix(0, -100, unit(0.92, 1, p));
  product3d?.progress(p);
  stage.style.setProperty('--curtain-y', `${curtainY}%`);
  stage.style.setProperty('--scene-opacity', '1');
  updatePanel(p);
}

function readProgress() {
  frameRequested = false;
  if (!visible || !pageVisible || reduced) return;
  const bounds = story.getBoundingClientRect();
  const scrollable = Math.max(1, story.offsetHeight - window.innerHeight);
  render(clamp01(-bounds.top / scrollable));
}

function requestRender() {
  if (frameRequested || !visible || !pageVisible || reduced) return;
  frameRequested = true;
  window.requestAnimationFrame(readProgress);
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible) requestRender();
  }, { rootMargin: '100px 0px' });
  observer.observe(story);
}

window.addEventListener('scroll', requestRender, { passive: true });
window.addEventListener('resize', requestRender, { passive: true });
document.addEventListener('visibilitychange', () => {
  pageVisible = !document.hidden;
  if (pageVisible) requestRender();
});
motionPreference.addEventListener?.('change', setReducedMode);
mobilePreference.addEventListener?.('change', () => {
  root.classList.toggle('simple-mode', mobilePreference.matches || Boolean(connection?.saveData) || lowPerformance);
  requestRender();
});

const configuredOrder = import.meta.env.VITE_ORDER_URL?.trim();
let orderUrl = '';
if (configuredOrder) {
  try {
    const parsedOrder = new URL(configuredOrder, window.location.origin);
    if (['https:', 'http:'].includes(parsedOrder.protocol)) orderUrl = parsedOrder.href;
  } catch {
    orderUrl = '';
  }
}
const orderStatus = document.querySelector('#order-status');
const orderStatusCopy = orderStatus.querySelector('.order-feedback-copy');
const dismissOrderStatus = () => { orderStatus.hidden = true; };
orderStatus.querySelector('.order-feedback-close').addEventListener('click', dismissOrderStatus);
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !orderStatus.hidden) dismissOrderStatus(); });
document.querySelector('.text-link').addEventListener('click', event => {
  event.preventDefault();
  const target = document.querySelector('#textura');
  const targetProgress = 0.405;
  const top = story.getBoundingClientRect().top + window.scrollY + (story.offsetHeight - window.innerHeight) * targetProgress;
  history.replaceState(null, '', '#textura');
  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
});
document.querySelectorAll('[data-order-request]').forEach(button => {
  button.addEventListener('click', () => {
    if (orderUrl) {
      window.location.assign(orderUrl);
      return;
    }
    orderStatusCopy.textContent = 'Canal de pedidos ainda não configurado. A equipe precisa definir o link oficial antes da publicação.';
    orderStatus.hidden = false;
  });
});

setReducedMode();
if (!reduced) requestRender();
