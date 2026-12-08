/* Gaufre 10 × 10 avec méthode du plus fort reste garantissant 100 cases exactes. */
(() => {
  const RAW = [
    { label: 'Facturation et devis', value: 148 },
    { label: 'Droits et accès', value: 102 },
    { label: 'Exports CSV / PDF', value: 68 },
    { label: 'Autres demandes', value: 34 },
  ];

  const apportion100 = (items) => {
    const total = items.reduce((acc, it) => acc + it.value, 0) || 1;
    const exact = items.map((it, idx) => {
      const share = (it.value / total) * 100;
      const floored = Math.floor(share);
      return { idx, label: it.label, value: it.value, pct: floored, rem: share - floored };
    });
    let missing = 100 - exact.reduce((acc, it) => acc + it.pct, 0);
    exact.slice().sort((a, b) => b.rem - a.rem).slice(0, missing).forEach((it) => { it.pct += 1; });
    return exact;
  };

  document.querySelectorAll('[data-waffle]').forEach((root) => {
    const gridEl = root.querySelector('[data-grid]');
    const legendEl = root.querySelector('[data-legend]');
    const readout = root.querySelector('[data-readout]');

    const items = apportion100(RAW);
    let activeCat = null;

    items.forEach((it) => {
      for (let k = 0; k < it.pct; k++) {
        const cell = document.createElement('span');
        cell.className = 'wf-cell';
        cell.dataset.cat = String(it.idx);
        gridEl.append(cell);
      }
    });

    const summary = items.map((it) => `${it.label} ${it.pct} %`).join(', ');
    gridEl.setAttribute('aria-label', `Grille 10 sur 10 : ${summary}`);

    const sync = () => {
      gridEl.querySelectorAll('.wf-cell').forEach((cell) => {
        cell.classList.toggle('is-dim', activeCat !== null && cell.dataset.cat !== String(activeCat));
      });
      legendEl.querySelectorAll('.wf-leg-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.cat === String(activeCat)));
      });
      if (activeCat === null) {
        readout.innerHTML = `<strong>${items[0].pct} carrés sur 100</strong> concernent ${items[0].label.toLowerCase()} (total ${RAW.reduce((a, b) => a + b.value, 0)} tickets).`;
      } else {
        const it = items[activeCat];
        readout.innerHTML = `<strong>${it.label}</strong> : <strong>${it.pct} sur 100</strong> (${it.value} tickets).`;
      }
    };

    items.forEach((it) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wf-leg-btn';
      btn.dataset.cat = String(it.idx);
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `<span class="wf-leg-left"><span class="wf-swatch" data-cat="${it.idx}" aria-hidden="true"></span><span>${it.label}</span></span>
        <span class="wf-pct">${it.pct} %</span>`;
      btn.addEventListener('click', () => {
        activeCat = activeCat === it.idx ? null : it.idx;
        sync();
      });
      li.append(btn);
      legendEl.append(li);
    });

    sync();
  });
})();
