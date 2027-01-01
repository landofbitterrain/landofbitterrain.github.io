const root = document.documentElement;
const menus = [...document.querySelectorAll('.pop')];
const modes = document.querySelectorAll('[data-mode]');
function markMode() {
  modes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === (root.dataset.theme || 'system'))));
}
markMode();
modes.forEach(b => b.onclick = () => {
  root.dataset.theme = b.dataset.mode;
  try {localStorage.setItem('rain-theme', b.dataset.mode)} catch {}
  markMode();
  closeMenus();
});
function closeMenus() {
  for (const m of menus) if (m.open) {
    m.open = false;
    m.querySelector('summary').focus();
  }
}
document.addEventListener('keydown', e => {if (e.key === 'Escape') closeMenus()});
for (const name of ['click','focusin']) document.addEventListener(name, e => {
  for (const m of menus) if (!m.contains(e.target)) m.open = false;
});
