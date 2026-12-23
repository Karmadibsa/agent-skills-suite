/* Vue d'ensemble et détail : zoom sur 48 semaines, déplacement pointer/clavier et synchronisation URL. */
(() => {
  const DATA = Array.from({ length: 48 }, (_, i) => {
    const val = Math.round(420 + Math.sin(i / 3.4) * 110 + (i > 26 && i < 34 ? 140 : 0) + (i % 5) * 12);
    const weekDate = new Date(2026, 0, 5 + i * 7);
    const dd = String(weekDate.getDate()).padStart(2, '0');
    const mm = String(weekDate.getMonth() + 1).padStart(2, '0');
    return { idx: i, val, label: `${dd}/${mm}`, iso: `${weekDate.getFullYear()}-${mm}-${dd}` };
  });

  document.querySelectorAll('[data-overview-detail]').forEach((root) => {
    const mainSvg = root.querySelector('[data-main-svg]');
    const miniSvg = root.querySelector('[data-mini-svg]');
    const miniWrap = miniSvg.parentElement;
    const brush = root.querySelector('[data-brush]');
    const labelEl = root.querySelector('[data-range-label]');
    const spanBtns = [...root.querySelectorAll('[data-span]')];

    let start = 20;
    let end = 31;

    const minVal = 280;
    const maxVal = 720;

    const renderMini = () => {
      const w = 600, h = 54, pad = 6;
      const pts = DATA.map((d, i) => [
        pad + (i / (DATA.length - 1)) * (w - pad * 2),
        h - pad - ((d.val - minVal) / (maxVal - minVal)) * (h - pad * 2),
      ]);
      const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      miniSvg.innerHTML = `<path d="${pathD}" fill="none" stroke="var(--od-muted)" stroke-width="1.6" stroke-linecap="round"/>`;
    };

    let drawnMain = false;
    const render = () => {
      const slice = DATA.slice(start, end + 1);
      const w = Math.max(280, Math.round(mainSvg.clientWidth) || 600), h = 180, padX = 12, padY = 24;
      mainSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const pts = slice.map((d, i) => [
        slice.length === 1 ? w / 2 : padX + (i / (slice.length - 1)) * (w - padX * 2),
        h - padY - ((d.val - minVal) / (maxVal - minVal)) * (h - padY * 2),
        d,
      ]);
      const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const dots = pts.length <= 26
        ? pts.map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="var(--od-accent)"/>`).join('')
        : '';
      const animCls = drawnMain ? '' : ' class="od-path-init"';
      drawnMain = true;

      const first = slice[0];
      const mid = slice[Math.floor(slice.length / 2)];
      const last = slice[slice.length - 1];
      mainSvg.innerHTML = `<line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="var(--od-line)" stroke-width="1"/>
        <path${animCls} pathLength="1" d="${pathD}" fill="none" stroke="var(--od-series)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        ${dots}
        <text x="${padX}" y="${h - 4}" font-size="13" fill="var(--od-muted)">${first.label}</text>
        <text x="${w / 2}" y="${h - 4}" text-anchor="middle" font-size="13" fill="var(--od-muted)">${mid.label}</text>
        <text x="${w - padX}" y="${h - 4}" text-anchor="end" font-size="13" fill="var(--od-muted)">${last.label}</text>`;

      const leftPct = (start / (DATA.length - 1)) * 100;
      const widthPct = Math.max(4, ((end - start) / (DATA.length - 1)) * 100);
      brush.style.left = `${leftPct.toFixed(2)}%`;
      brush.style.width = `${widthPct.toFixed(2)}%`;

      const avg = Math.round(slice.reduce((a, d) => a + d.val, 0) / slice.length);
      const count = end - start + 1;
      labelEl.textContent = `Du ${first.label} au ${last.label} (${count} semaines · moyenne ${avg} kWh)`;
      brush.setAttribute('aria-valuemin', '0');
      brush.setAttribute('aria-valuemax', String(DATA.length - 1));
      brush.setAttribute('aria-valuenow', String(start));
      brush.setAttribute('aria-valuetext', `${count} semaines du ${first.label} au ${last.label}`);

      spanBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.span) === count)));
    };

    spanBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const span = Number(btn.dataset.span);
        if (span >= DATA.length) { start = 0; end = DATA.length - 1; }
        else {
          end = Math.min(DATA.length - 1, Math.max(span - 1, end));
          start = Math.max(0, end - span + 1);
        }
        render();
      });
    });

    brush.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      const span = end - start;
      if (e.shiftKey) {
        end = Math.min(DATA.length - 1, Math.max(start + 3, end + delta));
      } else {
        const nextStart = Math.min(DATA.length - 1 - span, Math.max(0, start + delta));
        start = nextStart;
        end = nextStart + span;
      }
      render();
    });

    let dragMode = null;
    let dragOriginX = 0;
    let origStart = 0;
    let origEnd = 0;

    brush.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('[data-handle]');
      dragMode = handle ? handle.dataset.handle : 'move';
      dragOriginX = e.clientX;
      origStart = start;
      origEnd = end;
      try { brush.setPointerCapture(e.pointerId); } catch {}
    });

    brush.addEventListener('pointermove', (e) => {
      if (!dragMode) return;
      const rect = miniWrap.getBoundingClientRect();
      const stepPx = (rect.width || 1) / (DATA.length - 1);
      const dIdx = Math.round((e.clientX - dragOriginX) / stepPx);
      if (dragMode === 'move') {
        const span = origEnd - origStart;
        start = Math.min(DATA.length - 1 - span, Math.max(0, origStart + dIdx));
        end = start + span;
      } else if (dragMode === 'left') {
        start = Math.min(origEnd - 3, Math.max(0, origStart + dIdx));
      } else if (dragMode === 'right') {
        end = Math.max(origStart + 3, Math.min(DATA.length - 1, origEnd + dIdx));
      }
      render();
    });

    const stopDrag = () => { dragMode = null; };
    brush.addEventListener('pointerup', stopDrag);
    brush.addEventListener('pointercancel', stopDrag);

    renderMini();
    render();
    let lastW = mainSvg.clientWidth;
    new ResizeObserver(() => { if (mainSvg.clientWidth !== lastW) { lastW = mainSvg.clientWidth; render(); } }).observe(mainSvg);
  });
})();
