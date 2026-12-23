/* Construction SVG dynamique d'une cascade à partir des étapes de variation. */
(() => {
  const STEPS = [
    { label: 'Départ', delta: 4200, type: 'total' },
    { label: 'Ventes', delta: 1400, type: 'up' },
    { label: 'Loyer', delta: -1150, type: 'down' },
    { label: 'Achats', delta: -480, type: 'down' },
    { label: 'Épargne', delta: -600, type: 'down' },
    { label: 'Reste', delta: 3370, type: 'total' },
  ];

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, text = '') => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    if (text) n.textContent = text;
    return n;
  };
  const fmt = (n, signed = false) => {
    const abs = Math.abs(n).toLocaleString('fr-FR');
    if (!signed) return `${abs} €`;
    return `${n >= 0 ? '+' : '−'}${abs} €`;
  };

  document.querySelectorAll('[data-waterfall]').forEach((root) => {
    const svg = root.querySelector('.wf-svg');
    const readout = root.querySelector('.wf-readout');
    let last = 0;
    const draw = () => {
    // Le dessin suit la largeur réelle : les textes gardent leur taille sur téléphone
    const TW = Math.max(300, Math.round(svg.clientWidth) || 600);
    if (TW === last) return;
    last = TW;
    svg.setAttribute('viewBox', `0 0 ${TW} 260`);
    svg.replaceChildren();
    const padL = TW < 420 ? 0 : 24, padR = padL, padT = 28, padB = 34;
    const W = TW - padL - padR, H = 260 - padT - padB;
    const maxV = 6000;
    const y = (v) => padT + H - (v / maxV) * H;
    const stepW = W / STEPS.length;
    const barW = Math.min(54, stepW * 0.58);

    svg.append(el('line', { x1: padL, y1: y(0), x2: TW - padR, y2: y(0), class: 'wf-grid' }));

    let running = 0;
    let prevEndY = null;
    let prevEndX = null;

    STEPS.forEach((s, idx) => {
      const start = s.type === 'total' ? 0 : running;
      const end = s.type === 'total' ? s.delta : running + s.delta;
      running = s.type === 'total' ? s.delta : end;

      const yTop = y(Math.max(start, end));
      const yBot = y(Math.min(start, end));
      const cx = padL + idx * stepW + stepW / 2;
      const bx = cx - barW / 2;

      if (prevEndY !== null) {
        svg.append(el('line', { x1: prevEndX, y1: prevEndY, x2: bx, y2: prevEndY, class: 'wf-link' }));
      }
      prevEndY = y(end);
      prevEndX = bx + barW;

      const valText = s.type === 'total' ? fmt(s.delta, false) : fmt(s.delta, true);
      const bar = el('rect', {
        x: bx, y: yTop, width: barW, height: Math.max(4, yBot - yTop), rx: 4,
        class: `wf-bar is-${s.type}`, tabindex: 0, role: 'button',
        'aria-label': `${s.label} : ${valText}, solde après étape ${fmt(end, false)}`,
      });
      const inspect = () => {
        readout.innerHTML = `<strong>${s.label}</strong> : ${valText} · Solde à ce point : <strong>${fmt(end, false)}</strong>`;
      };
      bar.addEventListener('mouseenter', inspect);
      bar.addEventListener('focus', inspect);
      bar.addEventListener('click', inspect);

      svg.append(
        bar,
        el('text', { x: cx, y: yTop - 8, class: 'wf-val' }, TW < 420 ? valText.replace(/\s€$/, '') : valText),
        el('text', { x: cx, y: 260 - 10, class: 'wf-lbl' }, s.label),
      );
    });
    };
    draw();
    new ResizeObserver(draw).observe(svg);
  });
})();
