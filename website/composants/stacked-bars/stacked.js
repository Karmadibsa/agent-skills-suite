/* Barres empilées interactives : légende isolante, détail du jour et tableau accessible. */
(() => {
  const CATS = [
    { id: 'travail', label: 'Travail' },
    { id: 'reunions', label: 'Réunions' },
    { id: 'messages', label: 'Messages' },
    { id: 'autres', label: 'Autres' },
  ];
  const DAYS = [
    { day: 'Lun', full: 'Lundi', travail: 4.5, reunions: 1.5, messages: 1.0, autres: 0.5 },
    { day: 'Mar', full: 'Mardi', travail: 3.5, reunions: 2.5, messages: 1.5, autres: 0.5 },
    { day: 'Mer', full: 'Mercredi', travail: 5.0, reunions: 1.0, messages: 1.0, autres: 0.5 },
    { day: 'Jeu', full: 'Jeudi', travail: 3.0, reunions: 3.0, messages: 1.5, autres: 0.5 },
    { day: 'Ven', full: 'Vendredi', travail: 4.0, reunions: 1.5, messages: 1.0, autres: 0.5 },
    { day: 'Sam', full: 'Samedi', travail: 1.5, reunions: 0.0, messages: 0.5, autres: 0.5 },
    { day: 'Dim', full: 'Dimanche', travail: 1.0, reunions: 0.0, messages: 0.5, autres: 0.0 },
  ];

  const sumDay = (d) => CATS.reduce((acc, c) => acc + d[c.id], 0);
  const MAX_TOTAL = Math.max(...DAYS.map(sumDay));
  const fmt = (v) => v.toFixed(1).replace('.', ',');

  document.querySelectorAll('[data-stacked-bars]').forEach((root) => {
    const legendEl = root.querySelector('[data-legend]');
    const barsEl = root.querySelector('[data-bars]');
    const readout = root.querySelector('[data-readout]');
    const tableEl = root.querySelector('[data-table]');

    let activeCat = null;
    let activeDayIdx = 3;

    const renderReadout = () => {
      const d = DAYS[activeDayIdx];
      const total = sumDay(d);
      if (activeCat) {
        const cat = CATS.find((c) => c.id === activeCat);
        const val = d[activeCat];
        const share = total ? Math.round((val / total) * 100) : 0;
        readout.innerHTML = `<strong>${d.full}</strong> · ${cat.label} : <strong>${fmt(val)} h</strong> (${share} % des ${fmt(total)} h du jour)`;
      } else {
        const parts = CATS.map((c) => `${c.label} ${fmt(d[c.id])} h`).join(' · ');
        readout.innerHTML = `<strong>${d.full} (${fmt(total)} h)</strong> : ${parts}`;
      }
    };

    const syncHighlight = () => {
      barsEl.querySelectorAll('.sb-seg').forEach((seg) => {
        seg.classList.toggle('is-dim', Boolean(activeCat && seg.dataset.cat !== activeCat));
      });
      legendEl.querySelectorAll('.sb-leg-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.cat === activeCat));
      });
      barsEl.querySelectorAll('.sb-col').forEach((col, i) => {
        col.setAttribute('aria-pressed', String(i === activeDayIdx));
      });
      renderReadout();
    };

    CATS.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sb-leg-btn';
      btn.dataset.cat = c.id;
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `<span class="sb-swatch" data-cat="${c.id}" aria-hidden="true"></span><span>${c.label}</span>`;
      btn.addEventListener('click', () => {
        activeCat = activeCat === c.id ? null : c.id;
        syncHighlight();
      });
      legendEl.append(btn);
    });

    DAYS.forEach((d, idx) => {
      const total = sumDay(d);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sb-col';
      btn.setAttribute('aria-pressed', String(idx === activeDayIdx));
      btn.setAttribute('aria-label', `${fmt(total)} ${d.day}. ${d.full} : ${fmt(total)} heures au total`);

      const segsHtml = CATS.map((c) => {
        const h = (d[c.id] / MAX_TOTAL) * 100;
        return `<span class="sb-seg" data-cat="${c.id}" style="height:${h.toFixed(1)}%"></span>`;
      }).join('');

      btn.innerHTML = `<span class="sb-total">${fmt(total)}</span>
        <span class="sb-stack" aria-hidden="true">${segsHtml}</span>
        <span class="sb-day">${d.day}</span>`;

      const pick = () => {
        activeDayIdx = idx;
        syncHighlight();
      };
      btn.addEventListener('click', pick);
      btn.addEventListener('focus', pick);
      barsEl.append(btn);
    });

    tableEl.innerHTML = `<thead><tr><th>Jour</th>${CATS.map((c) => `<th>${c.label}</th>`).join('')}<th>Total</th></tr></thead>
      <tbody>${DAYS.map((d) => `<tr><td>${d.full}</td>${CATS.map((c) => `<td>${fmt(d[c.id])} h</td>`).join('')}<td><strong>${fmt(sumDay(d))} h</strong></td></tr>`).join('')}</tbody>`;

    renderReadout();
  });
})();
