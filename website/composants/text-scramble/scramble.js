/* Texte qui se décode — sans dépendance.
   Joue une seule fois, quand [data-scramble] entre à l'écran (pas au premier affichage s'il est déjà visible,
   sauf data-scramble="load"). Les lecteurs d'écran lisent directement le texte final.
   Option : data-duration="900" (ms). Rejouer : élément.replayScramble(). */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/_-+=*';
  const els = [...document.querySelectorAll('[data-scramble]')];
  if (!els.length) return;

  function prepare(el) {
    const text = el.textContent.trim();
    const sr = document.createElement('span');
    sr.className = 'scr-sr';
    sr.textContent = text;
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    visual.textContent = text;
    el.replaceChildren(sr, visual);
    el.replayScramble = () => play(visual, text, +el.dataset.duration || 900);
    return el;
  }
  function play(visual, text, duration) {
    if (REDUCED.matches) { visual.textContent = text; return; }
    const start = performance.now();
    const chars = [...text];
    // chaque lettre se fige à un instant qui avance de gauche à droite, avec un peu de hasard
    const settle = chars.map((_, i) => (i / chars.length) * 0.75 + Math.random() * 0.25);
    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const out = chars.map((c, i) => {
        if (c === ' ' || t >= settle[i]) return { c, noise: false };
        return { c: GLYPHS[(Math.random() * GLYPHS.length) | 0], noise: true };
      });
      visual.replaceChildren(...out.map(({ c, noise }) => {
        if (!noise) return document.createTextNode(c);
        const s = document.createElement('span'); s.className = 'scr-noise'; s.textContent = c; return s;
      }));
      if (t < 1) requestAnimationFrame(frame); else visual.textContent = text;
    };
    requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.replayScramble();
      io.unobserve(e.target);
    }
  }, { threshold: 0.6 });
  for (const el of els.map(prepare)) {
    const r = el.getBoundingClientRect();
    const visibleNow = r.top < innerHeight && r.bottom > 0;
    if (el.dataset.scramble === 'load') el.replayScramble();
    else if (!visibleNow) io.observe(el); // déjà visible : pas d'animation au premier affichage
  }
})();
