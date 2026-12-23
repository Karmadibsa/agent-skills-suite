/* Grille de 13 semaines × 7 jours (lundi -> dimanche) navigable aux flèches. */
(() => {
  const MONTHS = ['Oct.', 'Nov.', 'Déc.'];
  const COUNTS = [
    0, 1, 2, 0, 1, 0, 0,  1, 3, 2, 1, 0, 2, 1,  2, 4, 3, 2, 1, 0, 0,  0, 0, 1, 2, 1, 0, 0,
    1, 2, 3, 4, 2, 1, 0,  2, 3, 1, 0, 2, 2, 1,  0, 1, 2, 3, 4, 2, 0,  1, 1, 2, 0, 1, 0, 0,
    2, 4, 3, 2, 3, 1, 1,  3, 2, 4, 1, 2, 0, 1,  1, 0, 2, 3, 2, 1, 0,  0, 2, 3, 4, 3, 2, 1,
    1, 2, 1, 3, 4, 2, 0,
  ];

  document.querySelectorAll('[data-heatmap]').forEach((root) => {
    const monthsEl = root.querySelector('[data-months]');
    const gridEl = root.querySelector('[data-grid]');
    const readout = root.querySelector('[data-readout]');
    const totalEl = root.querySelector('[data-total]');

    const monthLabels = new Array(13).fill('');
    monthLabels[0] = MONTHS[0];
    monthLabels[4] = MONTHS[1];
    monthLabels[9] = MONTHS[2];
    monthLabels.forEach((lbl) => {
      const s = document.createElement('span');
      s.textContent = lbl;
      monthsEl.append(s);
    });

    const start = new Date(Date.UTC(2026, 9, 5)); // lundi 5 oct 2026
    const cells = COUNTS.map((val, idx) => {
      const d = new Date(start.getTime() + idx * 86400000);
      const label = d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
      const lvl = Math.min(4, val);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `hm-cell hm-lvl${lvl}`;
      btn.tabIndex = idx === 0 ? 0 : -1;
      btn.setAttribute('role', 'gridcell');
      btn.setAttribute('aria-label', `${label} : ${val} séance${val > 1 ? 's' : ''}`);
      btn.dataset.idx = String(idx);
      btn.style.setProperty('--col', String(Math.floor(idx / 7)));
      const inspect = () => {
        readout.innerHTML = `<strong>${label}</strong> : ${val} séance${val > 1 ? 's' : ''}`;
      };
      btn.addEventListener('mouseenter', inspect);
      btn.addEventListener('focus', inspect);
      btn.addEventListener('click', inspect);
      // Une rangée par semaine pour les lecteurs d'écran ; « contents » laisse la grille visuelle intacte.
      if (idx % 7 === 0) { const sem = document.createElement('div'); sem.setAttribute('role', 'row'); sem.style.display = 'contents'; gridEl.append(sem); }
      gridEl.lastElementChild.append(btn);
      return btn;
    });

    const total = COUNTS.reduce((a, b) => a + b, 0);
    totalEl.textContent = `${total} séances`;

    gridEl.addEventListener('keydown', (e) => {
      const cur = Number(document.activeElement?.dataset?.idx ?? -1);
      if (cur < 0) return;
      const step = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      const next = cur + step;
      if (next >= 0 && next < cells.length) {
        e.preventDefault();
        cells[cur].tabIndex = -1;
        cells[next].tabIndex = 0;
        cells[next].focus();
      }
    });
  });
})();
