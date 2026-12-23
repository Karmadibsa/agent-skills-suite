/* Les personnages vivent : celui du bandeau passe en vraie 3D, ceux du pied de page suivent le pointeur.
   Chargé par site.js au premier geste, jamais avant. Ils ne bougent qu'en réponse à la personne :
   rien ne tourne tout seul, et rien ne bouge si le mouvement réduit est demandé. */
(() => {
  'use strict';
  const base = document.currentScript.src.replace(/[^/]*$/, ''), { creer } = window.site, entre = (a, b) => a + Math.random() * (b - a);
  let dernier = 0; const actif = () => performance.now() - dernier < 6000;
  const clins = []; // chaque personnage donne sa façon de cligner
  addEventListener('pointermove', () => { dernier = performance.now(); }, { passive: true }); addEventListener('keydown', () => { dernier = performance.now(); });
  (function cligner() { setTimeout(() => { if (actif() && !document.hidden && clins.length) clins[Math.floor(Math.random() * clins.length)](); cligner(); }, entre(1400, 3200)); })();

  /* ---------- Bandeau : <div class="perso" data-perso="2"><img></div> ---------- */
  // Cadre de l'image dans une vue 3D carrée de 1000 : gauche, haut, largeur, hauteur du dessin.
  const CADRES = { 2: [273, 312, 457, 525], 3: [246, 285, 565, 553] };
  const boite = document.querySelector('[data-perso]');
  if (boite && window.Worker && HTMLCanvasElement.prototype.transferControlToOffscreen) {
    const i = +boite.dataset.perso, [g, h, l, H] = CADRES[i];
    const cv = creer('canvas', { 'aria-hidden': 'true', style: `left:${-100 * g / l}%;top:${-100 * h / H}%;width:${1e5 / l}%;height:${1e5 / H}%` });
    const taille = () => [cv.clientWidth, cv.clientHeight, devicePixelRatio || 1], w = new Worker(`${base}scene.js`);
    boite.append(cv); const toile = cv.transferControlToOffscreen(), dit = (f, ...a) => w.postMessage({ f, a, taille: f === 'placer' ? taille() : null });
    w.onmessage = ({ data }) => {
      if (!('pret' in data)) return; if (!data.pret) { cv.remove(); w.terminate(); return; }
      dit('lumiere', { but: [0.6, 1.2, 0], ouv: 0.5, force: 2.5, amb: 2.1, net: 1 }); setTimeout(() => boite.classList.add('vit'), 60);
      new ResizeObserver(() => dit('placer')).observe(boite); new IntersectionObserver(([e]) => dit('visible', e.isIntersecting)).observe(boite);
      const regarde = (x, y) => { const r = cv.getBoundingClientRect(); if (r.bottom > 0) dit('viserEcran', (x - r.left) / r.width, (y - r.top) / r.height); };
      addEventListener('pointermove', (e) => regarde(e.clientX, e.clientY), { passive: true });
      document.addEventListener('focusin', (e) => { const r = e.target.getBoundingClientRect(); regarde(r.left + r.width / 2, r.top + r.height / 2); });
      boite.addEventListener('pointerdown', () => dit('saluer', i)); boite.addEventListener('pointerenter', () => dit('saluer', i)); document.addEventListener('saluer', () => dit('saluer', i));
      clins.push(() => dit('cligner', i));
    };
    w.postMessage({ cv: toile, opt: { portrait: true, vivant: true, seul: i }, taille: taille() }, [toile]);
  }

  /* ---------- Pied de page : six images découpées, des yeux posés dessus ---------- */
  // Dans une case de 264 : centre x, centre y, rayon de chaque œil.
  const YEUX = [[[61.5, 146, 17], [104.5, 146, 17]], [[136.5, 163, 23], [196, 162.5, 23]], [[101.5, 142, 24], [168.5, 142, 24]], [[124.5, 114, 59]], [[110, 141.5, 19], [160.5, 142, 19]], [[49, 126, 18.5], [96.5, 127, 18.5]]];
  const pied = document.querySelector('.dodo'); if (!pied) return;
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return; o.disconnect(); const pc = (v) => `${v / 2.64}%`;
    const tous = YEUX.map((yeux, n) => {
      const b = creer('i', { style: `--n:${n}` }, ...yeux.map(([x, y, r]) => creer('b', { style: `left:${pc(x - r)};top:${pc(y - r)};width:${pc(2 * r)}` })));
      const saute = () => { if (b.getAnimations().length) return; b.animate([{ transform: 'none' }, { transform: 'scale(1.08,.88)', offset: 0.16 }, { transform: 'translateY(-26%) scale(.95,1.06)', offset: 0.48 }, { transform: 'scale(1.06,.92)', offset: 0.78 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }); };
      b.addEventListener('pointerenter', saute); b.addEventListener('pointerdown', saute); clins.push(() => { b.classList.add('clin'); setTimeout(() => b.classList.remove('clin'), 130); }); return b;
    });
    pied.classList.add('vit'); pied.append(...tous); let en = 0, px = 0, py = 0;
    const suivre = () => { en = 0; tous.forEach((b) => { const r = b.getBoundingClientRect(), x = px - r.left - r.width / 2, y = py - r.top - r.height / 2, k = Math.min(1, Math.hypot(x, y) / 160) / (Math.hypot(x, y) || 1); b.style.setProperty('--x', (x * k).toFixed(2)); b.style.setProperty('--y', (y * k).toFixed(2)); }); };
    addEventListener('pointermove', (ev) => { px = ev.clientX; py = ev.clientY; if (!en) en = requestAnimationFrame(suivre); }, { passive: true });
  }, { rootMargin: '200px' }).observe(pied);
})();
