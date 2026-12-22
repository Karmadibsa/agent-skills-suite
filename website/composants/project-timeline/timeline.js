/* Frise interactive avec 3 échelles (Semaine, Mois, Trimestre) et marqueur du jour. */
(() => {
  const TASKS = [
    { name: 'Cadrage & maquettes', start: 0, dur: 2, status: 'done', label: 'Livré · S1–S2' },
    { name: 'API & base SQL', start: 1.5, dur: 2.5, status: 'late', label: 'En retard · S2–S4' },
    { name: 'Composants UI', start: 2, dur: 3, status: 'active', label: 'En cours · S3–S5' },
    { name: 'Tests clavier E2E', start: 4.5, dur: 2, status: 'plan', label: 'Planifié · S5–S7' },
    { name: 'Mise en ligne', start: 6.5, dur: 1.5, status: 'plan', label: 'Jalon · S7–S8' },
  ];

  const SCALES = {
    week: { cols: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'], span: 5, offset: 2, today: 2.4 },
    month: { cols: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], span: 8, offset: 0, today: 2.6 },
    quarter: { cols: ['Mois 1', 'Mois 2', 'Mois 3'], span: 12, offset: 0, today: 2.6 },
  };

  document.querySelectorAll('[data-timeline]').forEach((root) => {
    const board = root.querySelector('[data-board]');
    const readout = root.querySelector('[data-readout]');
    const zoomBtns = [...root.querySelectorAll('[data-zoom]')];
    let zoom = 'month';

    function render() {
      const cfg = SCALES[zoom];
      board.innerHTML = '';

      const axis = document.createElement('div');
      axis.className = 'tl-axis';
      axis.innerHTML = '<span>Lot</span>';
      const cols = document.createElement('div');
      cols.className = 'tl-cols';
      cols.style.setProperty('--tl-cols', String(cfg.cols.length));
      cfg.cols.forEach((c) => {
        const s = document.createElement('span');
        s.textContent = c;
        cols.append(s);
      });
      axis.append(cols);
      board.append(axis);

      const todayPct = ((cfg.today - cfg.offset) / cfg.span) * 100;

      TASKS.forEach((t) => {
        const left = ((t.start - cfg.offset) / cfg.span) * 100;
        const width = (t.dur / cfg.span) * 100;
        const cl = Math.max(0, left);
        const cw = Math.min(100 - cl, width - Math.max(0, -left));
        const row = document.createElement('div');
        row.className = 'tl-row';
        row.innerHTML = `<span class="tl-label">${t.name}</span><div class="tl-lane"></div>`;
        const lane = row.querySelector('.tl-lane');

        if (todayPct >= 0 && todayPct <= 100) {
          const line = document.createElement('span');
          line.className = 'tl-today';
          line.style.left = `${todayPct.toFixed(1)}%`;
          line.setAttribute('aria-hidden', 'true');
          lane.append(line);
        }

        if (cw > 2) {
          const bar = document.createElement('button');
          bar.type = 'button';
          bar.className = `tl-bar${t.status === 'done' ? ' is-done' : t.status === 'late' ? ' is-late' : t.status === 'plan' ? ' is-plan' : ''}`;
          bar.style.left = `${cl.toFixed(1)}%`;
          bar.style.width = `${cw.toFixed(1)}%`;
          // Seul le statut s'écrit dans la barre : l'axe donne déjà les semaines
          bar.textContent = t.label.split(' · ')[0];
          bar.setAttribute('aria-label', `${t.name} : ${t.label}`);
          const inspect = () => {
            readout.innerHTML = `<strong>${t.name}</strong> — ${t.label}`;
          };
          bar.addEventListener('focus', inspect);
          bar.addEventListener('click', inspect);
          lane.append(bar);
        }
        board.append(row);
      });

      zoomBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.zoom === zoom)));
    }

    zoomBtns.forEach((b) => b.addEventListener('click', () => { zoom = b.dataset.zoom; render(); }));
    render();
  });
})();
