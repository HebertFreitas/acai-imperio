const root = document.querySelector('[data-google-reviews]');

function safeHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

function addText(parent, tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = value;
  parent.append(node);
  return node;
}

function renderReview(container, review) {
  const card = document.createElement('article');
  card.className = 'review-card';
  const top = document.createElement('div');
  top.className = 'review-card__topo';

  const authorUrl = safeHttpsUrl(review.author?.uri);
  const author = authorUrl ? document.createElement('a') : document.createElement('span');
  author.className = 'review-card__autor';
  author.textContent = review.author?.displayName || 'Pessoa avaliadora no Google';
  if (authorUrl) {
    author.href = authorUrl;
    author.target = '_blank';
    author.rel = 'noopener noreferrer';
    author.setAttribute('aria-label', `${author.textContent}, perfil do Google, abre em nova aba`);
  }
  const photoUrl = safeHttpsUrl(review.author?.photoUri);
  if (photoUrl) {
    const photo = document.createElement('img');
    photo.className = 'review-card__foto';
    photo.src = photoUrl;
    photo.alt = `Foto de ${review.author?.displayName || 'pessoa avaliadora'}`;
    photo.width = 32;
    photo.height = 32;
    author.prepend(photo);
  }
  top.append(author);

  if (Number.isFinite(review.rating)) {
    const score = (Math.round(review.rating * 10) / 10).toLocaleString('pt-BR', { minimumFractionDigits: 1 });
    addText(top, 'span', 'review-card__nota', `★ ${score}/5`).setAttribute('aria-label', `Nota ${score} de 5`);
  }
  card.append(top);

  if (review.publishTime) {
    const date = new Date(review.publishTime);
    if (!Number.isNaN(date.valueOf())) addText(card, 'p', 'review-card__data', date.toLocaleDateString('pt-BR'));
  } else if (review.relativePublishTimeDescription) {
    addText(card, 'p', 'review-card__data', review.relativePublishTimeDescription);
  }
  if (review.text) addText(card, 'p', 'review-card__texto', review.text);

  const source = safeHttpsUrl(review.googleMapsUri);
  if (source) {
    const link = addText(card, 'a', 'review-card__origem', 'Ver avaliação original no Google');
    link.href = source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Ver avaliação original no Google, abre em nova aba');
  }
  container.append(card);
}

async function loadReviews() {
  if (!root) return;
  const groups = [...root.querySelectorAll('[data-place-id]')];
  try {
    const response = await fetch('/api/google-reviews', { headers: { accept: 'application/json' } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.code || 'reviews_unavailable');
    for (const group of groups) {
      const unit = data.units?.find((entry) => entry.key === group.dataset.placeId);
      const target = group.querySelector('[data-review-list]');
      target.replaceChildren();
      if (!unit?.reviews?.length) {
        addText(target, 'p', 'avaliacoes__estado', 'As avaliações desta unidade não estão disponíveis no momento.');
        continue;
      }
      unit.reviews.slice(0, 3).forEach((review) => renderReview(target, review));
    }
  } catch {
    for (const group of groups) {
      const target = group.querySelector('[data-review-list]');
      target.replaceChildren();
      addText(target, 'p', 'avaliacoes__estado', 'As avaliações verificadas aparecerão aqui quando a integração estiver configurada.');
    }
  }
}

loadReviews();
