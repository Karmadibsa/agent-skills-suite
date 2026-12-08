/* Entonnoir de conversion : calcul automatique des taux de passage et de la plus grosse perte. */
(() => {
  const STEPS = [
    { name: '1. Visite page produit', count: 4800 },
    { name: '2. Inscription créée', count: 1920 },
    { name: '3. Premier import terminé', count: 672 },
    { name: '4. Partage en équipe', count: 470 },
    { name: '5. Abonnement actif', count: 282 },
  ];

  const nf = new Intl.NumberFormat('fr-FR');

  document.querySelectorAll('[data-funnel-chart]').forEach((root) => {
    const list = root.querySelector('[data-list]');
    const readout = root.querySelector('[data-readout]');
    const first = STEPS[0].count;

    let maxLoss = -1;
    let maxLossIdx = -1;
    STEPS.forEach((s, i) => {
      if (i === 0) return;
      const loss = STEPS[i - 1].count - s.count;
      if (loss > maxLoss) {
        maxLoss = loss;
        maxLossIdx = i;
      }
    });

    let activeIdx = maxLossIdx;

    const updateReadout = () => {
      const s = STEPS[activeIdx];
      const fromStart = ((s.count / first) * 100).toFixed(1).replace('.', ',');
      if (activeIdx === 0) {
        readout.innerHTML = `<strong>${s.name}</strong> : point de départ (${nf.format(s.count)} personnes, 100 %).`;
      } else {
        const prev = STEPS[activeIdx - 1];
        const fromPrev = ((s.count / prev.count) * 100).toFixed(1).replace('.', ',');
        const lost = prev.count - s.count;
        const flag = activeIdx === maxLossIdx ? ' · plus grosse chute du parcours' : '';
        readout.innerHTML = `<strong>${s.name}</strong> : ${nf.format(s.count)} (${fromStart} % du départ, ${fromPrev} % de l'étape précédente ; −${nf.format(lost)} perdus${flag}).`;
      }
    };

    const syncSelected = () => {
      list.querySelectorAll('.fn-step').forEach((btn, i) => {
        btn.setAttribute('aria-pressed', String(i === activeIdx));
      });
      updateReadout();
    };

    STEPS.forEach((s, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fn-step' + (i === maxLossIdx ? ' is-dropoff' : '');
      btn.setAttribute('aria-pressed', String(i === activeIdx));

      const pctStart = (s.count / first) * 100;
      const prevRatio = i === 0 ? 100 : (s.count / STEPS[i - 1].count) * 100;
      const lost = i === 0 ? 0 : STEPS[i - 1].count - s.count;

      const metaText = i === 0
        ? '<span>Base de référence</span><span></span>'
        : `<span>${prevRatio.toFixed(0)} % depuis l'étape précédente</span><span class="${i === maxLossIdx ? 'fn-loss' : ''}">−${nf.format(lost)} (${i === maxLossIdx ? 'plus forte perte' : 'perdus'})</span>`;

      btn.innerHTML = `<div class="fn-row-top">
          <span class="fn-name">${s.name}</span>
          <span class="fn-nums"><strong>${nf.format(s.count)}</strong> · ${pctStart.toFixed(1).replace('.', ',')} %</span>
        </div>
        <div class="fn-track" aria-hidden="true">
          <div class="fn-fill" style="transform:scaleX(${(pctStart / 100).toFixed(3)})"></div>
        </div>
        <div class="fn-meta">${metaText}</div>`;

      const select = () => {
        activeIdx = i;
        syncSelected();
      };
      btn.addEventListener('click', select);
      btn.addEventListener('focus', select);
      li.append(btn);
      list.append(li);
    });

    updateReadout();
  });
})();
