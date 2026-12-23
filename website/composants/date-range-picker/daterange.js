/* Sélecteur de période avec raccourcis, semaine du lundi et comparaison précédente. */
(() => {
  const WEEKDAYS = ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'];
  const MONTHS = [
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
    'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
  ];

  const toISO = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const fromISO = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const diffDays = (a, b) => Math.round((b - a) / 86400000);
  const fmtFR = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;

  document.querySelectorAll('[data-date-range-picker]').forEach((root) => {
    const today = new Date(2026, 11, 8);
    const presetsEl = root.querySelector('[data-presets]');
    const startInput = root.querySelector('[data-start-input]');
    const endInput = root.querySelector('[data-end-input]');
    const compareCb = root.querySelector('[data-compare]');
    const compareInfo = root.querySelector('[data-compare-info]');
    const summaryEl = root.querySelector('[data-summary]');
    const monthsEl = root.querySelector('[data-months]');
    const toggleBtn = root.querySelector('[data-toggle-cal]');
    const prevBtn = root.querySelector('[data-prev]');
    const nextBtn = root.querySelector('[data-next]');

    const PRESETS = [
      { id: '7d', label: '7 derniers jours', range: () => [addDays(today, -6), today] },
      { id: '30d', label: '30 derniers jours', range: () => [addDays(today, -29), today] },
      { id: 'this-month', label: 'Ce mois-ci', range: () => [new Date(today.getFullYear(), today.getMonth(), 1), today] },
      { id: 'last-month', label: 'Mois dernier', range: () => [new Date(today.getFullYear(), today.getMonth() - 1, 1), new Date(today.getFullYear(), today.getMonth(), 0)] },
    ];

    let start = addDays(today, -6);
    let end = today;
    let pickingAnchor = null;
    let activePreset = '7d';
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth() - 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }

    const renderSummary = () => {
      const days = diffDays(start, end) + 1;
      summaryEl.textContent = `Du ${fmtFR(start)} au ${fmtFR(end)} (${days} jour${days > 1 ? 's' : ''})`;
      startInput.value = toISO(start);
      endInput.value = toISO(end);

      if (compareCb.checked) {
        const prevEnd = addDays(start, -1);
        const prevStart = addDays(prevEnd, -(days - 1));
        compareInfo.textContent = `Comparée au ${fmtFR(prevStart)} – ${fmtFR(prevEnd)}`;
        compareInfo.hidden = false;
      } else {
        compareInfo.hidden = true;
      }

      presetsEl.querySelectorAll('.drp-preset').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.id === activePreset));
      });
    };

    const buildMonth = (year, month) => {
      const wrap = document.createElement('div');
      wrap.className = 'drp-month';
      const title = document.createElement('p');
      title.className = 'drp-month-title';
      title.textContent = `${MONTHS[month]} ${year}`;

      const wd = document.createElement('div');
      wd.className = 'drp-weekdays';
      wd.setAttribute('aria-hidden', 'true');
      wd.innerHTML = WEEKDAYS.map((w) => `<span>${w}</span>`).join('');

      const grid = document.createElement('div');
      grid.className = 'drp-grid';
      grid.setAttribute('role', 'group');
      grid.setAttribute('aria-label', `${MONTHS[month]} ${year}`);

      const firstDay = new Date(year, month, 1);
      const offset = (firstDay.getDay() + 6) % 7;
      for (let i = 0; i < offset; i++) {
        grid.append(document.createElement('span'));
      }

      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const sIso = toISO(start);
      const eIso = toISO(end);

      for (let d = 1; d <= daysInMonth; d++) {
        const cur = new Date(year, month, d);
        const iso = toISO(cur);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'drp-day';
        btn.dataset.iso = iso;
        btn.textContent = String(d);
        btn.setAttribute('aria-label', `${d} ${MONTHS[month]} ${year}`);

        if (iso === sIso || iso === eIso) btn.classList.add('is-edge');
        else if (iso > sIso && iso < eIso) btn.classList.add('is-in-range');

        btn.addEventListener('click', () => {
          activePreset = null;
          if (!pickingAnchor) {
            pickingAnchor = cur;
            start = cur;
            end = cur;
          } else {
            if (cur < pickingAnchor) { start = cur; end = pickingAnchor; }
            else { start = pickingAnchor; end = cur; }
            pickingAnchor = null;
          }
          renderAll();
        });

        btn.addEventListener('keydown', (e) => {
          const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key];
          if (!step) return;
          e.preventDefault();
          const targetIso = toISO(addDays(cur, step));
          const targetBtn = monthsEl.querySelector(`.drp-day[data-iso="${targetIso}"]`);
          if (targetBtn) targetBtn.focus();
        });

        grid.append(btn);
      }

      wrap.append(title, wd, grid);
      return wrap;
    };

    const renderMonths = () => {
      monthsEl.innerHTML = '';
      monthsEl.append(buildMonth(viewYear, viewMonth));
      const m2 = (viewMonth + 1) % 12;
      const y2 = viewMonth === 11 ? viewYear + 1 : viewYear;
      monthsEl.append(buildMonth(y2, m2));
    };

    const renderAll = () => {
      renderSummary();
      renderMonths();
    };

    PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'drp-preset';
      btn.dataset.id = p.id;
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        const [a, b] = p.range();
        start = a;
        end = b;
        pickingAnchor = null;
        activePreset = p.id;
        renderAll();
      });
      presetsEl.append(btn);
    });

    const syncFromInputs = () => {
      if (!startInput.value || !endInput.value) return;
      const a = fromISO(startInput.value);
      const b = fromISO(endInput.value);
      if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return;
      start = a <= b ? a : b;
      end = a <= b ? b : a;
      activePreset = null;
      pickingAnchor = null;
      renderAll();
    };
    startInput.addEventListener('change', syncFromInputs);
    endInput.addEventListener('change', syncFromInputs);
    compareCb.addEventListener('change', renderSummary);

    prevBtn.addEventListener('click', () => {
      viewMonth -= 1;
      if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
      renderMonths();
    });
    nextBtn.addEventListener('click', () => {
      viewMonth += 1;
      if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
      renderMonths();
    });

    toggleBtn.addEventListener('click', () => {
      const open = root.classList.toggle('is-cal-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    renderAll();
  });
})();
