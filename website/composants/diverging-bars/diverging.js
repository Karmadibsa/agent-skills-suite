/* Barres divergentes avec tri par écart ou ordre d'origine et lecture textuelle complète. */
(() => {
  const ROWS = [
    { name: 'Atelier Lyon', delta: 18 },
    { name: 'Support', delta: 9 },
    { name: 'Logistique', delta: -6 },
    { name: 'Boutique Nord', delta: -19 },
    { name: 'Partenaires', delta: 14 },
    { name: 'Atelier Ouest', delta: -11 },
  ];
  const MAX = 25;
  const fmtSigned = (v) => (v > 0 ? `+${v} %` : v < 0 ? `−${Math.abs(v)} %` : '0 %');

  document.querySelectorAll('[data-diverging]').forEach((root) => {
    const list = root.querySelector('[data-list]');
    const readout = root.querySelector('[data-readout]');
    const sortBtns = [...root.querySelectorAll('[data-sort]')];

    let sortMode = 'delta';
    let selectedName = ROWS[0].name;

    const getOrdered = () => (sortMode === 'delta'
      ? ROWS.slice().sort((a, b) => b.delta - a.delta)
      : ROWS.slice());

    const describe = (r) => {
      const dir = r.delta >= 0 ? 'au-dessus' : 'en dessous';
      return `${r.name} : ${fmtSigned(r.delta)} (${Math.abs(r.delta)} points ${dir} de l'objectif)`;
    };

    const render = () => {
      list.innerHTML = '';
      const ordered = getOrdered();

      ordered.forEach((r) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dv-row';
        btn.setAttribute('aria-pressed', String(r.name === selectedName));
        btn.setAttribute('aria-label', describe(r));

        const ratio = Math.min(1, Math.abs(r.delta) / MAX).toFixed(3);
        const leftBar = r.delta < 0 ? `<div class="dv-bar is-neg" style="transform:scaleX(${ratio})"></div>` : '';
        const rightBar = r.delta > 0 ? `<div class="dv-bar is-pos" style="transform:scaleX(${ratio})"></div>` : '';

        btn.innerHTML = `<span class="dv-name">${r.name}</span>
          <span class="dv-track" aria-hidden="true">
            <span class="dv-half">${leftBar}</span>
            <span class="dv-zero"></span>
            <span class="dv-half">${rightBar}</span>
          </span>
          <span class="dv-val ${r.delta >= 0 ? 'is-pos' : 'is-neg'}">${fmtSigned(r.delta)}</span>`;

        const pick = () => {
          selectedName = r.name;
          list.querySelectorAll('.dv-row').forEach((rowBtn) => {
            rowBtn.setAttribute('aria-pressed', String(rowBtn === btn));
          });
          const dir = r.delta >= 0 ? 'au-dessus' : 'en dessous';
          readout.innerHTML = `<strong>${r.name}</strong> : ${fmtSigned(r.delta)} (${Math.abs(r.delta)} points ${dir} de l'objectif).`;
        };
        btn.addEventListener('click', pick);
        btn.addEventListener('focus', pick);
        li.append(btn);
        list.append(li);
      });

      const current = ordered.find((r) => r.name === selectedName) || ordered[0];
      const dir = current.delta >= 0 ? 'au-dessus' : 'en dessous';
      readout.innerHTML = `<strong>${current.name}</strong> : ${fmtSigned(current.delta)} (${Math.abs(current.delta)} points ${dir} de l'objectif).`;
    };

    sortBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        sortMode = btn.dataset.sort;
        sortBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    });

    render();
  });
})();
