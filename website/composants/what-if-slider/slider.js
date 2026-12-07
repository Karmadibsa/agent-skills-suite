/* Simulateur à curseur — calcul séparé, comparaison avec la situation actuelle, reset. */
(() => {
  function monthsToReach(target, monthly) {
    return monthly > 0 ? Math.ceil(target / monthly) : 0;
  }

  document.querySelectorAll('[data-whatif]').forEach((root) => {
    const target = Number(root.dataset.target) || 6000;
    const baseSave = Number(root.dataset.baseSave) || 200;
    const baseMonths = monthsToReach(target, baseSave);

    const input = root.querySelector('[data-wi-input]');
    const out = root.querySelector('[data-wi-out]');
    const summary = root.querySelector('[data-wi-summary]');
    const resetBtn = root.querySelector('[data-wi-reset]');
    const basePath = root.querySelector('[data-wi-base]');
    const simPath = root.querySelector('[data-wi-sim]');
    if (!input || !out || !summary || !simPath || !basePath) return;

    const maxMonths = monthsToReach(target, Number(input.min) || 50);
    const xFor = (m) => 20 + (Math.min(m, maxMonths) / maxMonths) * 384;
    basePath.setAttribute('d', `M20 130 L${xFor(baseMonths).toFixed(1)} 20`);

    let timer = null;
    const update = (announce) => {
      const val = Number(input.value);
      const months = monthsToReach(target, val);
      const diff = baseMonths - months;
      out.textContent = `${val} € / mois`;
      simPath.setAttribute('d', `M20 130 L${xFor(months).toFixed(1)} 20`);
      if (resetBtn) resetBtn.hidden = val === baseSave;

      let deltaText = 'situation actuelle';
      if (diff > 0) deltaText = `${diff} mois plus tôt`;
      else if (diff < 0) deltaText = `${Math.abs(diff)} mois plus tard`;

      const text = `En mettant ${val} € / mois de côté, objectif atteint en ${months} mois (${deltaText}).`;
      if (announce) {
        clearTimeout(timer);
        timer = setTimeout(() => {
          summary.innerHTML = '';
          summary.append(
            'En mettant ',
            Object.assign(document.createElement('strong'), { textContent: `${val} €` }),
            ' / mois de côté, objectif atteint en ',
            Object.assign(document.createElement('strong'), { textContent: `${months} mois` }),
            ` (${deltaText}).`
          );
        }, 120);
      } else {
        summary.textContent = text;
      }
    };

    input.addEventListener('input', () => update(true));
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        input.value = String(baseSave);
        update(true);
        input.focus();
      });
    }
    update(true);
  });
})();
