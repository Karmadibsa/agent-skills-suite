/* Apparition au défilement — sans dépendance.
   Les blocs déjà visibles au chargement s'affichent sans animation (rien ne bouge au premier affichage).
   Les autres apparaissent une seule fois quand ils entrent à l'écran. Dans un [data-reveal-group], léger décalage en cascade. */
(() => {
  const items = [...document.querySelectorAll('[data-reveal]')];
  if (!items.length || !('IntersectionObserver' in window)) return; // sans support : tout reste visible
  document.querySelectorAll('[data-reveal-group]').forEach((g) => {
    g.querySelectorAll('[data-reveal]').forEach((el, i) => el.style.setProperty('--reveal-i', i));
  });
  document.documentElement.classList.add('reveal-ready');

  // Premier affichage : ce qui est déjà à l'écran est montré tout de suite
  for (const el of items) {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      el.classList.add('no-anim', 'is-in');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('no-anim')));
    }
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  items.filter((el) => !el.classList.contains('is-in')).forEach((el) => io.observe(el));

  // Un élément qui reçoit le focus avant d'avoir été vu apparaît immédiatement
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest('[data-reveal]:not(.is-in)');
    if (el) { el.classList.add('is-in'); io.unobserve(el); }
  });
})();
