/* Frise à zoom sémantique sur 36 événements : Années -> Mois -> Jours. */
(() => {
  const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  const EVENTS = Array.from({ length: 36 }, (_, i) => {
    const year = 2024 + Math.floor(i / 12);
    const month = (i * 3) % 12;
    const day = 4 + ((i * 5) % 22);
    return {
      id: `ev-${i + 1}`,
      year,
      month,
      day,
      title: `Jalon v${Math.floor(i / 4) + 1}.${i % 4}`,
      detail: i % 3 === 0 ? 'Publication majeure et notes' : 'Correctif et mesure qualité',
    };
  });

  const LEVELS = ['year', 'month', 'day'];

  document.querySelectorAll('[data-semantic-timeline]').forEach((root) => {
    const track = root.querySelector('[data-track]');
    const levelLabel = root.querySelector('[data-level-label]');
    const readout = root.querySelector('[data-readout]');
    const zoomBtns = [...root.querySelectorAll('[data-zoom]')];
    const inBtn = root.querySelector('[data-zoom-in]');
    const outBtn = root.querySelector('[data-zoom-out]');

    let level = 'year';
    let focusYear = null;
    let focusMonth = null;

    const getGroups = () => {
      if (level === 'year') {
        const byY = new Map();
        EVENTS.forEach((e) => {
          if (!byY.has(e.year)) byY.set(e.year, []);
          byY.get(e.year).push(e);
        });
        return [...byY.entries()].map(([y, list]) => ({
          label: String(y),
          badge: `${list.length} événements`,
          meta: `${list[0].title} → ${list[list.length - 1].title}`,
          drill: () => { focusYear = y; level = 'month'; render(); },
        }));
      }

      if (level === 'month') {
        const filtered = focusYear ? EVENTS.filter((e) => e.year === focusYear) : EVENTS;
        const byM = new Map();
        filtered.forEach((e) => {
          const k = `${e.year}-${e.month}`;
          if (!byM.has(k)) byM.set(k, { year: e.year, month: e.month, list: [] });
          byM.get(k).list.push(e);
        });
        return [...byM.values()].map((g) => ({
          label: `${MONTHS[g.month]} ${g.year}`,
          badge: `${g.list.length} événement${g.list.length > 1 ? 's' : ''}`,
          meta: g.list[0].title,
          drill: () => { focusYear = g.year; focusMonth = g.month; level = 'day'; render(); },
        }));
      }

      const filtered = EVENTS.filter((e) => (!focusYear || e.year === focusYear) && (focusMonth === null || e.month === focusMonth));
      return filtered.map((e) => ({
        label: `${e.day} ${MONTHS[e.month].toLowerCase()} ${e.year}`,
        badge: e.title,
        meta: e.detail,
        drill: () => {
          readout.innerHTML = `<strong>${e.day} ${MONTHS[e.month].toLowerCase()} ${e.year} · ${e.title}</strong> — ${e.detail}.`;
        },
      }));
    };

    const render = () => {
      const groups = getGroups();
      track.innerHTML = '';

      const levelNames = { year: 'Années', month: 'Mois', day: 'Jours' };
      const scope = focusYear ? (focusMonth !== null ? ` · ${MONTHS[focusMonth]} ${focusYear}` : ` · ${focusYear}`) : '';
      levelLabel.textContent = `Niveau : ${levelNames[level]}${scope} (${groups.length})`;

      zoomBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.zoom === level)));
      outBtn.disabled = level === 'year';
      inBtn.disabled = level === 'day';

      groups.forEach((g) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'szt-item';
        btn.innerHTML = `<span class="szt-badge">${g.badge}</span><strong>${g.label}</strong><span class="szt-item-meta">${g.meta}</span>`;
        btn.addEventListener('click', g.drill);
        track.append(btn);
      });
    };

    zoomBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        level = btn.dataset.zoom;
        if (level === 'year') { focusYear = null; focusMonth = null; }
        if (level === 'month') { focusMonth = null; }
        render();
      });
    });

    inBtn.addEventListener('click', () => {
      const idx = LEVELS.indexOf(level);
      if (idx < LEVELS.length - 1) { level = LEVELS[idx + 1]; render(); }
    });
    outBtn.addEventListener('click', () => {
      const idx = LEVELS.indexOf(level);
      if (idx > 0) {
        level = LEVELS[idx - 1];
        if (level === 'year') { focusYear = null; focusMonth = null; }
        if (level === 'month') { focusMonth = null; }
        render();
      }
    });

    root.addEventListener('keydown', (e) => {
      if (e.key === '+' || e.key === '=') { e.preventDefault(); inBtn.click(); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); outBtn.click(); }
    });

    render();
  });
})();
