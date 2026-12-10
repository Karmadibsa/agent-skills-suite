/* Bibliothèque de 73 composants : espaces de travail réels avec données factices,
   spécimens directs sans cartes (montage paresseux plafonné), transition d'élément partagé et lot. */
(() => {
  const CATALOG = window.COMPONENT_CATALOG || [];
  const LOT_KEY = 'ass-component-lot';

  const $ = (id) => document.getElementById(id);
  const view = $('view');
  const announce = $('announce');
  const reducedMotion = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  function syncIframeTheme(frame, replay = false) {
    const slug = frame.dataset.slug;
    if (!slug) return;
    const theme = currentTheme();
    const stamp = replay ? `&r=${Date.now()}` : '';
    const nextUrl = `${slug}/demo.html?theme=${theme}${stamp}`;
    if (!replay && frame.dataset.loadedTheme === theme && frame.getAttribute('src')) return;
    frame.dataset.loadedTheme = theme;
    frame.src = nextUrl;
  }

  /* ---------- Compteur animé [73] à l'ouverture ---------- */
  const heroCounter = $('comp-hero-count');
  if (heroCounter) {
    heroCounter.textContent = String(CATALOG.length || 73);
    heroCounter.setAttribute('aria-label', heroCounter.textContent);
    if (!reducedMotion() && CATALOG.length) {
      const target = CATALOG.length;
      const start = performance.now();
      const dur = 850;
      const tick = (now) => {
        const k = Math.min(1, (now - start) / dur);
        heroCounter.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
        else heroCounter.textContent = String(target);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ---------- Vitrine « En situation réelle » (3 onglets de contextes complets) ---------- */
  const wsTabs = [...document.querySelectorAll('.ws-tab')];
  const wsPanes = wsTabs.map((t) => $(t.getAttribute('aria-controls')));
  const wsReplayBtn = $('ws-replay');
  let activeWsIndex = 0;

  function loadWorkspacePane(idx, replay = false) {
    const pane = wsPanes[idx];
    if (!pane) return;
    pane.querySelectorAll('iframe.ws-frame').forEach((frame) => syncIframeTheme(frame, replay));
  }

  function selectWorkspace(idx, focusTab = false) {
    activeWsIndex = idx;
    wsTabs.forEach((tab, k) => {
      const on = k === idx;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (wsPanes[k]) wsPanes[k].hidden = !on;
    });
    if (focusTab && wsTabs[idx]) wsTabs[idx].focus();
    loadWorkspacePane(idx, false);
  }

  wsTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectWorkspace(idx, false));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (idx + 1) % wsTabs.length;
      else if (e.key === 'ArrowLeft') next = (idx - 1 + wsTabs.length) % wsTabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = wsTabs.length - 1;
      if (next !== null) { e.preventDefault(); selectWorkspace(next, true); }
    });
  });

  if (wsReplayBtn) {
    wsReplayBtn.addEventListener('click', () => loadWorkspacePane(activeWsIndex, true));
  }
  loadWorkspacePane(0, false);

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const el = (tag, props = {}, ...children) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    n.append(...children.filter(Boolean));
    return n;
  };
  const demoUrl = (c) => new URL(`${c.slug}/demo.html`, location.href).href;

  /* ---------- Prompts ---------- */
  const RULES = [
    "Suis la pile du projet (HTML, CSS et JS sans dépendance si rien n'est imposé) et reprends ses couleurs, polices et espacements.",
    "N'utilise aucun élément d'une autre marque ou d'un autre site : ni icônes, ni polices, ni images, ni code copié ailleurs que dans la démo de référence.",
    "Anime seulement transform et opacity, garde les animations interruptibles ; sur les graphiques, anime le tracé d'entrée (450–850 ms) uniquement sous prefers-reduced-motion: no-preference.",
    "Préserve exactement les proportions, la hiérarchie et les jetons : n'ajoute ni néons, ni dégradés génériques, ni effets verre gratuits, ni cartes imbriquées non demandées.",
    "Vérifie le résultat à la souris, au doigt, au clavier et avec prefers-reduced-motion, puis dis précisément ce que tu as testé et ce qui reste à tester.",
  ];

  function details(c, indent = '') {
    const others = c.terms.slice(1);
    return [
      `${indent}Nom de référence : ${c.terms[0]}${others.length ? ` (aussi appelé : ${others.join(', ')})` : ''}.`,
      c.question ? `${indent}Question à laquelle il répond : « ${c.question} »` : '',
      c.twist ? `${indent}Ce qu'il a de différent : ${c.twist}` : '',
      `${indent}Comportement attendu : ${c.what}`,
      `${indent}À utiliser pour : ${c.use}`,
      `${indent}À éviter : ${c.avoid}`,
      `${indent}Sur téléphone : ${c.phone}`,
      `${indent}Mouvement réduit : ${c.reduced}`,
      `${indent}Clavier et accessibilité : ${c.keyboard}`,
      c.status !== 'ready' && c.note ? `${indent}${c.note}` : '',
      c.status === 'ready' ? `${indent}Démo et code de référence : ${demoUrl(c)}` : '',
    ].filter(Boolean).join('\n');
  }
  const promptFor = (c) => [`Ajoute à ce projet le composant « ${c.name} ».`, '', details(c), '', 'Contraintes :', ...RULES.map((r) => `- ${r}`)].join('\n');
  const promptForLot = (items) => [`Ajoute à ce projet les ${items.length} composants suivants, un par un et dans cet ordre. Termine et vérifie chacun avant de passer au suivant.`, '', ...items.map((c, i) => `${i + 1}. ${c.name}\n${details(c, '   ')}\n`), 'Contraintes communes :', ...RULES.map((r) => `- ${r}`)].join('\n');

  async function copy(text, button, doneLabel = 'Copié ✓') {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = el('textarea', { readonly: '', style: 'position:fixed;opacity:0' });
      ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    const orig = button.textContent;
    button.textContent = doneLabel;
    announce.textContent = doneLabel;
    setTimeout(() => { button.textContent = orig; }, 1500);
  }

  /* ---------- Lot ---------- */
  let lot = [];
  try { lot = JSON.parse(localStorage.getItem(LOT_KEY)) || []; } catch { lot = []; }
  lot = lot.filter((slug) => CATALOG.some((c) => c.slug === slug));

  function saveLot() {
    try { localStorage.setItem(LOT_KEY, JSON.stringify(lot)); } catch {}
    const bar = $('lot-bar');
    bar.hidden = lot.length === 0;
    const items = lot.map((s) => CATALOG.find((c) => c.slug === s));
    $('lot-count').textContent = `${lot.length} composant${lot.length > 1 ? 's' : ''} dans le lot :`;
    $('lot-names').textContent = items.map((c) => c.name).join(', ');
    document.querySelectorAll('.btn-lot').forEach((b) => {
      const inLot = lot.includes(b.dataset.slug);
      b.setAttribute('aria-pressed', inLot);
      b.textContent = inLot ? 'Dans le lot' : 'Ajouter au lot';
    });
  }
  function toggleLot(slug) { lot = lot.includes(slug) ? lot.filter((s) => s !== slug) : [...lot, slug]; saveLot(); }
  $('lot-clear').addEventListener('click', () => { lot = []; saveLot(); announce.textContent = 'Lot vidé'; });
  $('lot-copy').addEventListener('click', (e) => copy(promptForLot(lot.map((s) => CATALOG.find((c) => c.slug === s))), e.currentTarget, 'Prompt du lot copié'));

  /* ---------- Code ---------- */
  async function loadCode(c) {
    const files = [];
    const res = await fetch(`${c.slug}/demo.html`);
    if (!res.ok) throw new Error(res.status);
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const snippet = doc.querySelector('[data-snippet]');
    if (snippet) {
      snippet.removeAttribute('data-snippet');
      files.push({ name: 'HTML', text: snippet.outerHTML.replace(/\n {2}/g, '\n').trim() });
    }
    for (const [label, path] of [['CSS', c.code?.css], ['JS', c.code?.js]]) {
      if (!path) continue;
      const r = await fetch(`${c.slug}/${path}`);
      if (r.ok) files.push({ name: label, text: (await r.text()).trim() });
    }
    return files;
  }

  function codePanel(c, id) {
    const panel = el('div', { class: 'code', id, hidden: '' });
    let loaded = false;
    panel.load = async () => {
      if (loaded) return;
      loaded = true;
      panel.replaceChildren(el('p', { class: 'code-note', text: 'Chargement du code…' }));
      let files;
      try { files = await loadCode(c); }
      catch { panel.replaceChildren(el('p', { class: 'code-note', text: "Ouvrez depuis un serveur local pour charger le code source." })); loaded = false; return; }
      const pre = el('pre', { role: 'tabpanel', tabindex: '0' });
      const code = el('code');
      pre.append(code);
      let current = 0;
      const tabs = files.map((f, i) => el('button', {
        type: 'button', role: 'tab', 'aria-selected': i === 0, text: f.name,
        onclick: () => select(i),
      }));
      function select(i) {
        current = i;
        tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
        code.textContent = files[i].text;
      }
      const copyBtn = el('button', { type: 'button', class: 'btn btn-ghost', text: 'Copier ce fichier', onclick: (e) => copy(files[current].text, e.currentTarget) });
      const single = () => {
        const get = (n) => files.find((f) => f.name === n)?.text || '';
        return ['<!doctype html>', '<html lang="fr">', '<head>', '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', `<title>${c.name}</title>`, '<style>', ':root { color-scheme: light dark; }', get('CSS'), '</style>', '</head>', '<body>', get('HTML'), get('JS') ? `<script>\n${get('JS')}\n<\/script>` : '', '</body>', '</html>'].filter(Boolean).join('\n');
      };
      const singleBtn = el('button', { type: 'button', class: 'btn btn-ghost', text: 'Tout en un fichier', onclick: (e) => copy(single(), e.currentTarget, 'HTML complet copié') });
      panel.replaceChildren(
        el('div', { class: 'code-bar' }, el('div', { class: 'code-tabs', role: 'tablist', 'aria-label': 'Fichiers' }, ...tabs), el('div', { class: 'code-actions' }, singleBtn, copyBtn)),
        pre,
        c.code.note ? el('p', { class: 'code-note', text: c.code.note }) : null,
      );
      select(0);
    };
    return panel;
  }

  function stage(c) {
    const theme = currentTheme();
    const s = el('div', { class: 'stage', 'data-device': 'desktop' });
    const frame = el('iframe', { title: `Démo : ${c.name}`, 'data-slug': c.slug, src: `${c.slug}/demo.html?theme=${theme}` });

    const seg = el('div', { class: 'seg', role: 'group', 'aria-label': "Taille d'écran" });
    for (const [device, label] of [['desktop', 'Ordinateur'], ['phone', 'Téléphone']]) {
      seg.append(el('button', {
        type: 'button', 'aria-pressed': device === 'desktop', text: label,
        onclick: (e) => { s.dataset.device = device; seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); },
      }));
    }

    const replayBtn = el('button', {
      type: 'button', class: 'btn btn-ghost ws-replay', text: '↻ Rejouer',
      onclick: () => syncIframeTheme(frame, true),
    });

    s.append(
      el('div', { class: 'stage-bar' },
        el('div', { class: 'stage-controls' }, seg, replayBtn),
        el('a', { class: 'stage-link', href: `${c.slug}/demo.html?theme=${theme}`, target: '_blank', rel: 'noopener', text: 'Plein écran ↗' })),
      el('div', { class: 'stage-view' }, frame));
    return s;
  }

  /* ---------- Familles & Spécimens directs (zéro carte, zéro multi-DA artificiel) ---------- */
  const INTENTS = [
    ['Comprendre une donnée', 'Graphiques et chiffres animés à l’apparition : écarts, cibles, projections.'],
    ['Se repérer et naviguer', 'Savoir où l’on est, naviguer au clavier, retrouver une action sans surcharge.'],
    ['Saisir et agir', 'Choisir, filtrer, trier, valider d’un geste accessible à la souris, au doigt et au clavier.'],
    ["Informer d'un état", 'Hors ligne, enregistré, annulable, fraîcheur réelle sans couleur seule.'],
    ['Donner du caractère', 'Mouvements GPU ciblés et vivants qui servent un contenu réel, avec option immobile.'],
    ['Écrans complets', 'Mises en page complètes adaptatives prêtes à brancher sur vos jetons.'],
  ];
  const intentOf = (name) => INTENTS.findIndex(([n]) => n === name);
  const slugOf = (name) => norm(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const indexMap = new Map(CATALOG.map((c, idx) => [c.slug, idx + 1]));
  const byIntent = INTENTS.map(([n]) => CATALOG.filter((c) => c.family === n)
    .sort((a, b) => (a.status === 'ready' ? 0 : 1) - (b.status === 'ready' ? 0 : 1)));

  const MAX_MOUNTED = 14;
  const mountedStages = [];

  function scaleStageFrame(stageEl, frame) {
    const w = stageEl.clientWidth || 320;
    const scale = w / 640;
    frame.style.transform = `scale(${scale.toFixed(4)})`;
    stageEl.style.height = `${Math.round(408 * scale)}px`;
  }

  function unmountStage(stageEl) {
    const f = stageEl.querySelector('.specimen-frame');
    if (f) f.remove();
    const idx = mountedStages.indexOf(stageEl);
    if (idx !== -1) mountedStages.splice(idx, 1);
  }

  function mountStage(stageEl) {
    const slug = stageEl.dataset.slug;
    const theme = currentTheme();
    let f = stageEl.querySelector('.specimen-frame');
    if (f) {
      syncIframeTheme(f, false);
      scaleStageFrame(stageEl, f);
      return;
    }
    while (mountedStages.length >= MAX_MOUNTED) {
      const oldest = mountedStages.find((st) => st.dataset.visible !== '1') || mountedStages[0];
      if (!oldest) break;
      unmountStage(oldest);
    }
    f = el('iframe', {
      class: 'specimen-frame',
      tabindex: '-1',
      'aria-hidden': 'true',
      'data-slug': slug,
      'data-loaded-theme': theme,
      title: `Aperçu visuel ${slug}`,
      src: `${slug}/demo.html?theme=${theme}`
    });
    scaleStageFrame(stageEl, f);
    f.addEventListener('load', () => f.classList.add('is-loaded'));
    stageEl.append(f);
    mountedStages.push(stageEl);
  }

  const stageIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const stageEl = entry.target;
      stageEl.dataset.visible = entry.isIntersecting ? '1' : '0';
      if (entry.isIntersecting) mountStage(stageEl);
    });
  }, { rootMargin: '180px 0px', threshold: 0.02 });

  function specimen(c) {
    const ready = c.status === 'ready';
    const num = String(indexMap.get(c.slug) || 0).padStart(2, '0');

    const preview = el('div', { class: 'specimen-stage', 'data-slug': c.slug },
      el('div', { class: 'specimen-ph', text: `N° ${num} · ${c.terms[0]}` }));
    if (ready) stageIO.observe(preview);

    const a = el('a', { class: 'specimen', href: `#${c.slug}`, 'data-slug': c.slug });
    a.append(
      preview,
      el('div', { class: 'specimen-meta' },
        el('div', { class: 'specimen-top' },
          el('span', { class: 'specimen-num', text: `N° ${num}` }),
          el('span', { text: c.terms[0] })),
        el('h3', { class: 'specimen-title', text: c.name }),
        el('p', { class: 'specimen-q', text: c.question ? `« ${c.question} »` : c.what }),
        el('span', { class: 'specimen-cue', text: ready ? 'Inspecter & code →' : 'Fiche →' })),
    );
    return a;
  }

  const indexView = el('div', { class: 'lib-index' });
  const sections = INTENTS.map(([name, desc], i) => {
    const grid = el('div', { class: 'specimen-grid' });
    const cards = byIntent[i].map((c) => { const k = specimen(c); grid.append(k); return k; });
    const count = el('span', { class: 'sec-count' });
    const sec = el('section', { class: 'lib-sec', id: `famille-${slugOf(name)}`, 'aria-labelledby': `h-${slugOf(name)}` },
      el('header', { class: 'sec-head' },
        el('div', {}, el('h2', { id: `h-${slugOf(name)}` }, document.createTextNode(name + ' '), count)),
        el('p', { text: desc })),
      grid);
    return { sec, grid, cards, count, i };
  });
  const empty = el('p', { class: 'empty', hidden: '', text: 'Aucun composant ne correspond. Essayez le nom anglais, par exemple « waterfall » ou « kanban ».' });

  const q = el('input', { type: 'search', id: 'q', placeholder: 'Rechercher parmi 73 composants : line, bar, sankey, kanban…', autocomplete: 'off' });
  const sortSel = el('select', { id: 'lib-sort', class: 'lib-sort', 'aria-label': 'Trier les composants' },
    el('option', { value: 'default', text: 'Tri : Familles' }),
    el('option', { value: 'alpha', text: 'Nom (A → Z)' }),
    el('option', { value: 'num', text: 'Catalogue (#)' }));

  const jump = el('nav', { class: 'lib-jump', 'aria-label': 'Familles' },
    ...INTENTS.map(([n], i) => el('a', { href: `#famille-${slugOf(n)}` }, document.createTextNode(n + ' '), el('span', { text: String(byIntent[i].length) }))));
  const countEl = el('p', { class: 'lib-count', 'aria-live': 'polite' });

  indexView.append(
    el('div', { class: 'lib-tools' },
      el('label', { class: 'lib-search' }, el('span', { class: 'visually-hidden', text: 'Rechercher un composant' }), q),
      sortSel),
    jump, countEl, ...sections.map((s) => s.sec), empty);

  window.addEventListener('ass:theme-change', () => {
    loadWorkspacePane(activeWsIndex, false);
    mountedStages.forEach((stageEl) => {
      const f = stageEl.querySelector('.specimen-frame');
      if (f) syncIframeTheme(f, false);
    });
    const modalFrame = $('comp-dialog')?.querySelector('.stage iframe');
    if (modalFrame) syncIframeTheme(modalFrame, false);
  });

  window.addEventListener('resize', () => {
    mountedStages.forEach((stageEl) => {
      const f = stageEl.querySelector('.specimen-frame');
      if (f) scaleStageFrame(stageEl, f);
    });
  });

  function filterAndSort() {
    const words = norm(q.value).split(/\s+/).filter(Boolean);
    const sortBy = sortSel.value;
    let shown = 0;
    for (const s of sections) {
      const sorted = [...s.cards].sort((ka, kb) => {
        const ca = CATALOG.find((x) => x.slug === ka.dataset.slug);
        const cb = CATALOG.find((x) => x.slug === kb.dataset.slug);
        if (sortBy === 'alpha') return ca.name.localeCompare(cb.name, 'fr');
        if (sortBy === 'num') return indexMap.get(ca.slug) - indexMap.get(cb.slug);
        return byIntent[s.i].indexOf(ca) - byIntent[s.i].indexOf(cb);
      });
      sorted.forEach((k) => s.grid.append(k));

      let n = 0;
      sorted.forEach((k) => {
        const c = CATALOG.find((x) => x.slug === k.dataset.slug);
        const hay = norm([c.name, c.family, c.what, c.question || '', c.slug, ...c.terms].join(' '));
        const ok = words.every((w) => hay.includes(w));
        k.hidden = !ok; if (ok) n++;
      });
      s.sec.hidden = n === 0;
      s.count.textContent = String(n);
      shown += n;
    }
    empty.hidden = shown > 0;
    const ready = CATALOG.filter((c) => c.status === 'ready').length;
    countEl.textContent = shown === CATALOG.length
      ? `${CATALOG.length} composants (${ready} démos live)`
      : `${shown} sur ${CATALOG.length} composants affichés`;
  }
  q.addEventListener('input', filterAndSort);
  sortSel.addEventListener('change', filterAndSort);

  /* ---------- Modale détail avec Transition d'élément partagé ---------- */
  const dialog = $('comp-dialog');
  let activeSlug = null;
  let lastTriggerEl = null;
  let lastTriggerStage = null;
  let pendingTriggerStage = null;
  let busy = false;

  function renderDetailContent(c) {
    const ready = c.status === 'ready';
    const i = intentOf(c.family);
    const sib = byIntent[i];
    const k = sib.indexOf(c);
    const prev = sib[k - 1], next = sib[k + 1];

    const closeBtn = el('button', { type: 'button', class: 'btn btn-ghost dialog-close', 'aria-label': 'Fermer le panneau', text: 'Fermer', onclick: () => closeDialog() });
    const crumbs = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" },
      el('a', { href: '#', text: '73 composants', onclick: (e) => { e.preventDefault(); closeDialog(); } }),
      el('span', { 'aria-hidden': 'true', text: ' / ' }),
      el('a', { href: `#famille-${slugOf(c.family)}`, text: c.family, onclick: (e) => { e.preventDefault(); const fid = `famille-${slugOf(c.family)}`; closeDialog(() => document.getElementById(fid)?.scrollIntoView()); } }));

    const body = el('div', { class: 'dialog-body' });
    body.append(
      el('header', { class: 'detail-head' },
        el('h1', { id: 'd-title', tabindex: '-1', text: c.name }),
        el('p', { class: 'entry-terms' }, el('b', { text: c.terms[0] }), c.terms.length > 1 ? ` · ${c.terms.slice(1).join(' · ')}` : ''),
        el('span', { class: 'ev', text: ready ? 'Démo live' : 'À venir : fiche et prompt prêts' })),
    );
    if (c.question || c.twist) {
      body.append(el('div', { class: 'pitch' },
        c.question ? el('p', { class: 'pitch-q' }, el('span', { text: 'Répond à' }), el('strong', { text: `« ${c.question} »` })) : null,
        c.twist ? el('p', { class: 'pitch-t' }, el('span', { text: 'Pas de côté' }), document.createTextNode(c.twist)) : null));
    }
    if (ready) body.append(stage(c));

    body.append(el('div', { class: 'devices' },
      el('section', {}, el('h2', { text: 'Sur ordinateur' }), el('p', { text: c.what })),
      el('section', {}, el('h2', { text: 'Sur téléphone' }), el('p', { text: c.phone }))));

    const facts = el('dl', { class: 'facts' });
    for (const [t, v] of [['À utiliser pour', c.use], ['À éviter', c.avoid], ['Clavier & lecteur d’écran', c.keyboard], ['Mouvement réduit', c.reduced]]) {
      facts.append(el('div', {}, el('dt', { text: t }), el('dd', { text: v })));
    }
    body.append(facts);
    if (!ready && c.note) body.append(el('p', { class: 'idea-note', text: c.note }));

    const actions = el('div', { class: 'entry-actions' },
      el('button', { type: 'button', class: 'btn btn-primary', text: 'Copier le prompt', onclick: (e) => copy(promptFor(c), e.currentTarget, 'Prompt copié ✓') }),
      el('button', { type: 'button', class: 'btn btn-ghost btn-lot', 'data-slug': c.slug, 'aria-pressed': 'false', text: 'Ajouter au lot', onclick: () => toggleLot(c.slug) }));
    if (!ready && c.issue) actions.append(el('a', { class: 'btn btn-ghost', href: `https://github.com/Karmadibsa/agent-skills-suite/issues/${c.issue}`, text: `Suivi : issue #${c.issue}` }));
    body.append(actions);

    if (ready && c.code) {
      const panel = codePanel(c, `${c.slug}-code`);
      const toggle = el('button', {
        type: 'button', class: 'btn btn-ghost', 'aria-expanded': 'false', 'aria-controls': `${c.slug}-code`, text: 'Voir le code',
        onclick: () => { const open = panel.hidden; panel.hidden = !open; toggle.setAttribute('aria-expanded', open); toggle.textContent = open ? 'Masquer le code' : 'Voir le code'; if (open) panel.load(); },
      });
      actions.insertBefore(toggle, actions.children[1]);
      body.append(panel);
    }

    body.append(el('nav', { class: 'pager', 'aria-label': `Autres composants : ${c.family}` },
      prev ? el('a', { href: `#${prev.slug}`, class: 'pager-prev' }, el('span', { text: 'Précédent' }), el('strong', { text: prev.name })) : el('span'),
      next ? el('a', { href: `#${next.slug}`, class: 'pager-next' }, el('span', { text: 'Suivant' }), el('strong', { text: next.name })) : el('span')));

    dialog.replaceChildren(el('div', { class: 'dialog-top' }, crumbs, closeBtn), body);
    saveLot();
  }

  function findSpecimenStage(slug) {
    return document.querySelector(`.specimen[data-slug="${slug}"] .specimen-stage`);
  }

  function flipAnimateDialog(fromRect, opening) {
    if (!fromRect || typeof dialog.animate !== 'function') return;
    const toRect = dialog.getBoundingClientRect();
    if (!toRect.width || !toRect.height) return;
    const dx = (fromRect.left + fromRect.width / 2) - (toRect.left + toRect.width / 2);
    const dy = (fromRect.top + fromRect.height / 2) - (toRect.top + toRect.height / 2);
    const sx = Math.max(0.25, Math.min(1, fromRect.width / toRect.width));
    const sy = Math.max(0.2, Math.min(1, fromRect.height / toRect.height));
    const fromTf = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    const toTf = 'translate(0, 0) scale(1, 1)';
    dialog.animate(
      opening
        ? [{ transform: fromTf, opacity: 0.4 }, { transform: toTf, opacity: 1 }]
        : [{ transform: toTf, opacity: 1 }, { transform: fromTf, opacity: 0.4 }],
      { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }

  async function openDialog(c) {
    if (busy) return;
    busy = true;
    try {
      activeSlug = c.slug;
      document.title = `${c.name} — Agent Skills Suite`;

      const sourceStage = (pendingTriggerStage && pendingTriggerStage.isConnected)
        ? pendingTriggerStage
        : findSpecimenStage(c.slug);
      pendingTriggerStage = null;
      lastTriggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      lastTriggerStage = sourceStage;

      const canVT = Boolean(document.startViewTransition) && !reducedMotion() && document.visibilityState === 'visible' && sourceStage && !dialog.open;
      if (canVT) {
        let modalTarget = null;
        sourceStage.style.viewTransitionName = 'comp-morph-stage';
        try {
          const vt = document.startViewTransition(() => {
            sourceStage.style.viewTransitionName = '';
            renderDetailContent(c);
            if (!dialog.open) dialog.showModal();
            modalTarget = dialog.querySelector('.stage') || dialog.querySelector('.dialog-body');
            if (modalTarget) modalTarget.style.viewTransitionName = 'comp-morph-stage';
          });
          await vt.finished.catch(() => {});
        } finally {
          sourceStage.style.viewTransitionName = '';
          if (modalTarget) modalTarget.style.viewTransitionName = '';
        }
      } else {
        const fromRect = !reducedMotion() && sourceStage && !dialog.open ? sourceStage.getBoundingClientRect() : null;
        renderDetailContent(c);
        if (!dialog.open) dialog.showModal();
        if (fromRect) flipAnimateDialog(fromRect, true);
      }

      dialog.scrollTop = 0;
      $('d-title')?.focus({ preventScroll: true });
    } finally {
      busy = false;
    }
  }

  function clearHashIfComponent() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (CATALOG.some((x) => x.slug === id)) history.replaceState(null, '', location.pathname + location.search);
  }

  async function closeDialog(after) {
    if (!dialog.open || busy) { if (after) after(); return; }
    busy = true;
    const slug = activeSlug;
    activeSlug = null;
    document.title = '73 composants vivants — Agent Skills Suite';
    clearHashIfComponent();

    const returnStage = (lastTriggerStage && lastTriggerStage.isConnected) ? lastTriggerStage : (slug ? findSpecimenStage(slug) : null);
    const modalTarget = dialog.querySelector('.stage') || dialog.querySelector('.dialog-body');
    const canVT = Boolean(document.startViewTransition) && !reducedMotion() && document.visibilityState === 'visible' && !after && returnStage && modalTarget;

    try {
      if (canVT) {
        modalTarget.style.viewTransitionName = 'comp-morph-stage';
        try {
          const vt = document.startViewTransition(() => {
            modalTarget.style.viewTransitionName = '';
            dialog.close();
            returnStage.style.viewTransitionName = 'comp-morph-stage';
          });
          await vt.finished.catch(() => {});
        } finally {
          modalTarget.style.viewTransitionName = '';
          returnStage.style.viewTransitionName = '';
        }
      } else {
        dialog.close();
      }
      if (after) after();
      else if (lastTriggerEl && lastTriggerEl.isConnected) lastTriggerEl.focus({ preventScroll: true });
    } finally {
      lastTriggerEl = null;
      lastTriggerStage = null;
      busy = false;
    }
  }

  dialog.addEventListener('cancel', (e) => {
    if (busy) { e.preventDefault(); return; }
    if (document.startViewTransition && !reducedMotion() && lastTriggerStage?.isConnected) {
      e.preventDefault();
      closeDialog();
    }
  });

  dialog.addEventListener('close', () => {
    if (activeSlug) {
      activeSlug = null;
      document.title = '73 composants vivants — Agent Skills Suite';
      clearHashIfComponent();
    }
  });

  /* Mémorise le plateau d'origine cliqué pour la transition partagée */
  document.addEventListener('click', (e) => {
    const spec = e.target.closest('.specimen');
    if (spec) {
      pendingTriggerStage = spec.querySelector('.specimen-stage');
      return;
    }
    const inspect = e.target.closest('.ws-inspect');
    if (inspect) {
      pendingTriggerStage = inspect.closest('.ws-panel');
    }
  }, true);

  view.replaceChildren(indexView);
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const c = CATALOG.find((x) => x.slug === id);
    if (c) openDialog(c);
    else {
      if (dialog.open) dialog.close();
      activeSlug = null;
      document.title = '73 composants vivants — Agent Skills Suite';
      if (id) document.getElementById(id)?.scrollIntoView();
    }
    saveLot();
  }
  addEventListener('hashchange', route);
  filterAndSort();
  route();
})();
