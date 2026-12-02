/* Texte révélé mot à mot — sans dépendance.
   Chaque [data-text-reveal] est découpé en mots. Un mot s'allume quand la progression du défilement l'atteint :
   0 % quand le paragraphe entre par le bas de la fenêtre, 100 % quand il arrive aux deux tiers du haut.
   Les lecteurs d'écran lisent le texte complet, une seule fois. */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const blocks = [...document.querySelectorAll('[data-text-reveal]')].map((el) => {
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    const sr = document.createElement('span');
    sr.className = 'txr-sr';
    sr.textContent = text;
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    const words = text.split(' ').map((w, i, all) => {
      const s = document.createElement('span');
      s.className = 'txr-word';
      s.textContent = w + (i < all.length - 1 ? ' ' : '');
      return s;
    });
    visual.append(...words);
    el.replaceChildren(sr, visual);
    el.classList.add('txr-ready');
    return { el, words };
  });
  if (!blocks.length) return;

  let ticking = false;
  function update() {
    ticking = false;
    for (const b of blocks) {
      if (REDUCED.matches) { b.words.forEach((w) => w.classList.add('is-lit')); continue; }
      const r = b.el.getBoundingClientRect();
      const start = innerHeight;            // le haut du paragraphe entre par le bas
      const end = innerHeight * 0.33 - r.height; // le bas du paragraphe atteint le tiers haut
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      const lit = Math.round(p * b.words.length);
      b.words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    }
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  REDUCED.addEventListener('change', request);
  update();
})();
