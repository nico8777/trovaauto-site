const preview = document.querySelector('.preview-controls');
const screenshot = document.getElementById('screenshot');
const screenshotLink = document.getElementById('screenshot-link');
const status = document.getElementById('screen-status');
const controls = preview.querySelectorAll('button[data-screen]');

preview.hidden = false;
preview.addEventListener('click', event => {
  const control = event.target.closest('button[data-screen]');
  if (!control || control.getAttribute('aria-pressed') === 'true') return;

  const { screen, alt, openLabel } = control.dataset;
  const src = `assets/${screen}.webp`;
  screenshot.src = src;
  screenshot.alt = alt;
  screenshotLink.href = src;
  screenshotLink.setAttribute('aria-label', openLabel);
  status.textContent = alt;
  for (const button of controls) button.setAttribute('aria-pressed', String(button === control));
});

screenshot.addEventListener('load', () => {
  screenshot.classList.remove('switching');
  requestAnimationFrame(() => screenshot.classList.add('switching'));
});

document.querySelector('.language-switch').addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || !location.hash || !document.getElementById(location.hash.slice(1))) return;
  const destination = new URL(link.href);
  destination.hash = location.hash;
  link.href = destination.href;
});
