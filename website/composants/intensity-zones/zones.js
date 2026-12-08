/* Zones d'intensité : calcul automatique des parts et mise en avant synchronisée barre/liste. */
(() => {
  const ZONES = [
    { zone: 1, name: 'Z1 · Récupération', seconds: 8 * 60 },
    { zone: 2, name: 'Z2 · Endurance', seconds: 31 * 60 },
    { zone: 3, name: 'Z3 · Tempo', seconds: 21 * 60 },
    { zone: 4, name: 'Z4 · Seuil', seconds: 11 * 60 },
    { zone: 5, name: 'Z5 · Maximal', seconds: 4 * 60 },
  ];

  const fmtTime = (s) => `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;

  document.querySelectorAll('[data-intensity-zones]').forEach((root) => {
    const barEl = root.querySelector('[data-bar]');
    const listEl = root.querySelector('[data-list]');
    const readout = root.querySelector('[data-readout]');
    const total = ZONES.reduce((a, z) => a + z.seconds, 0) || 1;

    let activeZone = null;

    const sync = () => {
      barEl.querySelectorAll('.iz-seg').forEach((seg) => {
        seg.classList.toggle('is-dim', activeZone !== null && Number(seg.dataset.zone) !== activeZone);
      });
      listEl.querySelectorAll('.iz-row').forEach((row) => {
        row.setAttribute('aria-pressed', String(Number(row.dataset.zone) === activeZone));
      });
      const current = activeZone ? ZONES.find((z) => z.zone === activeZone) : ZONES[1];
      const pct = Math.round((current.seconds / total) * 100);
      readout.innerHTML = `<strong>${current.name}</strong> : ${fmtTime(current.seconds)} (${pct} % de la séance).`;
    };

    ZONES.forEach((z) => {
      const pct = Math.round((z.seconds / total) * 100);
      const ratio = ((z.seconds / total) * 100).toFixed(2);

      const seg = document.createElement('button');
      seg.type = 'button';
      seg.className = 'iz-seg';
      seg.dataset.zone = String(z.zone);
      seg.style.flex = `${ratio} 1 0%`;
      seg.setAttribute('aria-label', `${z.name} : ${fmtTime(z.seconds)}, ${pct} %`);
      seg.addEventListener('click', () => {
        activeZone = activeZone === z.zone ? null : z.zone;
        sync();
      });
      barEl.append(seg);

      const li = document.createElement('li');
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'iz-row';
      row.dataset.zone = String(z.zone);
      row.setAttribute('aria-pressed', 'false');
      row.innerHTML = `<span class="iz-dot" data-zone="${z.zone}" aria-hidden="true"></span>
        <span>${z.name}</span>
        <span class="iz-time">${fmtTime(z.seconds)}</span>
        <span class="iz-pct">${pct} %</span>`;
      row.addEventListener('click', () => {
        activeZone = activeZone === z.zone ? null : z.zone;
        sync();
      });
      li.append(row);
      listEl.append(li);
    });

    sync();
  });
})();
