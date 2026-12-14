/* Manuel vivant Connaissances : Principes fondamentaux vs Conseils pratiques,
   bouton Copier pour mon IA, sommaire collant, cartes de sources et démos live. */
(() => {
  const FICHES = window.CONNAISSANCES_FICHES || [];
  const nbP = FICHES.filter((f) => f.nature !== 'conseil').length;
  const nbC = FICHES.filter((f) => f.nature === 'conseil').length;
  const NATURES = [
    ['tous', 'Tout'],
    ['principe', `Principes (${nbP})`],
    ['conseil', `Conseils (${nbC})`]
  ];
  const DOMAINES = ['Tous', ...new Set(FICHES.map(f => f.domaine))];
  const qEl = document.getElementById('know-q');
  const natureEl = document.getElementById('know-natures');
  const filtersEl = document.getElementById('know-filters');
  const countEl = document.getElementById('know-count');
  const listEl = document.getElementById('know-list');
  const tocEl = document.getElementById('know-toc-nav');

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

  const ficheBlock = (f, indent = '') => [
    `${indent}— ${f.titre} (${f.nature !== 'conseil' ? 'principe non négociable' : 'conseil selon contexte'}, ${f.niveau})`,
    `${indent}Règle : ${f.article[0]?.p || f.resume}`,
    f.article[1]?.p ? `${indent}Mise en œuvre : ${f.article[1].p}` : '',
    f.article[2]?.p ? `${indent}Limite à respecter : ${f.article[2].p}` : '',
    `${indent}Référence : ${f.skill.label} (${f.source})`
  ].filter(Boolean).join('\n');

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
  const LOT_KEY = 'ass-knowledge-lot';
  let lot = [];
  try { lot = JSON.parse(localStorage.getItem(LOT_KEY)) || []; } catch { lot = []; }
  lot = [...new Set(Array.isArray(lot) ? lot : [])].filter((id) => FICHES.some((f) => f.id === id));
  const lotBar = document.getElementById('know-lot-bar');
  const lotCount = document.getElementById('know-lot-count');
  const lotNames = document.getElementById('know-lot-names');
  const lotAnnounce = document.getElementById('know-announce');

  const promptForLot = (items) => {
    const p = items.filter((f) => f.nature !== 'conseil');
    const c = items.filter((f) => f.nature === 'conseil');
    return [
      'Vérifie ces connaissances sur l’interface en cours. Explique ce que tu as changé, testé ou laissé de côté.',
      ...(items.some(f => f.composant.motion) ? ['Pour chaque mouvement choisi, applique la convention du projet. Si rien n’est décidé, propose une fois le geste et une alternative immédiate pour validation. Préserve le focus et respecte la réduction de mouvement.'] : []),
      ...(p.length ? ['', `Principes fondamentaux à respecter partout (${p.length}) :`, ...p.map((f) => ficheBlock(f, '  '))] : []),
      ...(c.length ? ['', `Conseils pratiques à appliquer si le contexte s'y prête (${c.length}) :`, ...c.map((f) => ficheBlock(f, '  '))] : []),
      '',
      'En cas de conflit, le niveau de preuve le plus solide (N1 > N2 > … > N6) l\'emporte.'
    ].join('\n');
  };

  const basket = document.getElementById('know-basket');
  const prompt = document.getElementById('know-prompt');
  const status = document.getElementById('know-copy-status');
  const clear = document.getElementById('know-lot-clear');
  const open = document.getElementById('know-lot-open');
  const selected = () => lot.map(id => FICHES.find(f => f.id === id));
  function openBasket(single) {
    status.textContent = '';
    clear.hidden = !!single;
    document.getElementById('basket-title').textContent = single ? 'Copie manuelle' : 'Ma sélection';
    lotNames.replaceChildren(...(single ? [] : selected().map(f => el('li', {text:f.titre}))));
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

  let currentChapter = '';
  const chapters = [];
  const entries = [];

  FICHES.forEach((f, idx) => {
    const isConseil = f.nature === 'conseil';
    if (f.chapitre !== currentChapter) {
      currentChapter = f.chapitre;
      const chapHeading = el('h2', { class: 'know-chapter-banner', text: currentChapter });
      listEl.append(chapHeading);
      tocEl.append(el('p', { class: 'toc-group-title', text: currentChapter }));
      chapters.push({ heading: chapHeading, chap: currentChapter, label:tocEl.lastElementChild });
    }

    const link = el('a', { class: 'toc-link', href: `#${f.id}` },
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

    const proseCol = el('div', { class: 'know-prose' },
      ...f.article.map((sec) => el('section', { class: 'know-sec' }, el('h4', { text: sec.h }), el('p', { text: sec.p }))),
      el('div', { class: 'know-sources-bar' }, ...sourceChips, ...extLinks, skillChip));

    const demoCol = f.composant.motion ? window.creerDemoMouvement(f.composant.motion, el) : el('aside', { class: 'know-demo-card', 'aria-label': `Composant intégré : ${f.composant.nom}` },
      el('div', { class: 'know-demo-top' },
        el('span', { class: 'know-demo-ctx', text: f.composant.contexte || f.composant.nom }),
        el('a', { class: 'know-demo-link', href: `../composants/#${f.composant.slug}`, text: 'Voir fiche & code →' })),
      el('iframe', {
        class: 'know-frame',
        'data-slug': f.composant.slug,
        title: `Démo : ${f.composant.nom}`,
        loading: idx < 2 ? 'eager' : 'lazy',
        src: `../composants/${f.composant.slug}/demo.html?theme=${currentTheme()}`
      }),
      el('p', { class: 'know-demo-foot', text: `${f.composant.nom} — ${f.composant.legende}` }));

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
      text: 'Ajouter au lot',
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
      el('div', { class: 'know-cols' }, proseCol, demoCol));

    listEl.append(art);
    entries.push({ f, node: art, link });
  });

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
    let shown = 0;
    const activeChapters = new Set();
    entries.forEach(({ f, node, link }) => {
      const natOk = activeNature === 'tous' || (f.nature || 'principe') === activeNature;
      const domOk = activeDomain === 'Tous' || f.domaine === activeDomain;
      const hay = norm([f.titre, f.resume, f.domaine, f.composant.nom, f.source, ...f.article.map((a) => `${a.h} ${a.p}`)].join(' '));
      const ok = natOk && domOk && words.every((w) => hay.includes(w));
      node.hidden = link.hidden = !ok;
      if (ok) { shown++; activeChapters.add(f.chapitre); }
    });
    chapters.forEach(({ heading, chap, label }) => { heading.hidden = label.hidden = !activeChapters.has(chap); });
    document.getElementById('know-empty').hidden = shown !== 0;
    countEl.textContent = shown === FICHES.length
      ? `${FICHES.filter((x) => x.nature !== 'conseil').length} principes fondamentaux + ${FICHES.filter((x) => x.nature === 'conseil').length} conseils pratiques`
      : `${shown} sur ${FICHES.length} entrées affichées`;
  }

  function resetFilters() {
    qEl.value = '';
    natureEl.firstElementChild.click();
    filtersEl.firstElementChild.click();
  }
  document.getElementById('know-reset').onclick = () => { resetFilters(); qEl.focus(); };
  document.querySelectorAll('.know-shortcuts a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      if (document.getElementById(link.hash.slice(1))?.hidden) resetFilters();
    });
  });
  qEl.addEventListener('input', applyFilter);
  applyFilter();
  saveLot();
})();
