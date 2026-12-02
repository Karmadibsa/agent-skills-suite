/* Projecteur sur cartes — sans dépendance.
   Un seul écouteur par grille [data-spotlight] : chaque carte .spot reçoit la position du pointeur.
   Au doigt, la lumière apparaît au point de contact pendant l'appui. */
(() => {
  document.querySelectorAll('[data-spotlight]').forEach((grid) => {
    const cards = [...grid.querySelectorAll('.spot')];
    let frame = 0, last = null;
    const apply = () => {
      frame = 0;
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--spot-x', `${(last.clientX - r.left).toFixed(0)}px`);
        c.style.setProperty('--spot-y', `${(last.clientY - r.top).toFixed(0)}px`);
      }
    };
    const track = (e) => { last = e; if (!frame) frame = requestAnimationFrame(apply); };
    const clear = () => cards.forEach((c) => { c.style.removeProperty('--spot-x'); c.style.removeProperty('--spot-y'); });
    grid.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) track(e); });
    grid.addEventListener('pointerdown', track);
    grid.addEventListener('pointerleave', clear);
    grid.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') clear(); });
    grid.addEventListener('pointercancel', clear);
  });
})();
