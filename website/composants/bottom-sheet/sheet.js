/* Feuille du bas déplaçable — sans dépendance.
   Un bouton [data-sheet-open="id"] ouvre le <dialog class="sheet" id="id"> en modale (focus piégé, Échap ferme).
   Sur téléphone : arrêts à mi-hauteur et en plein écran ; on tire la poignée, ou on la règle au clavier (flèches haut et bas).
   Un glissement rapide ou au-delà de l'arrêt le plus bas ferme la feuille. */
(() => {
  const DESKTOP = matchMedia('(min-width: 721px)');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const STOPS = [0.5, 0.08]; // part de la hauteur de la feuille laissée hors écran : mi-hauteur, plein écran
  const wait = (ms) => new Promise((r) => setTimeout(r, REDUCED.matches ? 0 : ms));

  document.querySelectorAll('dialog.sheet').forEach((sheet) => {
    const handle = sheet.querySelector('.sheet-handle');
    let stop = 0, opener = null;
    const axis = () => (DESKTOP.matches ? '--sheet-x' : '--sheet-y');
    const setPos = (v) => sheet.style.setProperty(axis(), v);

    async function open(from) {
      opener = from;
      stop = 0;
      sheet.showModal();
      setPos('100%');
      sheet.getBoundingClientRect(); // part bien de « hors écran »
      setPos(DESKTOP.matches ? '0%' : `${STOPS[stop] * 100}%`);
    }
    async function close() {
      setPos('100%');
      await wait(320);
      sheet.close();
    }
    sheet.addEventListener('close', () => { sheet.style.removeProperty('--sheet-x'); sheet.style.removeProperty('--sheet-y'); opener?.focus(); });
    sheet.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); // Échap : on anime la fermeture
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) close(); // clic sur le fond (le dialog lui-même, hors contenu)
      if (e.target.closest('[data-sheet-close]')) close();
    });

    // Poignée : glisser au doigt ou à la souris
    let drag = null;
    handle?.addEventListener('pointerdown', (e) => {
      if (DESKTOP.matches) return;
      try { handle.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
      drag = { y: e.clientY, t: performance.now(), base: STOPS[stop] * sheet.offsetHeight, moved: 0 };
      sheet.classList.add('is-dragging');
    });
    handle?.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.moved = e.clientY - drag.y;
      const y = Math.max(0, drag.base + drag.moved);
      setPos(`${y}px`);
    });
    const end = (e) => {
      if (!drag) return;
      sheet.classList.remove('is-dragging');
      const h = sheet.offsetHeight;
      const y = drag.base + drag.moved;
      const speed = drag.moved / Math.max(1, performance.now() - drag.t); // px/ms, positif vers le bas
      drag = null;
      if (e.type === 'pointercancel') { setPos(`${STOPS[stop] * 100}%`); return; }
      if (speed > 0.8 || y > h * (STOPS[0] + 0.2)) { close(); return; }
      if (speed < -0.8) stop = STOPS.length - 1;
      else stop = STOPS.reduce((best, s, i) => (Math.abs(s * h - y) < Math.abs(STOPS[best] * h - y) ? i : best), 0);
      setPos(`${STOPS[stop] * 100}%`);
    };
    handle?.addEventListener('pointerup', end);
    handle?.addEventListener('pointercancel', end);
    handle?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); stop = Math.min(STOPS.length - 1, stop + 1); setPos(`${STOPS[stop] * 100}%`); }
      if (e.key === 'ArrowDown') { e.preventDefault(); if (stop === 0) close(); else { stop -= 1; setPos(`${STOPS[stop] * 100}%`); } }
    });

    document.querySelectorAll(`[data-sheet-open="${sheet.id}"]`).forEach((b) => b.addEventListener('click', () => open(b)));
    DESKTOP.addEventListener('change', () => { if (sheet.open) { sheet.style.removeProperty('--sheet-x'); sheet.style.removeProperty('--sheet-y'); setPos(DESKTOP.matches ? '0%' : `${STOPS[stop] * 100}%`); } });
  });
})();
