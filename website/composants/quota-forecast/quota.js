/* Jauge avec projection : calcul sur fenêtre glissante (7 ou 14 j) et date estimée. */
(() => {
  const QUOTA = 100000;
  const DAY = 15;
  const DAYS_IN_MONTH = 31;

  const SCENARIOS = {
    ok: { used: 39000, rate7: 1900, rate14: 2100 },
    watch: { used: 56000, rate7: 2700, rate14: 2450 },
    over: { used: 68000, rate7: 4200, rate14: 3800 },
  };
  const nf = new Intl.NumberFormat('fr-FR');

  document.querySelectorAll('[data-quota-forecast]').forEach((root) => {
    const meter = root.querySelector('[data-meter]');
    const usedBar = root.querySelector('[data-used]');
    const projBar = root.querySelector('[data-proj]');
    const usedLabel = root.querySelector('[data-used-label]');
    const badge = root.querySelector('[data-state-badge]');
    const sentence = root.querySelector('[data-sentence]');
    const scenBtns = [...root.querySelectorAll('[data-scenario]')];
    const winBtns = [...root.querySelectorAll('[data-window]')];

    let scenario = 'watch';
    let winDays = 7;

    const render = () => {
      const s = SCENARIOS[scenario];
      const daily = winDays === 7 ? s.rate7 : s.rate14;
      const remDays = DAYS_IN_MONTH - DAY;
      const projected = s.used + daily * remDays;

      const usedRatio = Math.min(1, s.used / QUOTA);
      const projRatio = Math.min(1, projected / QUOTA);

      usedBar.style.transform = `scaleX(${usedRatio.toFixed(3)})`;
      projBar.style.transform = `scaleX(${projRatio.toFixed(3)})`;

      const usedPct = Math.round((s.used / QUOTA) * 100);
      const projPct = Math.round((projected / QUOTA) * 100);
      meter.setAttribute('aria-valuenow', String(usedPct));
      usedLabel.textContent = `${nf.format(s.used)} utilisés (${usedPct} %)`;

      let state = 'ok';
      let stateLabel = 'Dans les clous';
      let msg = '';

      if (projected > QUOTA) {
        state = 'over';
        stateLabel = 'Dépassement prévu';
        const daysLeft = Math.max(1, Math.ceil((QUOTA - s.used) / daily));
        const hitDay = Math.min(DAYS_IN_MONTH, DAY + daysLeft);
        msg = `Au rythme des ${winDays} derniers jours (${nf.format(daily)} / j), quota atteint le ${hitDay} décembre (fin de mois projetée à ${projPct} %).`;
      } else if (projected >= QUOTA * 0.85) {
        state = 'watch';
        stateLabel = 'À surveiller';
        msg = `Au rythme des ${winDays} derniers jours (${nf.format(daily)} / j), fin de mois estimée à ${nf.format(projected)} (${projPct} % du quota).`;
      } else {
        state = 'ok';
        stateLabel = 'Dans les clous';
        msg = `Au rythme des ${winDays} derniers jours (${nf.format(daily)} / j), fin de mois estimée à ${nf.format(projected)} (${projPct} % du quota).`;
      }

      root.dataset.state = state;
      badge.textContent = stateLabel;
      sentence.textContent = msg;
      meter.setAttribute('aria-valuetext', `${usedPct} % utilisés — ${stateLabel}. ${msg}`);
    };

    scenBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        scenario = btn.dataset.scenario;
        root.dataset.updated = '';
        scenBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    });

    winBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        winDays = Number(btn.dataset.window);
        root.dataset.updated = '';
        winBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    });

    render();
  });
})();
