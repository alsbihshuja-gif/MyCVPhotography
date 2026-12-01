const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button[data-filter]')];
const photos = [...document.querySelectorAll('.gallery figure[data-category]')];
const status = document.querySelector('#filter-status');

filters.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected || selected.getAttribute('aria-pressed') === 'true') return;

  const category = selected.dataset.filter;
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button === selected));
  });

  let visibleCount = 0;
  photos.forEach((photo) => {
    photo.hidden = category !== 'all' && photo.dataset.category !== category;
    if (!photo.hidden) visibleCount += 1;
  });

  status.textContent = `${selected.textContent.trim()}. ${visibleCount} photos shown.`;
});

photos.forEach((photo) => {
  const image = photo.querySelector('img');
  photo.style.setProperty('--photo-glow', `url(${JSON.stringify(image.src)})`);
});
