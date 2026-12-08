/* Mini-courbes SVG en ligne générées depuis data-values avec résumé accessible et tableau à la demande. */
(() => {
  const buildSvg = (values) => {
    const w = 64, h = 16, pad = 2.5;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pts = values.map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / span) * (h - pad * 2);
      return [x, y, v];
    });
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const last = pts[pts.length - 1];
    return `<svg class="sp-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <path class="sp-path" pathLength="1" d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle class="sp-dot" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.3" fill="currentColor"/>
    </svg>`;
  };

  const describeTrend = (values, periods, unit) => {
    const first = values[0];
    const last = values[values.length - 1];
    const min = Math.min(...values);
    const max = Math.max(...values);
    const pct = first ? Math.round(((last - first) / first) * 100) : 0;
    const dir = pct > 2 ? `en hausse de ${pct} %` : pct < -2 ? `en baisse de ${Math.abs(pct)} %` : 'stable';
    return {
      text: `${dir} sur ${values.length} périodes (de ${first} à ${last} ${unit}, mini ${min}, maxi ${max})`,
      min,
      max,
      periods: periods.length === values.length ? periods : values.map((_, i) => `P${i + 1}`),
    };
  };

  document.querySelectorAll('[data-inline-sparklines]').forEach((root) => {
    const detail = root.querySelector('[data-detail]');
    const detailTitle = root.querySelector('[data-detail-title]');
    const detailSummary = root.querySelector('[data-detail-summary]');
    const detailTable = root.querySelector('[data-detail-table]');
    const closeBtn = root.querySelector('[data-close]');
    const triggers = [...root.querySelectorAll('[data-sparkline]')];

    let activeBtn = null;

    const openDetail = (btn, meta) => {
      activeBtn = btn;
      triggers.forEach((t) => t.setAttribute('aria-expanded', String(t === btn)));
      detailTitle.textContent = btn.dataset.label || 'Détail de la série';
      detailSummary.textContent = meta.text;
      detailTable.innerHTML = `<thead><tr>${meta.periods.map((p) => `<th>${p}</th>`).join('')}</tr></thead>
        <tbody><tr>${meta.values.map((v) => `<td>${v}</td>`).join('')}</tr></tbody>`;
      detail.hidden = false;
    };

    triggers.forEach((btn, idx) => {
      const values = (btn.dataset.values || '').split(',').map(Number).filter((n) => !Number.isNaN(n));
      if (values.length < 2) return;
      const periods = (btn.dataset.periods || '').split(',').filter(Boolean);
      const unit = btn.dataset.unit || '';
      const meta = { ...describeTrend(values, periods, unit), values };

      btn.innerHTML = buildSvg(values);
      btn.setAttribute('aria-label', `${btn.dataset.label || 'Série'} : ${meta.text}`);
      btn.setAttribute('aria-expanded', 'false');

      btn.addEventListener('click', () => {
        if (activeBtn === btn && !detail.hidden) {
          detail.hidden = true;
          btn.setAttribute('aria-expanded', 'false');
          activeBtn = null;
        } else {
          openDetail(btn, meta);
        }
      });

      if (idx === 0) openDetail(btn, meta);
    });

    closeBtn.addEventListener('click', () => {
      detail.hidden = true;
      if (activeBtn) {
        activeBtn.setAttribute('aria-expanded', 'false');
        activeBtn.focus();
        activeBtn = null;
      }
    });
  });
})();
