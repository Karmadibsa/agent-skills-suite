/* Placement proportionnel mini–médiane–maxi sur une échelle commune (10 à 60 min). */
(() => {
  const ROWS = [
    { name: 'Vélo électrique', min: 16, med: 19, max: 24 },
    { name: 'Tram + marche', min: 22, med: 27, max: 35 },
    { name: 'Bus direct', min: 24, med: 34, max: 52 },
    { name: 'Train régional', min: 18, med: 23, max: 38 },
    { name: 'Voiture (heure creuse)', min: 14, med: 29, max: 56 },
  ];
  const SCALE_MIN = 10, SCALE_MAX = 60;
  const pct = (v) => ((v - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;

  document.querySelectorAll('[data-range-bars]').forEach((root) => {
    const list = root.querySelector('[data-list]');
    const readout = root.querySelector('[data-readout]');

    ROWS.forEach((r) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rb-row';
      btn.setAttribute('aria-label', `${r.name} : entre ${r.min} et ${r.max} minutes, médiane ${r.med} minutes`);

      const left = pct(r.min);
      const width = pct(r.max) - left;
      const med = pct(r.med);

      btn.innerHTML = `<span class="rb-name">${r.name}</span>
        <span class="rb-num">${r.min} min</span>
        <span class="rb-track" aria-hidden="true">
          <span class="rb-span" style="left:${left.toFixed(1)}%;width:${width.toFixed(1)}%"></span>
          <span class="rb-med" style="left:${med.toFixed(1)}%"></span>
        </span>
        <span class="rb-num rb-num-max">${r.max} min</span>`;

      const show = () => {
        readout.innerHTML = `<strong>${r.name}</strong> : mini ${r.min} min · médiane <strong>${r.med} min</strong> · maxi ${r.max} min (amplitude ${r.max - r.min} min)`;
      };
      btn.addEventListener('mouseenter', show);
      btn.addEventListener('focus', show);
      btn.addEventListener('click', show);

      li.append(btn);
      list.append(li);
    });
  });
})();
