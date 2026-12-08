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
    const dotButtons = [];

    VALUES.forEach((v, i) => {
      const xPct = (v / MAX_VAL) * 100;
      let yOffset = 0;
      const offsets = [0, -14, 14, -26, 26, -34, 34];
      for (const cand of offsets) {
        const clash = placed.some((p) => Math.abs(p.x - xPct) < 2.8 && Math.abs(p.y - cand) < 12);
        if (!clash) { yOffset = cand; break; }
      }
      placed.push({ x: xPct, y: yOffset });

      const btn = document.createElement('button');
      btn.type = 'button';
      const isYou = i === YOU_INDEX;
      btn.className = 'ps-dot' + (isYou ? ' is-you' : '');
      btn.style.left = `${xPct.toFixed(1)}%`;
      btn.style.top = `calc(50% + ${yOffset}px)`;
      btn.setAttribute('aria-label', isYou ? `Votre dossier : ${v} heures` : `Dossier comparable : ${v} heures`);

      const show = () => {
        if (isYou) {
          readout.innerHTML = `<strong>Votre dossier : ${v} h</strong> (plus rapide que ${fasterPct} % du groupe ; médiane ${med} h).`;
        } else {
          readout.innerHTML = `<strong>Dossier comparable : ${v} h</strong> (zone habituelle entre ${p25} h et ${p75} h).`;
        }
      };

      btn.addEventListener('click', show);
      btn.addEventListener('focus', show);
      btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const nextIdx = (i + (e.key === 'ArrowRight' ? 1 : -1) + dotButtons.length) % dotButtons.length;
        dotButtons[nextIdx].focus();
      });

      dotsEl.append(btn);
      dotButtons.push(btn);
    });
  });
})();
