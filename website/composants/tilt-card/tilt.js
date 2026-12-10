/* Carte inclinée en 3D — sans dépendance.
   Actif seulement avec une souris et hors mouvement réduit ; au doigt, la carte reste fixe.
   Option : data-tilt="8" (inclinaison maximale en degrés). */
(() => {
  const FINE = matchMedia('(hover: hover) and (pointer: fine)');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    let frame = 0, last = null;
    const apply = () => {
      frame = 0;
      const max = +card.dataset.tilt || 8;
      const r = card.getBoundingClientRect();
      const px = (last.clientX - r.left) / r.width, py = (last.clientY - r.top) / r.height; // 0..1
      card.style.setProperty('--tilt-ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
      card.style.setProperty('--tilt-rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
      card.style.setProperty('--tilt-gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--tilt-gy', `${(py * 100).toFixed(1)}%`);
      card.style.setProperty('--tilt-glare', '1');
    };
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !FINE.matches || REDUCED.matches) return;
      last = e;
      card.classList.add('is-active');
      if (!frame) frame = requestAnimationFrame(apply);
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame); frame = 0;
      card.classList.remove('is-active');
      ['--tilt-rx', '--tilt-ry', '--tilt-glare'].forEach((p) => card.style.removeProperty(p));
    });
  });
})();
