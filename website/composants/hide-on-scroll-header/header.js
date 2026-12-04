/* En-tête qui se masque au défilement — sans dépendance.
   [data-hide-on-scroll] : masqué après 12 px de descente, réaffiché dès 6 px de remontée, toujours visible
   en haut de page et quand le focus clavier est dedans. Mouvement réduit : il ne se masque jamais. */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-hide-on-scroll]').forEach((hd) => {
    let last = scrollY, acc = 0, ticking = false;
    const update = () => {
      ticking = false;
      const y = scrollY, dy = y - last;
      last = y;
      if (REDUCED.matches || y < hd.offsetHeight) { hd.classList.remove('is-hidden'); acc = 0; return; }
      acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy; // cumul dans une même direction : ignore les tremblements
      if (acc > 12) hd.classList.add('is-hidden');
      if (acc < -6) hd.classList.remove('is-hidden');
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  });
})();
