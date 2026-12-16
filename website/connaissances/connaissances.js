/* Manuel vivant Connaissances : chapitres <details> repliés par défaut pour ne pas intimider,
   Principes fondamentaux vs Conseils pratiques, bouton Copier pour mon IA, sommaire collant, sources et démos live. */
(() => {
  const FICHES = window.CONNAISSANCES_FICHES || [];
  const nbP = FICHES.filter((f) => f.nature !== 'conseil').length;
  const nbC = FICHES.filter((f) => f.nature === 'conseil').length;
  const NATURES = [
    ['tous', 'Tout'],
    ['principe', `Principes (${nbP})`],
    ['conseil', `Conseils (${nbC})`]
  ];
  const DOMAINES = ['Tous', ...new Set(FICHES.map((f) => f.domaine))];
  const CHAPTER_HOOKS = {
    'I. Comment l’œil et le cerveau décident': 'Lois de Hick et Fitts, Gestalt, hauteur d’x et WCAG 1.4.12, sémiotique et clavier.',
    'II. Temps, mouvement et contrôle': 'Les 5 temps et INP, anti-flicker, wayfinding, i18n/RTL (+40 %), contraste OKLCH, microcopie et droit à l’erreur.',
    'III. Données et sincérité — Principes': 'Cibles, fraîcheur réelle, vérité sur les couleurs, confiance calibrée et anti-patterns UX mesurables.',
    'IV. Conseils et choix selon le cas': 'Bullet chart, cascade, simulateurs et matières optiques (Liquid Glass, Acrylic, Mica, Glassmorphism).',
    'V. Mouvement et continuité': 'Les 16 notions Motion, 10 paramètres du Motion Design System, 3 profils, 6 technologies, architecture des moteurs et démos.',
    'VI. Sécurité, confidentialité et fiabilité du code': 'Secrets [REDACTED], données non fiables, concurrence/pipelines sans doublon, RAM (3 clichés), FinOps et builds.',
    'VII. SEO vérifiable, reprise d’existant et qualité': 'HTML indexable vs promesses GEO [N6], refonte réversible, filtres multicritères et revue sans fausse note sur 100.',
    'VIII. Interfaces IA, marque & gouvernance': 'UX et observabilité réelle des agents IA, actifs de marque (DBA), preuves humaines vs personas LLM et 3 paliers d’autonomie.'
  };

  const qEl = document.getElementById('know-q');
  const natureEl = document.getElementById('know-natures');
  const filtersEl = document.getElementById('know-filters');
  const countEl = document.getElementById('know-count');
  const listEl = document.getElementById('know-list');
  const tocEl = document.getElementById('know-toc-nav');
  const toggleAllBtn = document.getElementById('know-toggle-all');

  const srcDlg = document.getElementById('source-dialog');
  const srcNiv = document.getElementById('src-dlg-niv');
  const srcTitle = document.getElementById('src-dlg-title');
  const srcSays = document.getElementById('src-dlg-says');
  const srcApp = document.getElementById('src-dlg-app');
  const srcExt = document.getElementById('src-dlg-ext');
  const srcSkill = document.getElementById('src-dlg-skill');
  const srcClose = document.getElementById('src-dlg-close');

  let activeNature = 'tous';
  let activeDomain = 'Tous';
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    node.append(...children.filter(Boolean));
    return node;
  };

  const { lire, key: LOT_KEY, consigne: promptForLot } = window.selectionConnaissances;

  async function copyPromptIA(f, btn) {
    const text = promptForLot([f]);
    try {
      await navigator.clipboard.writeText(text);
      const old = btn.dataset.label || btn.textContent;
      btn.dataset.label = old;
      btn.textContent = 'Copié ✓';
      lotAnnounce.textContent = 'Consigne copiée';
      setTimeout(() => { btn.textContent = old; }, 2000);
    } catch {
      openBasket(text);
      manualCopy();
    }
  }

  /* ---------- Lot de connaissances (comme le lot de composants) ---------- */
  let lot = lire().map((f) => f.id);
  const lotBar = document.getElementById('know-lot-bar');
  const lotCount = document.getElementById('know-lot-count');
  const lotNames = document.getElementById('know-lot-names');
  const lotAnnounce = document.getElementById('know-announce');

  const basket = document.getElementById('know-basket');
  const prompt = document.getElementById('know-prompt');
  const status = document.getElementById('know-copy-status');
  const clear = document.getElementById('know-lot-clear');
  const open = document.getElementById('know-lot-open');
  const selected = () => lot.map((id) => FICHES.find((f) => f.id === id));
  function openBasket(single) {
    status.textContent = '';
    clear.hidden = !!single;
    document.getElementById('basket-title').textContent = single ? 'Copie manuelle' : 'Ma sélection';
    lotNames.replaceChildren(...(single ? [] : selected().map((f) => el('li', { text: f.titre }))));
    prompt.value = single || promptForLot(selected());
    basket.showModal();
  }
  function manualCopy() {
    prompt.focus();
    prompt.select();
    status.textContent = 'Copie automatique indisponible. Copiez le texte sélectionné.';
  }
  open.onclick = () => openBasket();
  function saveLot() {
    try { localStorage.setItem(LOT_KEY, JSON.stringify(lot)); } catch {}
    if (lotBar) lotBar.hidden = lot.length === 0;
    lotCount.textContent = `${lot.length} fiche${lot.length > 1 ? 's' : ''}`;
    document.querySelectorAll('.know-lot-btn').forEach((b) => {
      const inLot = lot.includes(b.dataset.id);
      b.setAttribute('aria-pressed', String(inLot));
      b.textContent = inLot ? 'Retirer de la sélection' : 'Ajouter à la sélection';
    });
  }
  function toggleLot(id) {
    lot = lot.includes(id) ? lot.filter((x) => x !== id) : [...lot, id];
    saveLot();
    if (lotAnnounce) lotAnnounce.textContent = `${lot.length} connaissance${lot.length > 1 ? 's' : ''} dans le lot`;
  }
  clear.onclick = () => {
    basket.close();
    lot = [];
    saveLot();
    lotAnnounce.textContent = 'Sélection vidée';
    qEl.focus();
  };
  document.getElementById('know-lot-copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(prompt.value);
      status.textContent = 'Consigne copiée';
    } catch { manualCopy(); }
  };

  function openSourceModal(srcObj, skillObj) {
    if (!srcDlg) return;
    srcNiv.textContent = srcObj.niveau || '[N3]';
    srcTitle.textContent = srcObj.label;
    srcSays.textContent = srcObj.ceQuelleDit;
    srcApp.textContent = srcObj.application;
    srcExt.href = srcObj.url;
    srcSkill.href = skillObj.url;
    srcSkill.textContent = `Fiche ${skillObj.label} ↗`;
    srcDlg.showModal();
  }
  if (srcClose && srcDlg) srcClose.addEventListener('click', () => srcDlg.close());

  function syncFrames() {
    const theme = currentTheme();
    listEl.querySelectorAll('iframe[data-slug]').forEach((frame) => {
      const target = `../composants/${frame.dataset.slug}/demo.html?theme=${theme}`;
      if (frame.getAttribute('src') !== target) frame.setAttribute('src', target);
    });
  }
  window.addEventListener('ass:theme-change', syncFrames);

  let currentChapter = null;
  const chapters = [];
  const entries = [];
  const byChap = new Map();
  for (const f of FICHES) {
    if (!byChap.has(f.chapitre)) byChap.set(f.chapitre, []);
    byChap.get(f.chapitre).push(f);
  }

  for (const [chapTitle, items] of byChap.entries()) {
    const pCount = items.filter((x) => x.nature !== 'conseil').length;
    const cCount = items.filter((x) => x.nature === 'conseil').length;
    const countParts = [
      pCount ? `${pCount} principe${pCount > 1 ? 's' : ''}` : '',
      cCount ? `${cCount} conseil${cCount > 1 ? 's' : ''}` : ''
    ].filter(Boolean).join(' · ');

    const body = el('div', { class: 'know-chapter-body' });
    const summary = el('summary', { class: 'know-chapter-summary' },
      el('span', { class: 'know-chapter-main' },
        el('span', { class: 'know-chapter-title', text: chapTitle }),
        CHAPTER_HOOKS[chapTitle] ? el('span', { class: 'know-chapter-hook', text: CHAPTER_HOOKS[chapTitle] }) : null),
      el('span', { class: 'know-chapter-count', text: countParts }));
    const chapDetails = el('details', { class: 'know-chapter' }, summary, body);
    const tocLabel = el('p', { class: 'toc-group-title', text: chapTitle });
    tocEl.append(tocLabel);
    listEl.append(chapDetails);
    currentChapter = { details: chapDetails, body, chap: chapTitle, label: tocLabel, countEl: summary.querySelector('.know-chapter-count') };
    chapters.push(currentChapter);

    items.forEach((f, idx) => {
      const isConseil = f.nature === 'conseil';
      const link = el('a', {
        class: 'toc-link',
        href: `#${f.id}`,
        onclick: () => { chapDetails.open = true; syncToggleAll(); }
      },
        el('span', { class: 'toc-num', text: f.num }),
        el('span', { text: f.titre.replace(/\s*\([^)]*\)$/, '') }));
      tocEl.append(link);

      const sourceChips = (f.sources || []).map((s) =>
        el('button', {
          type: 'button',
          class: 'src-chip src-chip-btn',
          text: `Inspecter : ${s.label} ${s.niveau}`,
          onclick: () => openSourceModal(s, f.skill)
        })
      );
      const extLinks = (f.sources || []).map((s) =>
        el('a', {
          class: 'src-chip',
          href: s.url,
          target: '_blank',
          rel: 'noopener noreferrer',
          text: 'Source directe ↗'
        })
      );
      const skillChip = el('a', {
        class: 'src-chip',
        href: f.skill.url,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: `${f.skill.label} ↗`
      });

      const tableNode = f.tableau
        ? el('div', { class: 'know-table-wrap' },
            el('table', { class: 'know-table' },
              f.tableau.caption ? el('caption', { text: f.tableau.caption }) : null,
              el('thead', {}, el('tr', {}, ...f.tableau.headers.map((h) => el('th', { scope: 'col', text: h })))),
              el('tbody', {}, ...f.tableau.rows.map((row) => el('tr', {}, ...row.map((cell, ci) => ci === 0 ? el('th', { scope: 'row', text: cell }) : el('td', { text: cell })))))))
        : null;

      const proseCol = el('div', { class: 'know-prose' },
        ...f.article.map((sec) => el('section', { class: 'know-sec' }, el('h4', { text: sec.h }), el('p', { text: sec.p }))),
        tableNode,
        el('div', { class: 'know-sources-bar' }, ...sourceChips, ...extLinks, skillChip));

      let sideCol;
      if (f.composant?.motion) {
        sideCol = window.creerDemoMouvement(f.composant.motion, el);
      } else if (f.composant) {
        sideCol = el('aside', { class: 'know-demo-card', 'aria-label': `Composant intégré : ${f.composant.nom}` },
          el('div', { class: 'know-demo-top' },
            el('span', { class: 'know-demo-ctx', text: f.composant.contexte || f.composant.nom }),
            el('a', { class: 'know-demo-link', href: `../composants/#${f.composant.slug}`, text: 'Voir fiche & code →' })),
          el('iframe', {
            class: 'know-frame',
            'data-slug': f.composant.slug,
            title: `Démo : ${f.composant.nom}`,
            loading: idx < 1 ? 'eager' : 'lazy',
            src: `../composants/${f.composant.slug}/demo.html?theme=${currentTheme()}`
          }),
          el('p', { class: 'know-demo-foot', text: `${f.composant.nom} — ${f.composant.legende}` }));
      } else {
        sideCol = el('aside', { class: 'know-check-card', 'aria-label': `Contrôle vérifiable : ${f.titre}` },
          el('div', { class: 'know-demo-top' },
            el('span', { class: 'know-demo-ctx', text: f.skill.label }),
            el('a', { class: 'know-demo-link', href: f.skill.url, target: '_blank', rel: 'noopener noreferrer', text: 'Lire la fiche ↗' })),
          el('dl', { class: 'know-check-list' },
            el('div', {}, el('dt', { text: 'Règle vérifiable' }), el('dd', { text: f.controle.regle })),
            el('div', {}, el('dt', { text: 'Comment contrôler' }), el('dd', { text: f.controle.verif })),
            el('div', {}, el('dt', { text: 'À éviter' }), el('dd', { text: f.controle.eviter }))));
      }

      const copyBtn = el('button', {
        type: 'button',
        class: 'know-copy-ia',
        text: 'Copier pour mon IA',
        onclick: (e) => copyPromptIA(f, e.currentTarget)
      });
      const lotBtn = el('button', {
        type: 'button',
        class: 'know-copy-ia know-lot-btn',
        'data-id': f.id,
        'aria-pressed': 'false',
        text: 'Ajouter à la sélection',
        onclick: () => toggleLot(f.id)
      });

      const art = el('article', { class: 'know-entry', id: f.id },
        el('header', { class: 'know-entry-head' },
          el('div', {},
            el('div', { class: 'know-entry-meta' },
              el('span', {
                class: `nature-badge ${isConseil ? 'nature-conseil' : 'nature-principe'}`,
                text: `${isConseil ? 'CONSEIL' : 'PRINCIPE'} · ${f.num}`
              }),
              el('span', { text: f.domaine }),
              el('span', { class: 'ev', text: f.niveau })),
            el('h3', { text: f.titre })),
          el('div', { class: 'know-entry-actions' }, copyBtn, lotBtn)),
        el('p', { class: 'know-resume', text: f.resume }),
        el('div', { class: 'know-cols' }, proseCol, sideCol));

      body.append(art);
      entries.push({ f, node: art, link, chapDetails });
    });
  }

  function syncToggleAll() {
    if (!toggleAllBtn) return;
    const visible = chapters.filter((c) => !c.details.hidden);
    const allOpen = visible.length > 0 && visible.every((c) => c.details.open);
    toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
    toggleAllBtn.textContent = allOpen ? 'Tout replier' : 'Tout déplier';
  }
  chapters.forEach(({ details }) => details.addEventListener('toggle', syncToggleAll));
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const visible = chapters.filter((c) => !c.details.hidden);
      const expand = !visible.every((c) => c.details.open);
      visible.forEach((c) => { c.details.open = expand; });
      syncToggleAll();
    });
  }

  function openChapterForHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return false;
    const entry = entries.find((e) => e.f.id === id);
    if (!entry) return false;
    entry.chapDetails.open = true;
    syncToggleAll();
    return true;
  }
  window.addEventListener('hashchange', openChapterForHash);

  if (natureEl) {
    NATURES.forEach(([val, label]) => {
      natureEl.append(el('button', {
        type: 'button',
        class: 'know-pill',
        'data-nature': val,
        'aria-pressed': String(val === activeNature),
        text: label,
        onclick: () => {
          activeNature = val;
          natureEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.nature === activeNature)));
          applyFilter();
        }
      }));
    });
  }

  DOMAINES.forEach((dom) => {
    filtersEl.append(el('button', {
      type: 'button',
      class: 'know-pill',
      'aria-pressed': String(dom === activeDomain),
      text: dom,
      onclick: () => {
        activeDomain = dom;
        filtersEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === activeDomain)));
        applyFilter();
      }
    }));
  });

  function applyFilter() {
    const words = norm(qEl.value).split(/\s+/).filter(Boolean);
    const filtering = words.length > 0 || activeNature !== 'tous' || activeDomain !== 'Tous';
    let shown = 0;
    const activeChapters = new Map();
    entries.forEach(({ f, node, link }) => {
      const natOk = activeNature === 'tous' || (f.nature || 'principe') === activeNature;
      const domOk = activeDomain === 'Tous' || f.domaine === activeDomain;
      const hay = norm([
        f.titre,
        f.resume,
        f.domaine,
        f.composant?.nom || '',
        f.controle?.regle || '',
        f.source,
        ...f.article.map((a) => `${a.h} ${a.p}`)
      ].join(' '));
      const ok = natOk && domOk && words.every((w) => hay.includes(w));
      node.hidden = link.hidden = !ok;
      if (ok) {
        shown++;
        activeChapters.set(f.chapitre, (activeChapters.get(f.chapitre) || 0) + 1);
      }
    });
    const hasHashTarget = Boolean(location.hash && entries.some((e) => `#${e.f.id}` === location.hash && !e.node.hidden));
    chapters.forEach(({ details, chap, label }) => {
      const visibleCount = activeChapters.get(chap) || 0;
      details.hidden = label.hidden = visibleCount === 0;
      if (filtering && visibleCount > 0) details.open = true;
      else if (!filtering && !hasHashTarget) details.open = false;
    });
    if (hasHashTarget) openChapterForHash();
    syncToggleAll();
    document.getElementById('know-empty').hidden = shown !== 0;
    countEl.textContent = shown === FICHES.length
      ? `${nbP} principes fondamentaux + ${nbC} conseils pratiques`
      : `${shown} sur ${FICHES.length} entrées affichées`;
  }

  function resetFilters() {
    qEl.value = '';
    activeNature = 'tous';
    activeDomain = 'Tous';
    natureEl?.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.nature === 'tous')));
    filtersEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === 'Tous')));
    applyFilter();
  }
  document.getElementById('know-reset').onclick = () => { resetFilters(); qEl.focus(); };
  document.querySelectorAll('.know-shortcuts a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (document.getElementById(link.hash.slice(1))?.hidden) resetFilters();
      const targetEntry = entries.find((e) => `#${e.f.id}` === link.hash);
      if (targetEntry) {
        targetEntry.chapDetails.open = true;
        syncToggleAll();
      }
    });
  });
  qEl.addEventListener('input', applyFilter);
  applyFilter();
  openChapterForHash();
  saveLot();
})();
