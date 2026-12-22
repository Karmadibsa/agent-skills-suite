/* Graphique raconté pas à pas : surbrillance de plage sans animer le défilement. */
(() => {
  const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août'];
  const VALUES = [1220, 1290, 1340, 960, 1310, 1680, 1920, 2140];
  const nf = new Intl.NumberFormat('fr-FR');

  document.querySelectorAll('[data-annotated-story]').forEach((root) => {
    const svg = root.querySelector('[data-svg]');
    const callout = root.querySelector('[data-callout]');
    const stepBtns = [...root.querySelectorAll('[data-step]')];
    const prevBtn = root.querySelector('[data-prev]');
    const nextBtn = root.querySelector('[data-next]');
    const allBtn = root.querySelector('[data-all]');

    const h = 210, padX = 22, padY = 26;
    const min = 700, max = 2300;
    let w, pts, pathD;
    const measure = () => {
    w = Math.max(260, Math.round(svg.clientWidth) || 420);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    pts = VALUES.map((v, i) => [
      padX + (i / (VALUES.length - 1)) * (w - padX * 2),
      h - padY - ((v - min) / (max - min)) * (h - padY * 2),
      v,
    ]);
    pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

    };
    measure();

    let activeStep = 0;
    let showAll = false;

    const renderChart = () => {
      let bandHtml = '';
      let focusDotHtml = '';

      if (!showAll) {
        const btn = stepBtns[activeStep];
        const [a, b] = btn.dataset.range.split(',').map(Number);
        const f = Number(btn.dataset.focus);
        const x1 = pts[a][0] - 8;
        const x2 = pts[b][0] + 8;
        const fx = pts[f][0];
        const fy = pts[f][1];

        bandHtml = `<rect x="${x1.toFixed(1)}" y="10" width="${(x2 - x1).toFixed(1)}" height="${h - padY - 6}" rx="6" fill="var(--as-accent)" opacity="0.14"/>`;
        focusDotHtml = `<circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="6" fill="var(--as-accent)" stroke="var(--as-surface)" stroke-width="2"/>`;
        callout.innerHTML = `<strong>${btn.querySelector('strong').textContent}</strong> — ${MONTHS[f]} : ${nf.format(VALUES[f])} visites/jour.`;
      } else {
        callout.innerHTML = `<strong>Vue complète</strong> — de ${nf.format(VALUES[0])} en ${MONTHS[0]} à ${nf.format(VALUES[VALUES.length - 1])} visites/jour en ${MONTHS[MONTHS.length - 1]}.`;
      }

      const labelsHtml = pts.map((p, i) => `<text x="${p[0].toFixed(1)}" y="${h - 4}" text-anchor="middle" font-size="13" fill="var(--as-muted)">${MONTHS[i]}</text>`).join('');
      const dotsHtml = pts.map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="var(--as-series)"/>`).join('');

      const animCls = svg.dataset.drawn ? '' : ' class="as-path-init"';
      svg.dataset.drawn = '1';
      svg.innerHTML = `${bandHtml}
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="var(--as-line)" stroke-width="1"/>
        <path${animCls} pathLength="1" d="${pathD}" fill="none" stroke="var(--as-series)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        ${dotsHtml}
        ${focusDotHtml}
        ${labelsHtml}`;

      stepBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(!showAll && i === activeStep)));
      allBtn.setAttribute('aria-pressed', String(showAll));
    };

    stepBtns.forEach((b, i) => {
      b.addEventListener('click', () => {
        showAll = false;
        activeStep = i;
        renderChart();
      });
    });

    prevBtn.addEventListener('click', () => {
      showAll = false;
      activeStep = (activeStep - 1 + stepBtns.length) % stepBtns.length;
      renderChart();
    });
    nextBtn.addEventListener('click', () => {
      showAll = false;
      activeStep = (activeStep + 1) % stepBtns.length;
      renderChart();
    });
    allBtn.addEventListener('click', () => {
      showAll = !showAll;
      renderChart();
    });

    renderChart();
    let lastW = svg.clientWidth;
    new ResizeObserver(() => { if (svg.clientWidth !== lastW) { lastW = svg.clientWidth; measure(); renderChart(); } }).observe(svg);
  });
})();
