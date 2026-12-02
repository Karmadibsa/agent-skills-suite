/* Parallaxe multicouche — sans dépendance.
   Chaque [data-parallax] contient des couches [data-depth] (0 = fixe avec la page, 1 = très lent).
   Le décalage est calculé à partir de la position de la scène dans la fenêtre : rien ne bouge au premier affichage. */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const PHONE = matchMedia('(max-width: 720px)');
  const scenes = [...document.querySelectorAll('[data-parallax]')].map((el) => ({
    el, layers: [...el.querySelectorAll('[data-depth]')].map((l) => ({ el: l, depth: +l.dataset.depth || 0 })),
  }));
  if (!scenes.length) return;

  let ticking = false;
  function update() {
    ticking = false;
    if (REDUCED.matches) { scenes.forEach((s) => s.layers.forEach((l) => { l.el.style.transform = ''; })); return; }
    const amplitude = PHONE.matches ? 0.5 : 1; // sur téléphone, moitié moins de mouvement
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue; // hors écran : rien à calculer
      const scrolled = -r.top; // 0 quand le haut de la scène touche le haut de la fenêtre
      for (const l of s.layers) {
        l.el.style.transform = `translate3d(0, ${(scrolled * l.depth * 0.5 * amplitude).toFixed(1)}px, 0)`;
      }
    }
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  REDUCED.addEventListener('change', request);
  PHONE.addEventListener('change', request);
  update();
})();
