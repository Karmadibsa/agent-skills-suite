/* Actions au glissement — sans dépendance.
   [data-swipe-actions] : liste de .swa-row, chacune avec .swa-content (glissable, contient .swa-toggle) et .swa-actions.
   Une seule ligne ouverte à la fois. Les actions fermées sont inertes (ni focus ni clic).
   Événement « swipe-action » sur la liste (detail : { row, action }) pour brancher le vrai traitement. */
(() => {
  document.querySelectorAll('[data-swipe-actions]').forEach((list) => {
    const rows = () => [...list.querySelectorAll('.swa-row')];
    const width = (row) => row.querySelector('.swa-actions').offsetWidth;

    function setOpen(row, open) {
      const content = row.querySelector('.swa-content');
      content.style.setProperty('--swa-x', open ? `${-width(row)}px` : '0px');
      row.querySelector('.swa-actions').inert = !open;
      row.querySelector('.swa-toggle').setAttribute('aria-expanded', open);
      row.classList.toggle('is-open', open);
    }
    const closeOthers = (keep) => rows().forEach((r) => { if (r !== keep && r.classList.contains('is-open')) setOpen(r, false); });
    rows().forEach((r) => setOpen(r, false));

    // Geste
    let drag = null;
    list.addEventListener('pointerdown', (e) => {
      const row = e.target.closest('.swa-row');
      if (!row || e.target.closest('button') || e.button > 0) return;
      drag = { row, x: e.clientX, y: e.clientY, start: row.classList.contains('is-open') ? -width(row) : 0, dx: 0, locked: null };
    });
    list.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (drag.locked === null && Math.hypot(dx, dy) > 8) {
        drag.locked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; // on décide une fois : glisser ou faire défiler
        if (drag.locked === 'x') {
          drag.row.classList.add('is-dragging');
          try { drag.row.querySelector('.swa-content').setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
          closeOthers(drag.row);
        }
      }
      if (drag.locked !== 'x') return;
      const w = width(drag.row);
      drag.dx = dx;
      const x = Math.min(0, Math.max(-w * 1.15, drag.start + dx)); // légère résistance au-delà des actions
      drag.row.querySelector('.swa-content').style.setProperty('--swa-x', `${x}px`);
    });
    const end = () => {
      if (!drag) return;
      const { row, start, dx, locked } = drag;
      drag = null;
      if (locked !== 'x') return;
      row.classList.remove('is-dragging');
      setOpen(row, start + dx < -width(row) / 2);
    };
    list.addEventListener('pointerup', end);
    list.addEventListener('pointercancel', end);

    // Bouton « Actions » et actions
    list.addEventListener('click', (e) => {
      const toggle = e.target.closest('.swa-toggle');
      if (toggle) {
        const row = toggle.closest('.swa-row');
        const open = !row.classList.contains('is-open');
        closeOthers(row);
        setOpen(row, open);
        if (open) row.querySelector('.swa-actions button').focus();
        return;
      }
      const btn = e.target.closest('.swa-actions button');
      if (!btn) return;
      const row = btn.closest('.swa-row');
      list.dispatchEvent(new CustomEvent('swipe-action', { detail: { row, action: btn.dataset.action } }));
    });
    list.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const row = e.target.closest('.swa-row.is-open');
      if (row) { setOpen(row, false); row.querySelector('.swa-toggle').focus(); }
    });
    document.addEventListener('pointerdown', (e) => { if (!list.contains(e.target)) closeOthers(null); });
  });
})();
