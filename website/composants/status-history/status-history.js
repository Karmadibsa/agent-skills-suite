/* Historique d'état en barrettes — génération déterministe, navigation clavier (flèches) et détail du jour. */
(() => {
  const DAYS = [
    { d: '8 nov.', s: 'ok', msg: 'Aucune anomalie relevée' },
    { d: '18 nov.', s: 'warn', msg: 'Ralentissement API de 14 min (latence p95 à 920 ms)' },
    { d: '2 déc.', s: 'down', msg: 'Interruption partielle de 8 min après déploiement (corrigée)' },
  ];

  document.querySelectorAll('[data-status-history]').forEach((root) => {
    const barsEl = root.querySelector('[data-sh-bars]');
    const detailEl = root.querySelector('[data-sh-detail]');
    if (!barsEl || !detailEl) return;

    const total = 30;
    const entries = [];
    for (let i = 0; i < total; i++) {
      let state = 'ok';
      let note = 'Fonctionnement normal (99,98 %)';
      if (i === 10) { state = 'warn'; note = DAYS[1].msg; }
      if (i === 24) { state = 'down'; note = DAYS[2].msg; }
      const label = `Jour J-${total - i}`;
      entries.push({ label, state, note });
    }

    const buttons = entries.map((e, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sh-bar';
      b.dataset.state = e.state;
      b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', i === total - 1 ? 'true' : 'false');
      b.tabIndex = i === total - 1 ? 0 : -1;
      const stateName = e.state === 'ok' ? 'Normal' : e.state === 'warn' ? 'Ralentissement' : 'Panne';
      b.setAttribute('aria-label', `${e.label} : ${stateName} — ${e.note}`);
      b.title = `${e.label} : ${stateName}`;
      b.style.setProperty('--i', String(i));
      barsEl.append(b);
      return b;
    });

    const select = (idx, focus = false) => {
      const i = Math.max(0, Math.min(buttons.length - 1, idx));
      buttons.forEach((b, k) => {
        b.setAttribute('aria-selected', String(k === i));
        b.tabIndex = k === i ? 0 : -1;
      });
      const e = entries[i];
      const stateName = e.state === 'ok' ? 'Normal' : e.state === 'warn' ? 'Ralentissement' : 'Panne';
      detailEl.textContent = `${e.label} — ${stateName} : ${e.note}.`;
      if (focus) buttons[i].focus();
    };

    buttons.forEach((b, i) => {
      b.addEventListener('click', () => select(i, false));
      b.addEventListener('keydown', (ev) => {
        if (ev.key === 'ArrowRight') { ev.preventDefault(); select(i + 1, true); }
        else if (ev.key === 'ArrowLeft') { ev.preventDefault(); select(i - 1, true); }
        else if (ev.key === 'Home') { ev.preventDefault(); select(0, true); }
        else if (ev.key === 'End') { ev.preventDefault(); select(buttons.length - 1, true); }
      });
    });
  });
})();
