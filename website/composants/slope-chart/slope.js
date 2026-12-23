/* Slope chart interactif entre T1 et T4 avec croisements et focus clavier. */
(() => {
  const DATA = [
    { name: 'Mobile', before: 42, after: 74 },
    { name: 'Web app', before: 68, after: 61 },
    { name: 'API', before: 56, after: 82 },
    { name: 'Export PDF', before: 79, after: 54 },
    { name: 'Recherche', before: 34, after: 49 },
  ];

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, text = '') => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    if (text) n.textContent = text;
    return n;
  };

  document.querySelectorAll('[data-slope]').forEach((root) => {
    const svg = root.querySelector('.sl-svg');
    const readout = root.querySelector('.sl-readout');
    let last = 0;
    const draw = () => {
    // Le dessin suit la largeur réelle : les textes gardent leur taille sur téléphone
    const TW = Math.max(280, Math.round(svg.clientWidth) || 560);
    if (TW === last) return;
    last = TW;
    svg.setAttribute('viewBox', `0 0 ${TW} 280`);
    svg.replaceChildren();
    const x1 = TW < 420 ? 112 : 165, x2 = TW - (TW < 420 ? 84 : 165), padT = 36, padB = 22;
    const H = 280 - padT - padB;
    const y = (v) => padT + H - ((v - 25) / 65) * H;

    svg.append(
      el('text', { x: x1, y: 18, class: 'sl-col' }, 'T1 (score %)'),
      el('text', { x: x2, y: 18, class: 'sl-col' }, 'T4 (score %)'),
      el('line', { x1, y1: padT, x2: x1, y2: 280 - padB, class: 'sl-axis' }),
      el('line', { x1: x2, y1: padT, x2: x2, y2: 280 - padB, class: 'sl-axis' }),
    );

    const rows = DATA.map((d, idx) => {
      const diff = d.after - d.before;
      const cls = diff >= 0 ? 'is-up' : 'is-down';
      const sign = diff >= 0 ? '+' : '−';
      const y1 = y(d.before), y2 = y(d.after);

      const g = el('g', {
        class: `sl-row ${cls}`,
        tabindex: 0,
        role: 'button',
        'aria-label': `${d.name} · ${d.before}% ${d.after}% (${sign}${Math.abs(diff)}) points`,
      });
      g.style.setProperty('--i', String(idx));
      g.append(
        el('line', { x1, y1, x2, y2, class: 'sl-stroke', pathLength: '1' }),
        el('circle', { cx: x1, cy: y1, r: 5, class: 'sl-dot' }),
        el('circle', { cx: x2, cy: y2, r: 5, class: 'sl-dot' }),
        el('text', { x: x1 - 12, y: y1 + 4, class: 'sl-txt', 'text-anchor': 'end' }, `${d.name} · ${d.before}%`),
        el('text', { x: x2 + 12, y: y2 + 4, class: 'sl-txt', 'text-anchor': 'start' }, `${d.after}% (${sign}${Math.abs(diff)})`),
      );
      svg.append(g);
      return { g, d, diff, sign };
    });

    function select(activeRow) {
      rows.forEach(({ g }) => {
        g.classList.toggle('is-active', Boolean(activeRow && g === activeRow.g));
        g.classList.toggle('is-dim', Boolean(activeRow && g !== activeRow.g));
      });
      if (activeRow) {
        const { d, diff, sign } = activeRow;
        readout.innerHTML = `<strong>${d.name}</strong> : T1 ${d.before} % → T4 ${d.after} % (<strong>${sign}${Math.abs(diff)} pts</strong>)`;
      } else {
        readout.textContent = 'Survolez ou tabulez sur un canal pour comparer ses deux mesures.';
      }
    }

    rows.forEach((row) => {
      row.g.addEventListener('mouseenter', () => select(row));
      row.g.addEventListener('focus', () => select(row));
      row.g.addEventListener('click', () => select(row));
    });
    svg.onmouseleave = () => select(null);
    };
    draw();
    new ResizeObserver(draw).observe(svg);
  });
})();
