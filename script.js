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

const themeButton = document.querySelector('.theme-toggle');
const page = document.documentElement;

function setTheme(theme) {
  page.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'light'));
}

try {
  if (localStorage.getItem('photographer-theme') === 'light') {
    setTheme('light');
  }
} catch {
  // The toggle still works if browser storage is unavailable.
}

themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  const theme = page.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(theme);

  try {
    localStorage.setItem('photographer-theme', theme);
  } catch {
    // Keep the chosen theme for the current page.
  }
});
