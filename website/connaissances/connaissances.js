/* Manuel vivant Connaissances : Principes fondamentaux vs Conseils pratiques,
   bouton Copier pour mon IA, sommaire collant, cartes de sources et démos live. */
(() => {
  const FICHES = window.CONNAISSANCES_FICHES || [];
  const STYLES_DA = window.CONNAISSANCES_STYLES || [];
  const nbP = FICHES.filter((f) => f.nature !== 'conseil').length;
  const nbC = FICHES.filter((f) => f.nature === 'conseil').length;
  const NATURES = [
    ['tous', 'Tout'],
    ['principe', `Principes (${nbP})`],
    ['conseil', `Conseils (${nbC})`]
  ];
  const DOMAINES = ['Tous', 'Interface', 'Données', 'Méthode'];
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

  async function copyPromptIA(f, btn) {
    const isP = f.nature !== 'conseil';
    const text = [
      `Applique ce ${isP ? 'principe fondamental (non négociable)' : 'conseil pratique selon contexte'} [${f.niveau.replace(/[\[\]]/g, '')}] sur l'interface en cours :`,
      `— ${f.titre}`,
      `Règle : ${f.article[0]?.p || f.resume}`,
      `Mise en œuvre : ${f.article[1]?.p || ''}`,
      `Limite à respecter : ${f.article[2]?.p || ''}`,
      `Référence : ${f.skill.label} (${f.source})`
    ].filter(Boolean).join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = el('textarea', { readonly: '', style: 'position:fixed;opacity:0' });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const orig = btn.textContent;
    btn.textContent = 'Copié pour ton IA ✓';
    setTimeout(() => { btn.textContent = orig; }, 2000);
  }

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
      chapters.push({ heading: chapHeading, chap: currentChapter });
    }

    tocEl.append(el('a', { class: 'toc-link', href: `#${f.id}` },
      el('span', { class: 'toc-num', text: f.num }),
      el('span', { text: f.titre.replace(/\s*\([^)]*\)$/, '') })));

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

    const demoCol = el('aside', { class: 'know-demo-card', 'aria-label': `Composant intégré : ${f.composant.nom}` },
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
        copyBtn),
      el('p', { class: 'know-resume', text: f.resume }),
      el('div', { class: 'know-cols' }, proseCol, demoCol));

    listEl.append(art);
    entries.push({ f, node: art });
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

  function makeDaSwatch(st) {
    const box = el('div', { class: `da-swatch da-sw-${st.id}`, 'aria-hidden': 'true' });
    if (st.id === 'liquid-design') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'da-goo-svg');
      svg.setAttribute('width', '0');
      svg.setAttribute('height', '0');
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const flt = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
      flt.setAttribute('id', 'know-goo-filter');
      const blur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
      blur.setAttribute('in', 'SourceGraphic');
      blur.setAttribute('stdDeviation', '7');
      blur.setAttribute('result', 'blur');
      const mat = document.createElementNS('http://www.w3.org/2000/svg', 'feColorMatrix');
      mat.setAttribute('in', 'blur');
      mat.setAttribute('mode', 'matrix');
      mat.setAttribute('values', '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10');
      flt.append(blur, mat);
      defs.append(flt);
      svg.append(defs);
      const layer = el('div', { class: 'da-goo-layer' },
        el('span', { class: 'da-goo-a' }),
        el('span', { class: 'da-goo-b' }));
      box.append(svg, layer);
    } else if (st.id === 'swiss-flat') {
      box.append(el('span', { class: 'da-sw-block', text: 'Aa' }), el('span', { class: 'da-sw-bar' }));
    } else if (st.id === 'neo-brutalism') {
      box.append(el('span', { class: 'da-sw-brut', text: 'OK' }));
    } else if (st.id === 'editorial-galerie') {
      box.append(el('span', { class: 'da-sw-ed', text: 'Édition' }), el('span', { class: 'da-sw-rule' }));
    } else if (st.id === 'liquid-glass') {
      box.append(el('span', { class: 'da-sw-orb' }), el('span', { class: 'da-sw-pane', text: 'Optique' }));
    } else if (st.id === 'industrial') {
      box.append(el('span', { class: 'da-sw-dial', text: '04.8' }), el('span', { class: 'da-sw-led' }));
    } else if (st.id === 'clinical-utility') {
      box.append(el('span', { class: 'da-sw-row', text: '200 OK · 14 ms' }), el('span', { class: 'da-sw-row', text: 'WCAG AA · 0 err' }));
    } else if (st.id === 'organic-craft') {
      box.append(el('span', { class: 'da-sw-pill', text: 'Atelier' }));
    } else if (st.id === 'terminal-tech') {
      box.append(el('span', { class: 'da-sw-term', text: '[09] 100 %' }));
    } else if (st.id === 'kinetic-typo') {
      box.append(el('span', { class: 'da-sw-kin', text: 'Fluide →' }));
    }
    return box;
  }

  const daRows = [];
  let daSectionHeading = null;
  if (STYLES_DA.length) {
    daSectionHeading = el('h2', {
      class: 'know-chapter-banner da-section-head',
      id: 'repertoire-da',
      text: 'V. Répertoire des 10 styles & Directions Artistiques'
    });
    const daIntro = el('p', {
      class: 'da-intro',
      text: 'Nommer précisément une direction artistique évite le style IA générique. Survolez la vignette Liquid Design pour observer la fusion par tension de surface.'
    });
    listEl.append(daSectionHeading, daIntro);

    tocEl.append(el('p', { class: 'toc-group-title', text: 'V. Styles & Directions Artistiques' }));
    tocEl.append(el('a', { class: 'toc-link', href: '#repertoire-da' },
      el('span', { class: 'toc-num', text: '10' }),
      el('span', { text: 'Répertoire des styles & DA' })));

    STYLES_DA.forEach((st) => {
      const copyBtn = el('button', {
        type: 'button',
        class: 'know-copy-ia',
        text: 'Copier ce brief DA pour mon IA',
        onclick: async (e) => {
          const btn = e.currentTarget;
          try { await navigator.clipboard.writeText(st.prompt); }
          catch {
            const ta = el('textarea', { readonly: '', style: 'position:fixed;opacity:0' });
            ta.value = st.prompt; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
          }
          const orig = btn.textContent;
          btn.textContent = 'Brief DA copié ✓';
          setTimeout(() => { btn.textContent = orig; }, 1800);
        }
      });

      const compLink = st.composant
        ? el('a', { class: 'src-chip src-chip-btn', href: `../composants/#${st.composant}`, text: `Voir le composant ${st.composant} →` })
        : null;

      const row = el('article', { class: 'da-row', id: `da-${st.id}` },
        makeDaSwatch(st),
        el('div', { class: 'da-body' },
          el('div', { class: 'da-top' },
            el('div', {},
              el('span', { class: 'da-num', text: st.num }),
              el('h3', { class: 'da-title', text: st.nom }),
              el('p', { class: 'da-terms', text: st.termes })),
            copyBtn),
          el('p', { class: 'da-resume', text: st.resume }),
          el('p', { class: 'da-tech' }, el('strong', { text: 'Technique : ' }), document.createTextNode(st.technique)),
          el('p', { class: 'da-limit' }, el('strong', { text: 'Limite : ' }), document.createTextNode(st.limite)),
          compLink ? el('div', { class: 'da-links' }, compLink) : null));

      listEl.append(row);
      daRows.push({ st, node: row });
    });
  }

  function applyFilter() {
    const words = norm(qEl.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    const activeChapters = new Set();
    entries.forEach(({ f, node }) => {
      const natOk = activeNature === 'tous' || (f.nature || 'principe') === activeNature;
      const domOk = activeDomain === 'Tous' || f.domaine === activeDomain;
      const hay = norm([f.titre, f.resume, f.domaine, f.composant.nom, f.source, ...f.article.map((a) => `${a.h} ${a.p}`)].join(' '));
      const ok = natOk && domOk && words.every((w) => hay.includes(w));
      node.hidden = !ok;
      if (ok) { shown++; activeChapters.add(f.chapitre); }
    });
    chapters.forEach(({ heading, chap }) => { heading.hidden = !activeChapters.has(chap); });

    let shownDa = 0;
    daRows.forEach(({ st, node }) => {
      const hay = norm([st.nom, st.termes, st.resume, st.technique, st.limite].join(' '));
      const ok = !words.length || words.every((w) => hay.includes(w));
      node.hidden = !ok;
      if (ok) shownDa++;
    });
    if (daSectionHeading) daSectionHeading.hidden = shownDa === 0;

    countEl.textContent = shown === FICHES.length && shownDa === daRows.length
      ? `${FICHES.filter((x) => x.nature !== 'conseil').length} principes fondamentaux + ${FICHES.filter((x) => x.nature === 'conseil').length} conseils + ${daRows.length} styles DA`
      : `${shown} fiches et ${shownDa} styles DA affichés`;
  }

  qEl.addEventListener('input', applyFilter);
  applyFilter();
})();
