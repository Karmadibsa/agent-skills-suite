/* Bande de centiles : empilement en essaim sans chevauchement et calcul P25/P50/P75. */
(() => {
  const VALUES = [
    9, 11, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 24, 24,
    25, 26, 27, 29, 30, 31, 33, 35, 38, 41, 44, 48, 52, 56,
  ];
  const YOU_INDEX = 3;
  const MAX_VAL = 60;

  const quantile = (sorted, q) => {
    const pos = (sorted.length - 1) * q;
    const base = Math.floor(pos);
    const rest = pos - base;
    return sorted[base + 1] !== undefined
      ? sorted[base] + rest * (sorted[base + 1] - sorted[base])
      : sorted[base];
  };

  document.querySelectorAll('[data-percentile-strip]').forEach((root) => {
    const headline = root.querySelector('[data-headline]');
    const iqrEl = root.querySelector('[data-iqr]');
    const dotsEl = root.querySelector('[data-dots]');
    const p25El = root.querySelector('[data-p25]');
    const medEl = root.querySelector('[data-med]');
    const p75El = root.querySelector('[data-p75]');
    const readout = root.querySelector('[data-readout]');

    const sorted = VALUES.slice().sort((a, b) => a - b);
    const p25 = Math.round(quantile(sorted, 0.25));
    const med = Math.round(quantile(sorted, 0.5));
    const p75 = Math.round(quantile(sorted, 0.75));
    const youVal = VALUES[YOU_INDEX];
    const fasterPct = Math.round((sorted.filter((v) => v > youVal).length / sorted.length) * 100);

    headline.textContent = `Plus rapide que ${fasterPct} % des ${sorted.length} dossiers comparables`;
    p25El.textContent = `P25 : ${p25} h`;
    medEl.textContent = `Médiane : ${med} h`;
    p75El.textContent = `P75 : ${p75} h`;

    const leftPct = (p25 / MAX_VAL) * 100;
    const rightPct = (p75 / MAX_VAL) * 100;
    iqrEl.style.left = `${leftPct.toFixed(1)}%`;
    iqrEl.style.width = `${(rightPct - leftPct).toFixed(1)}%`;

    const placed = [];
    const points = [];

    VALUES.forEach((v, i) => {
      const xPct = (v / MAX_VAL) * 100;
      let yOffset = 0;
      const offsets = [0, -14, 14, -26, 26, -34, 34];
      for (const cand of offsets) {
        const clash = placed.some((p) => Math.abs(p.x - xPct) < 2.8 && Math.abs(p.y - cand) < 12);
        if (!clash) { yOffset = cand; break; }
      }
      placed.push({ x: xPct, y: yOffset });

      const point = document.createElement('span');
      point.className = 'ps-dot' + (i === YOU_INDEX ? ' is-you' : '');
      point.style.left = `${xPct.toFixed(1)}%`;
      point.style.top = `calc(50% + ${yOffset}px)`;
      dotsEl.append(point);
      points.push(point);
    });

    // Des points de 12 px sont trop petits pour le doigt : la bande entière est un seul curseur,
    // qui choisit le point le plus proche du geste.
    let choisi = YOU_INDEX;
    const montrer = (i) => {
      choisi = Math.max(0, Math.min(VALUES.length - 1, i));
      const v = VALUES[choisi], toi = choisi === YOU_INDEX;
      points.forEach((p, k) => p.classList.toggle('is-on', k === choisi));
      dotsEl.setAttribute('aria-valuenow', String(v));
      dotsEl.setAttribute('aria-valuetext', `${toi ? 'Votre dossier' : 'Dossier comparable'} : ${v} heures`);
      readout.innerHTML = toi
        ? `<strong>Votre dossier : ${v} h</strong> (plus rapide que ${fasterPct} % du groupe ; médiane ${med} h).`
        : `<strong>Dossier comparable : ${v} h</strong> (zone habituelle entre ${p25} h et ${p75} h).`;
    };
    const proche = (e) => {
      const d = points.map((p) => { const r = p.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); });
      montrer(d.indexOf(Math.min(...d)));
    };
    dotsEl.addEventListener('pointerdown', proche);
    dotsEl.addEventListener('pointermove', proche);
    dotsEl.addEventListener('focus', () => montrer(choisi));
    dotsEl.addEventListener('keydown', (e) => {
      const i = { ArrowRight: choisi + 1, ArrowUp: choisi + 1, ArrowLeft: choisi - 1, ArrowDown: choisi - 1, Home: 0, End: VALUES.length - 1 }[e.key];
      if (i == null) return;
      e.preventDefault();
      montrer(i);
    });
  });
})();
