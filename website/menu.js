/* Menu replié : sous 1040 px, la navigation se replie derrière un bouton « Menu » (rapport d'audit 2026-12-02, AUD-10).
   Le bouton est créé ici pour ne pas exister sans JS : sans JS, la navigation reste masquée sur mobile comme avant,
   et les sections restent atteignables en faisant défiler. */
(() => {
  const nav = document.querySelector('.topbar .nav');
  const actions = document.querySelector('.topbar .topbar-actions');
  if (!nav || !actions) return;
  nav.id = nav.id || 'nav-principale';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'icon-btn nav-toggle';
  btn.setAttribute('aria-label', 'Menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', nav.id);
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>';
  actions.prepend(btn);

  const set = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    set(open);
    if (open) nav.querySelector('a')?.focus();
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn.focus(); }
  });
  document.addEventListener('pointerdown', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !btn.contains(e.target)) set(false);
  });
  matchMedia('(min-width: 1041px)').addEventListener('change', (e) => { if (e.matches) set(false); });
})();
