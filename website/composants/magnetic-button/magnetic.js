/* Bouton magnétique — sans dépendance.
   Actif seulement avec une souris (survol + pointeur fin) et hors mouvement réduit.
   Options : data-magnetic="0.35" (force, part de la distance suivie), data-radius="80" (zone d'attraction autour du bouton, en px). */
(() => {
  const FINE = matchMedia('(hover: hover) and (pointer: fine)');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const MAX = 14; // déplacement maximal en px : le bouton reste là où on l'attend
  const buttons = [...document.querySelectorAll('[data-magnetic]')];
  if (!buttons.length) return;

  let frame = 0, lastEvent = null;
  function update() {
    frame = 0;
    const e = lastEvent;
    for (const b of buttons) {
      const r = b.getBoundingClientRect();
      const radius = +b.dataset.radius || 80;
      const strength = +b.dataset.magnetic || 0.35;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const near = Math.abs(dx) < r.width / 2 + radius && Math.abs(dy) < r.height / 2 + radius;
      if (!near) { release(b); continue; }
      const clamp = (v) => Math.max(-MAX, Math.min(MAX, v));
      b.classList.add('is-near');
      b.style.setProperty('--mag-x', `${clamp(dx * strength).toFixed(1)}px`);
      b.style.setProperty('--mag-y', `${clamp(dy * strength).toFixed(1)}px`);
      b.style.setProperty('--mag-lx', `${clamp(dx * strength * 0.4).toFixed(1)}px`); // le libellé suit un peu plus
      b.style.setProperty('--mag-ly', `${clamp(dy * strength * 0.4).toFixed(1)}px`);
    }
  }
  function release(b) {
    if (!b.classList.contains('is-near')) return;
    b.classList.remove('is-near');
    ['--mag-x', '--mag-y', '--mag-lx', '--mag-ly'].forEach((p) => b.style.removeProperty(p));
  }
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !FINE.matches || REDUCED.matches) return;
    lastEvent = e;
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  document.addEventListener('pointerleave', () => buttons.forEach(release));
  addEventListener('blur', () => buttons.forEach(release));
})();
