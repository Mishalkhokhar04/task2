// ---- Data: replace picsum seeds / urls with your own images anytime ----
const photos = [
  { id: 1,  cat: 'nature',    seed: 'nature-1',    title: 'Ridge Line, Dawn' },
  { id: 2,  cat: 'urban',     seed: 'urban-1',      title: 'Fire Escape Study' },
  { id: 3,  cat: 'portrait',  seed: 'portrait-1',   title: 'Untitled Portrait I' },
  { id: 4,  cat: 'abstract',  seed: 'abstract-1',   title: 'Grain & Light' },
  { id: 5,  cat: 'nature',    seed: 'nature-2',     title: 'Low Tide' },
  { id: 6,  cat: 'urban',     seed: 'urban-2',      title: 'Underpass' },
  { id: 7,  cat: 'portrait',  seed: 'portrait-2',   title: 'Untitled Portrait II' },
  { id: 8,  cat: 'abstract',  seed: 'abstract-2',   title: 'Shadow Fold' },
  { id: 9,  cat: 'nature',    seed: 'nature-3',     title: 'Treeline' },
  { id: 10, cat: 'urban',     seed: 'urban-3',      title: 'Night Market' },
  { id: 11, cat: 'portrait',  seed: 'portrait-3',   title: 'Untitled Portrait III' },
  { id: 12, cat: 'abstract',  seed: 'abstract-3',   title: 'Static' },
];

const sheet = document.getElementById('sheet');
const filters = document.querySelectorAll('.filter');

function imgUrl(seed) {
  return `https://picsum.photos/seed/${seed}/700/700`;
}

function renderFrames() {
  sheet.innerHTML = photos.map((p, i) => `
    <div class="frame" data-cat="${p.cat}" data-index="${i}">
      <span class="frame__number">${String(i + 1).padStart(2, '0')}</span>
      <img src="${imgUrl(p.seed)}" alt="${p.title}" loading="lazy">
      <span class="frame__tag">${p.cat}</span>
    </div>
  `).join('');

  document.querySelectorAll('.frame').forEach(frame => {
    frame.addEventListener('click', () => openLightbox(Number(frame.dataset.index)));
  });
}

renderFrames();

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    document.querySelectorAll('.frame').forEach(frame => {
      const match = cat === 'all' || frame.dataset.cat === cat;
      frame.classList.toggle('hidden', !match);
    });
  });
});

// ---- Lightbox ----
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbCaption = document.getElementById('lbCaption');
const lbCounter = document.getElementById('lbCounter');
let currentIndex = 0;

function visibleIndices() {
  return Array.from(document.querySelectorAll('.frame'))
    .filter(f => !f.classList.contains('hidden'))
    .map(f => Number(f.dataset.index));
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

function updateLightbox() {
  const photo = photos[currentIndex];
  lbImage.src = imgUrl(photo.seed);
  lbImage.alt = photo.title;
  lbCaption.textContent = `${String(currentIndex + 1).padStart(2, '0')} — ${photo.title}`;
  const visible = visibleIndices();
  const pos = visible.indexOf(currentIndex) + 1;
  lbCounter.textContent = `${pos} / ${visible.length}`;
}

function step(dir) {
  const visible = visibleIndices();
  if (visible.length === 0) return;
  let pos = visible.indexOf(currentIndex);
  pos = (pos + dir + visible.length) % visible.length;
  currentIndex = visible[pos];
  updateLightbox();
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => step(-1));
document.getElementById('lbNext').addEventListener('click', () => step(1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});
