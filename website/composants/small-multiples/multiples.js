/* Petits multiples synchronisés : tri utile, échelle commune/propre et curseur partagé. */
(() => {
  const PERIODS = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'];
  const SERIES = [
    { name: 'Île-de-France', values: [128, 134, 141, 149, 152, 161, 168, 174] },
    { name: 'Auvergne-Rhône', values: [94, 98, 102, 108, 114, 121, 127, 132] },
    { name: 'Nouvelle-Aquitaine', values: [72, 76, 81, 84, 88, 92, 95, 101] },
    { name: 'Bretagne', values: [58, 61, 60, 66, 71, 74, 79, 86] },
    { name: 'Grand Est', values: [52, 50, 48, 53, 55, 58, 57, 61] },
    { name: 'Corse', values: [18, 21, 19, 23, 25, 26, 29, 31] },
  ].sort((a, b) => b.values[b.values.length - 1] - a.values[a.values.length - 1]);

  document.querySelectorAll('[data-small-multiples]').forEach((root) => {
    const grid = root.querySelector('[data-grid]');
    const scaleNote = root.querySelector('[data-scale-note]');
    const readout = root.querySelector('[data-readout]');
    const scaleBtns = [...root.querySelectorAll('[data-scale]')];

    let scaleMode = 'shared';
    let cursorIdx = PERIODS.length - 1;
    // Aux extrémités, la période est déjà écrite sous la courbe
    const midLabel = () => (cursorIdx > 0 && cursorIdx < PERIODS.length - 1 ? PERIODS[cursorIdx] : '');
    const globalMax = 180;

    const render = () => {
      grid.innerHTML = '';
      scaleNote.textContent = scaleMode === 'shared'
        ? 'Échelle commune (0 à 180) · classées par volume actuel'
        : 'Attention : chaque vignette utilise sa propre échelle verticale';

      SERIES.forEach((s) => {
        const localMax = scaleMode === 'shared' ? globalMax : Math.ceil(Math.max(...s.values) * 1.15);
        const w = 180, h = 68, pad = 6;

        const pts = s.values.map((v, i) => {
          const x = pad + (i / (s.values.length - 1)) * (w - pad * 2);
          const y = h - pad - (v / localMax) * (h - pad * 2);
          return [x, y, v];
        });
        const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
        const curPt = pts[cursorIdx];

        const tile = document.createElement('div');
        tile.className = 'sm-tile';
        tile.tabIndex = 0;
        tile.setAttribute('role', 'group');
        tile.setAttribute('aria-label', `${s.name}, ${PERIODS[cursorIdx]} : ${s.values[cursorIdx]} commandes`);

        tile.innerHTML = `<div class="sm-tile-top">
            <span class="sm-tile-name">${s.name}</span>
            <span class="sm-tile-val" data-val>${s.values[cursorIdx]}</span>
          </div>
          <svg class="sm-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
            <path class="sm-path" d="${pathD}" fill="none" stroke="var(--sm-series)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>
            <line data-line x1="${curPt[0].toFixed(1)}" y1="4" x2="${curPt[0].toFixed(1)}" y2="${h - 4}" stroke="var(--sm-muted)" stroke-width="1" stroke-dasharray="3 3"/>
            <path data-dot d="M${curPt[0].toFixed(1)} ${curPt[1].toFixed(1)}h.01" stroke="var(--sm-accent)" stroke-width="8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          </svg>
          <div class="sm-tile-foot"><span>${PERIODS[0]}</span><span data-period>${midLabel()}</span><span>${PERIODS[PERIODS.length - 1]}</span></div>`;

        const setCursorFromClientX = (clientX) => {
          const svg = tile.querySelector('.sm-svg');
          const rect = svg.getBoundingClientRect();
          const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / (rect.width || 1)));
          cursorIdx = Math.round(ratio * (PERIODS.length - 1));
          syncCursor(s.name);
        };

        tile.addEventListener('pointermove', (e) => {
          if (e.pointerType === 'mouse' || e.buttons > 0) setCursorFromClientX(e.clientX);
        });
        tile.addEventListener('click', (e) => setCursorFromClientX(e.clientX));
        tile.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); cursorIdx = Math.min(PERIODS.length - 1, cursorIdx + 1); syncCursor(s.name); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); cursorIdx = Math.max(0, cursorIdx - 1); syncCursor(s.name); }
        });

        grid.append(tile);
      });

      syncCursor(SERIES[0].name);
    };

    const syncCursor = (focusRegion) => {
      const tiles = [...grid.querySelectorAll('.sm-tile')];
      tiles.forEach((tile, idx) => {
        const s = SERIES[idx];
        const localMax = scaleMode === 'shared' ? globalMax : Math.ceil(Math.max(...s.values) * 1.15);
        const w = 180, h = 68, pad = 6;
        const x = pad + (cursorIdx / (s.values.length - 1)) * (w - pad * 2);
        const y = h - pad - (s.values[cursorIdx] / localMax) * (h - pad * 2);

        tile.querySelector('[data-val]').textContent = String(s.values[cursorIdx]);
        tile.querySelector('[data-period]').textContent = midLabel();
        const line = tile.querySelector('[data-line]');
        line.setAttribute('x1', x.toFixed(1));
        line.setAttribute('x2', x.toFixed(1));
        const dot = tile.querySelector('[data-dot]');
        dot.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)}h.01`);
        tile.setAttribute('aria-label', `${s.name}, ${PERIODS[cursorIdx]} : ${s.values[cursorIdx]} commandes`);
      });

      const activeSeries = SERIES.find((s) => s.name === focusRegion) || SERIES[0];
      readout.innerHTML = `<strong>${PERIODS[cursorIdx]}</strong> · ${activeSeries.name} : <strong>${activeSeries.values[cursorIdx]}</strong> commandes (repère synchronisé sur les 6 régions).`;
    };

    scaleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        scaleMode = btn.dataset.scale;
        scaleBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    });

    render();
  });
})();
