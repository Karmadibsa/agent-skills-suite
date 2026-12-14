/* Bibliothèque de composants : spécimens directs sans cartes cadrés à 100 %,
   personnalisation en direct avec injection dans le prompt IA,
   transition d'élément partagé vers la modale et lot. */
(() => {
  const CATALOG = window.COMPONENT_CATALOG || [];
  const STYLES = window.DESIGN_STYLES || [];
  const TOTAL = CATALOG.length;
  const DEFAULT_TITLE = `${TOTAL} composants vivants — Agent Skills Suite`;
  const LOT_KEY = 'ass-component-lot';

  const $ = (id) => document.getElementById(id);
  const view = $('view');
  const announce = $('announce');
  const reducedMotion = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  let activeCatalogDa = 'default';
  const getCatalogDa = () => (activeCatalogDa !== 'default' ? STYLES.find((s) => s.id === activeCatalogDa) || null : null);

  function applyDaToFrame(frame, stageEl = null) {
    if (!frame) return;
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.documentElement) return;
      const root = doc.documentElement;
      const da = getCatalogDa();
      if (da) {
        root.setAttribute('data-da', da.id);
        root.setAttribute('data-theme', da.mode);
        root.style.colorScheme = da.mode;
      } else {
        const theme = currentTheme();
        root.removeAttribute('data-da');
        root.setAttribute('data-theme', theme);
        root.style.colorScheme = theme;
      }
      window.studio.customizeFrame(frame);
    } catch (_) {}
    if (stageEl) {
      delete frame.dataset.cw;
      delete frame.dataset.ch;
      fitSpecimenFrame(stageEl, frame);
    }
  }

  function syncIframeTheme(frame, replay = false) {
    const slug = frame.dataset.slug;
    if (!slug) return;
    const da = getCatalogDa();
    const theme = da ? da.mode : currentTheme();
    const stamp = replay ? `&r=${Date.now()}` : '';
    const nextUrl = `${slug}/demo.html?theme=${theme}${stamp}`;
    if (!replay && frame.dataset.loadedTheme === theme && frame.getAttribute('src')) {
      applyDaToFrame(frame);
      return;
    }
    frame.dataset.loadedTheme = theme;
    frame.src = nextUrl;
  }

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

  function makeSearchIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', '11'); c.setAttribute('cy', '11'); c.setAttribute('r', '7');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'm20 20-3.5-3.5');
    svg.append(c, p);
    return svg;
  }

  /* ---------- Personnalisation contextuelle + injection dans le prompt IA ---------- */
  const ACCENT_PRESETS = [
    { id: 'default', label: 'Thème du site', hex: null, ink: null },
    { id: 'signal', label: 'Signal', hex: '#C82323', ink: '#FFFFFF' },
    { id: 'laiton', label: 'Laiton', hex: '#EAB86B', ink: '#080D10' },
    { id: 'cobalt', label: 'Cobalt', hex: '#1D4ED8', ink: '#FFFFFF' },
    { id: 'emeraude', label: 'Émeraude', hex: '#0F766E', ink: '#FFFFFF' },
    { id: 'corail', label: 'Corail', hex: '#D9480F', ink: '#FFFFFF' },
    { id: 'prune', label: 'Prune', hex: '#7E22CE', ink: '#FFFFFF' },
  ];

  const customStates = new Map();

  function contrastInk(hex) {
    const m = /^#([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return '#FFFFFF';
    const n = parseInt(m[1], 16);
    const chan = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    const lum = 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
    return lum > 0.36 ? '#080D10' : '#FFFFFF';
  }

  function defaultCustomState(c) {
    const params = {};
    for (const ctrl of c.controls || []) params[ctrl.id] = String(ctrl.default);
    return { customHex: '#1D4ED8', params };
  }

  function getCustomState(c) {
    if (!customStates.has(c.slug)) customStates.set(c.slug, defaultCustomState(c));
    return customStates.get(c.slug);
  }

  function resolveAccent(val, customHex) {
    if (!val || val === 'default') return null;
    if (val === 'custom') return { label: `Perso ${customHex.toUpperCase()}`, hex: customHex.toUpperCase(), ink: contrastInk(customHex) };
    return ACCENT_PRESETS.find((p) => p.id === val) || null;
  }

  function customPromptLines(c) {
    if (!Array.isArray(c.controls) || !c.controls.length) return [];
    const st = getCustomState(c);
    const lines = [];

    for (const ctrl of c.controls) {
      const val = String(st.params[ctrl.id] ?? ctrl.default);
      if (val === String(ctrl.default)) continue;

      if (ctrl.type === 'accent') {
        const acc = resolveAccent(val, st.customHex);
        if (acc) lines.push(`- ${ctrl.label} : ${acc.label} (--ui-accent: ${acc.hex}; --ui-accent-text: ${acc.ink}).`);
        continue;
      }

      let readable = `${val}${ctrl.unit || ''}`;
      if (ctrl.type === 'segmented' && ctrl.options) {
        readable = ctrl.options.find((o) => String(o.value) === val)?.label || readable;
      } else if (ctrl.type === 'toggle') {
        readable = val === String(ctrl.onValue) ? (ctrl.onLabel || 'Activé') : (ctrl.offLabel || 'Désactivé');
      }
      const tech = ctrl.cssVar ? `${ctrl.cssVar}: ${val}${ctrl.unit || ''}` : `${ctrl.attr}="${val}"`;
      lines.push(`- ${ctrl.label} : ${readable} (${tech}).`);
    }
    return lines;
  }

  function applyCustomizations(frame, c) {
    if (!Array.isArray(c.controls) || !c.controls.length) return;
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.documentElement) return;
      const root = doc.documentElement;
      const st = getCustomState(c);

      for (const ctrl of c.controls) {
        const val = String(st.params[ctrl.id] ?? ctrl.default);
        if (ctrl.type === 'accent') {
          const acc = resolveAccent(val, st.customHex);
          if (acc) {
            root.style.setProperty('--ui-accent', acc.hex);
            root.style.setProperty('--ui-accent-text', acc.ink);
            root.style.setProperty('--ui-chart-1', acc.hex);
          } else {
            root.style.removeProperty('--ui-accent');
            root.style.removeProperty('--ui-accent-text');
            root.style.removeProperty('--ui-chart-1');
          }
          continue;
        }

        const targets = (!ctrl.target || ctrl.target === ':root') ? [root] : [...doc.querySelectorAll(ctrl.target)];
        for (const t of targets) {
          if (ctrl.cssVar) {
            if (val === String(ctrl.default)) t.style.removeProperty(ctrl.cssVar);
            else t.style.setProperty(ctrl.cssVar, `${val}${ctrl.unit || ''}`);
          } else if (ctrl.attr) {
            t.setAttribute(ctrl.attr, val);
          }
        }
      }

      if (frame.contentWindow) {
        frame.contentWindow.dispatchEvent(new frame.contentWindow.CustomEvent('ass:customize', { detail: st }));
      }
    } catch (_) {}
  }

  /* ---------- Prompts ---------- */
  const RULES = [
    "Suis la pile du projet (HTML, CSS et JS sans dépendance si rien n'est imposé) et reprends ses couleurs, polices et espacements.",
    "N'utilise aucun élément d'une autre marque ou d'un autre site : ni icônes, ni polices, ni images, ni code copié ailleurs que dans la démo de référence.",
    "Anime seulement transform et opacity, garde les animations interruptibles ; réserve le tracé progressif aux graphiques narratifs sous prefers-reduced-motion: no-preference.",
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
  const promptFor = (c) => {
    const custom = customPromptLines(c);
    const da = getCatalogDa();
    return [
      `Ajoute à ce projet le composant « ${c.name} ».`,
      '',
      details(c),
      ...(da ? ['', `Direction artistique choisie : ${da.nom} (réf. ${da.refShort})`, da.prompt] : []),
      ...(window.studio.brief() ? ['Priorité aux choix du Studio · '+window.studio.brief()] : []),
      ...(custom.length ? ['', "Personnalisation choisie (à appliquer dès l'intégration) :", ...custom] : []),
      '',
      'Contraintes :',
      ...RULES.map((r) => `- ${r}`),
    ].join('\n');
  };
  function compactBrief(items,extra) {
    const da = getCatalogDa();
    return [
      'Adapte à la pile et aux jetons du projet. Vérifie chaque composant avant de passer au suivant.',
      da && 'Direction artistique commune · '+da.nom+' — '+da.anatomie,
      window.studio.brief() && 'Priorité Studio · '+window.studio.brief(),
      ...items.map(c => [
        c.name+' — '+c.what, 'Éviter · '+c.avoid,
        'Mobile · '+c.phone, 'Clavier · '+c.keyboard, 'Mouvement réduit · '+c.reduced,
        ...customPromptLines(c), c.status === 'ready' && demoUrl(c)
      ].filter(Boolean).join('\n')),
      ...extra.map(f => f.titre+' — '+f.article.map(a=>a.p).join(' ')),
      extra.some(f=>f.composant.motion) && 'Conserver les choix validés. Sinon proposer le geste et une alternative immobile. Préserver le focus.',
      'Respecte le mouvement réduit. Vérifie clavier, souris et tactile. Signale les contrôles non réalisés.'
    ].filter(Boolean).join('\n');
  }
  const promptForLot = (items) => {
    const da = getCatalogDa();
    return [
      items.length === 1 ? 'Intègre et vérifie le composant suivant dans ce projet.' :
        `Ajoute à ce projet les ${items.length} composants suivants, un par un et dans cet ordre. Termine et vérifie chacun avant de passer au suivant.`,
      ...(da ? ['', `Direction artistique commune : ${da.nom} (réf. ${da.refShort})`, da.prompt] : []),
      ...(window.studio.brief() ? ['Priorité aux choix du Studio · '+window.studio.brief()] : []),
      '',
      ...items.map((c, i) => {
        const custom = customPromptLines(c);
        return `${i + 1}. ${c.name}\n${details(c, '   ')}${custom.length ? `\n   Personnalisation choisie :\n${custom.map((l) => `   ${l}`).join('\n')}` : ''}\n`;
      }),
      'Contraintes communes :',
      ...RULES.map((r) => `- ${r}`),
    ].join('\n');
  };

  async function copy(text, button, doneLabel = 'Copié ✓') {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const manual = $('manual-copy');
      const field = $('manual-content');
      field.value = text;
      manual.showModal();
      field.focus();
      field.select();
      return;
    }
    const orig = button.textContent;
    button.textContent = doneLabel;
    announce.textContent = doneLabel;
    setTimeout(() => { button.textContent = orig; }, 1500);
  }

  /* ---------- Lot ---------- */
  let lot = [];
  try { lot = JSON.parse(localStorage.getItem(LOT_KEY)) || []; } catch { lot = []; }
  lot = [...new Set(Array.isArray(lot) ? lot : [])].filter(slug => CATALOG.some(c => c.slug === slug));

  function saveLot() {
    try { localStorage.setItem(LOT_KEY, JSON.stringify(lot)); } catch {}
    const bar = $('lot-bar');
    bar.hidden = lot.length === 0;
    const items = lot.map((s) => CATALOG.find((c) => c.slug === s));
    $('lot-count').textContent = `${lot.length} composant${lot.length > 1 ? 's' : ''}`;
    $('lot-names').textContent = items.map((c) => c.name).join(', ');
    document.querySelectorAll('.btn-lot').forEach((b) => {
      const inLot = lot.includes(b.dataset.slug);
      b.setAttribute('aria-pressed', inLot);
      b.textContent = inLot ? 'Retirer de la sélection' : 'Ajouter à la sélection';
    });
  }
  function toggleLot(slug) {
    lot = lot.includes(slug) ? lot.filter(s => s !== slug) : [...lot, slug];
    if (!lot.length) { chosen.clear(); options = []; }
    saveLot();
    announce.textContent = $('lot-count').textContent;
  }
  const editor = $('lot-editor');
  const chosen = new Set();
  const guidance = window.selectionConnaissances;
  let options = [];
  function updatePrompt() {
    const items = lot.map(slug => CATALOG.find(c => c.slug === slug));
    const extra = options.filter(f => chosen.has(f.id));
    const long = promptForLot(items) + (extra.length ? '\n\n' + guidance.consigne(extra) : '');
    const prompt = $('lot-format').value === 'compact' ? compactBrief(items,extra) : long;
    $('lot-preview').value = prompt;
    const gain = Math.round(100*(1-prompt.length/long.length));
    $('lot-length').textContent = prompt.length.toLocaleString('fr-FR')+' caractères'+(gain > 0 ? ' · '+gain+' % de texte en moins' : '');
    $('lot-status').textContent = '';
  }
  $('lot-format').onchange = updatePrompt;
  function showOptions() {
    const saved = guidance.lire();
    const available = window.CONNAISSANCES_FICHES.filter(f => f.composant.motion || saved.includes(f));
    if (available.length === options.length && available.every((f, i) => f === options[i])) return;
    options = available;
    $('lot-options').replaceChildren(...options.map(f => {
      const input = el('input',{type:'checkbox', value:f.id});
      input.checked = chosen.has(f.id);
      input.onchange = () => {
        if (input.checked) chosen.add(f.id);
        else chosen.delete(f.id);
        updatePrompt();
      };
      return el('label',{},input,el('span',{text:f.titre}));
    }));
    updatePrompt();
  }
  function renderItems() {
    $('lot-items').replaceChildren(...lot.map((slug, index) => {
      const item = CATALOG.find(c => c.slug === slug);
      const remove = el('button',{type:'button',class:'btn btn-ghost', text:'Retirer',
        'aria-label':'Retirer '+item.name, onclick:() => {
          toggleLot(slug);
          if (!lot.length) {
            editor.close();
            returnToCatalog();
            return;
          }
          renderItems();
          $('lot-items').children[Math.min(index,lot.length-1)].querySelector('button').focus();
        }});
      return el('li',{},el('span',{text:item.name}),remove);
    }));
    updatePrompt();
  }
  function returnToCatalog() {
    const search = $('q');
    (search.getClientRects().length ? search : $('tab-styles')).focus();
  }
  $('lot-clear').onclick = () => {
    lot = [];
    chosen.clear();
    options = [];
    saveLot();
    announce.textContent = 'Sélection vidée';
    returnToCatalog();
  };
  $('lot-review').onclick = () => {
    $('lot-style').textContent = ['Style', getCatalogDa()?.nom || 'Thème du projet',window.studio.brief()].filter(Boolean).join(' · ');
    showOptions();
    renderItems();
    editor.showModal();
  };
  window.addEventListener('storage', e => {
    if (editor.open && e.key === guidance.key) showOptions();
  });
  $('lot-copy').onclick = async () => {
    const preview = $('lot-preview');
    try {
      await navigator.clipboard.writeText(preview.value);
      $('lot-status').textContent = 'Consigne copiée';
    } catch {
      preview.focus();
      preview.select();
      $('lot-status').textContent = 'Copiez le texte sélectionné.';
    }
  };

  /* ---------- Code ---------- */
  async function loadCode(c) {
    const files = [];
    const res = await fetch(`${c.slug}/demo.html`);
    if (!res.ok) throw new Error(res.status);
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const snippet = doc.querySelector('[data-snippet]');
    if (!snippet) throw new Error('Extrait HTML absent');
    snippet.removeAttribute('data-snippet');
    files.push({ name: 'HTML', text: snippet.outerHTML.replace(/\n {2}/g, '\n').trim() });
    for (const [label, path] of [['CSS', c.code?.css], ['JS', c.code?.js]]) {
      if (!path) continue;
      const r = await fetch(`${c.slug}/${path}`);
      if (!r.ok) throw new Error(r.status);
      files.push({ name: label, text: (await r.text()).trim() });
    }
    const tokens = await fetch('tokens.css');
    if (!tokens.ok) throw new Error(tokens.status);
    return { files, tokens: await tokens.text() };
  }

  function codePanel(c, id) {
    const panel = el('div', { class: 'code', id, hidden: '' });
    let loaded = false;
    panel.load = async () => {
      if (loaded) return;
      loaded = true;
      panel.replaceChildren(el('p', { class: 'code-note', role: 'status', text: 'Chargement du code…' }));
      let files, tokens;
      try { ({ files, tokens } = await loadCode(c)); }
      catch {
        loaded = false;
        const text = location.protocol === 'file:'
          ? 'Ouvrez la bibliothèque depuis un serveur local pour charger le code source.'
          : 'Le code complet est indisponible. Vérifiez la connexion puis réessayez.';
        const retry = el('button', {
          type: 'button', class: 'btn btn-ghost', text: 'Réessayer',
          onclick: () => {
            document.querySelector(`[aria-controls="${id}"]`)?.focus();
            panel.load();
          },
        });
        panel.replaceChildren(el('p', { class: 'code-note', role: 'alert', text }), retry);
        return;
      }
      const pre = el('pre', { role: 'tabpanel', tabindex: '0' });
      const code = el('code');
      pre.append(code);
      let current = 0;
      const tabs = files.map((f, i) => el('button', {
        type: 'button', role: 'tab', id: `${id}-tab-${i}`, 'aria-controls': id + '-source', 'aria-selected': i === 0, text: f.name,
        onkeydown: (event) => {
          const index = { ArrowLeft: (i + files.length - 1) % files.length, ArrowRight: (i + 1) % files.length, Home: 0, End: files.length - 1 }[event.key];
          if (index === undefined) return;
          event.preventDefault();
          select(index);
          tabs[index].focus();
        },
        onclick: () => select(i),
      }));
      function select(i) {
        current = i;
        tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
        pre.id = id + '-source';
        pre.setAttribute('aria-labelledby', tabs[i].id);
        code.textContent = files[i].text;
      }
      const copyBtn = el('button', { type: 'button', class: 'btn btn-ghost', text: 'Copier ce fichier', onclick: (e) => copy(files[current].text, e.currentTarget) });
      const single = () => {
        const get = (n) => files.find((f) => f.name === n)?.text || '';
        return ['<!doctype html>', '<html lang="fr">', '<head>', '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', `<title>${c.name}</title>`, '<style>', tokens, ':root { color-scheme: light dark; } * { box-sizing: border-box; } body { background: var(--ui-bg); color: var(--ui-text); font: 1rem/1.55 var(--ui-font-ui); }', get('CSS'), '</style>', '</head>', '<body>', get('HTML'), get('JS') ? `<script>\n${get('JS')}\n<\/script>` : '', '</body>', '</html>'].filter(Boolean).join('\n');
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
    const da = getCatalogDa();
    const theme = da ? da.mode : currentTheme();
    const s = el('div', { class: 'stage', 'data-device': 'desktop' });
    const frame = el('iframe', { title: `Démo : ${c.name}`, 'data-slug': c.slug, src: `${c.slug}/demo.html?theme=${theme}` });
    const notice = el('p', { class: 'stage-notice', role: 'status', text: 'Chargement de la démo…' });
    frame.addEventListener('load', () => {
      const loaded = frame.contentDocument?.querySelector('[data-snippet]');
      // Sur file://, le navigateur peut interdire la lecture du document enfant.
      const failed = !loaded && location.protocol !== 'file:';
      frame.hidden = failed;
      notice.hidden = !failed;
      notice.textContent = failed ? 'Démo indisponible. Utilisez « Rejouer » pour réessayer.' : '';
      if (failed) return;
      applyDaToFrame(frame);
      applyCustomizations(frame, c);
    });

    const seg = el('div', { class: 'seg', role: 'group', 'aria-label': "Taille d'écran" });
    for (const [device, label] of [['desktop', 'Ordinateur'], ['phone', 'Téléphone']]) {
      seg.append(el('button', {
        type: 'button', 'aria-pressed': device === 'desktop', text: label,
        onclick: (e) => { s.dataset.device = device; seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); },
      }));
    }

    const replayBtn = el('button', {
      type: 'button', class: 'btn btn-ghost', text: '↻ Rejouer',
      onclick: () => {
        notice.hidden = false;
        notice.textContent = 'Chargement de la démo…';
        syncIframeTheme(frame, true);
      },
    });

    s.append(
      el('div', { class: 'stage-bar' },
        el('div', { class: 'stage-controls' }, seg, replayBtn),
        el('a', { class: 'stage-link', href: `${c.slug}/demo.html?theme=${theme}`, target: '_blank', rel: 'noopener', text: 'Plein écran ↗' })),
      notice, el('div', { class: 'stage-view' }, frame));
    return { stageEl: s, frame };
  }

  function customizerPanel(c, frame, onUpdatePrompt) {
    const wrap = el('section', { class: 'customizer', 'aria-labelledby': `cust-h-${c.slug}` });
    const badge = el('span', { class: 'cust-badge' });
    const resetBtn = el('button', { type: 'button', class: 'btn btn-ghost cust-reset', text: 'Réinitialiser' });
    const previewPre = el('pre', { class: 'cust-preview-code' });
    const previewSummary = el('summary', { text: "Voir ce qui sera précisé à l'IA" });
    const previewDetails = el('details', { class: 'prompt-preview' }, previewSummary, previewPre);
    const controlsWrap = el('div', { class: 'cust-grid' });

    function refreshMeta() {
      const lines = customPromptLines(c);
      const count = lines.length;
      badge.textContent = count ? `${count} réglage${count > 1 ? 's' : ''} actif${count > 1 ? 's' : ''}` : 'Valeurs par défaut';
      badge.dataset.active = count > 0 ? 'true' : 'false';
      resetBtn.hidden = count === 0;
      if (count > 0) {
        previewPre.textContent = ['Personnalisation choisie (à appliquer dès l’intégration) :', ...lines].join('\n');
        previewSummary.textContent = `Consignes ajoutées au prompt IA (${count})`;
      } else {
        const levers = (c.controls || []).map((ctrl) =>
          ctrl.type === 'accent'
            ? `- ${ctrl.label} (--ui-accent / --ui-accent-text)`
            : `- ${ctrl.label} (${ctrl.cssVar || ctrl.attr})`
        );
        previewPre.textContent = `Aucun réglage modifié pour l'instant.\nLeviers propres à ce composant :\n${levers.join('\n')}`;
        previewSummary.textContent = "Leviers personnalisables pour l'IA";
      }
      onUpdatePrompt(count);
    }

    function commit() {
      applyCustomizations(frame, c);
      refreshMeta();
    }

    function buildControls() {
      const st = getCustomState(c);
      controlsWrap.replaceChildren();

      for (const ctrl of c.controls || []) {
        const cur = String(st.params[ctrl.id] ?? ctrl.default);
        const cid = `cust-${c.slug}-${ctrl.id}`;

        if (ctrl.type === 'accent') {
          const swatchRow = el('div', { class: 'cust-swatches', role: 'group', 'aria-labelledby': cid });
          for (const p of ACCENT_PRESETS) {
            const dot = el('span', { class: 'cust-swatch-dot', 'aria-hidden': 'true' });
            if (p.hex) dot.style.setProperty('--swatch', p.hex);
            else dot.dataset.default = 'true';
            const btn = el('button', {
              type: 'button',
              class: 'cust-swatch',
              'aria-pressed': String(cur === p.id),
              'aria-label': `${ctrl.label} : ${p.label}`,
              onclick: () => {
                st.params[ctrl.id] = p.id;
                swatchRow.querySelectorAll('.cust-swatch').forEach((b) => b.setAttribute('aria-pressed', 'false'));
                btn.setAttribute('aria-pressed', 'true');
                commit();
              },
            }, dot, el('span', { text: p.label }));
            swatchRow.append(btn);
          }
          const colorInput = el('input', {
            type: 'color',
            class: 'cust-color-input',
            value: st.customHex,
            'aria-label': `${ctrl.label} sur mesure`,
            oninput: () => {
              st.customHex = colorInput.value;
              st.params[ctrl.id] = 'custom';
              swatchRow.querySelectorAll('.cust-swatch').forEach((b) => b.setAttribute('aria-pressed', 'false'));
              commit();
            },
          });
          swatchRow.append(el('label', { class: 'cust-color-wrap' }, colorInput, el('span', { text: 'Sur mesure' })));
          controlsWrap.append(el('div', { class: 'cust-field cust-field-wide' }, el('span', { class: 'cust-label', id: cid, text: ctrl.label }), swatchRow));
        } else if (ctrl.type === 'segmented' && ctrl.options) {
          const seg = el('div', { class: 'seg cust-seg', role: 'group', 'aria-labelledby': cid });
          for (const opt of ctrl.options) {
            const b = el('button', {
              type: 'button',
              'aria-pressed': String(cur === String(opt.value)),
              text: opt.label,
              onclick: () => {
                st.params[ctrl.id] = String(opt.value);
                seg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
                commit();
              },
            });
            seg.append(b);
          }
          controlsWrap.append(el('div', { class: 'cust-field' }, el('span', { class: 'cust-label', id: cid, text: ctrl.label }), seg));
        } else if (ctrl.type === 'range') {
          const out = el('output', { class: 'cust-range-val', for: cid, text: `${cur}${ctrl.unit ? ` ${ctrl.unit}` : ''}` });
          const input = el('input', {
            type: 'range',
            id: cid,
            class: 'cust-range',
            min: String(ctrl.min),
            max: String(ctrl.max),
            step: String(ctrl.step ?? 1),
            value: cur,
            oninput: () => {
              st.params[ctrl.id] = input.value;
              out.textContent = `${input.value}${ctrl.unit ? ` ${ctrl.unit}` : ''}`;
              commit();
            },
          });
          controlsWrap.append(el('div', { class: 'cust-field' },
            el('div', { class: 'cust-range-head' }, el('label', { class: 'cust-label', for: cid, text: ctrl.label }), out),
            input));
        } else if (ctrl.type === 'toggle') {
          const on = cur === String(ctrl.onValue);
          const sw = el('button', {
            type: 'button',
            id: cid,
            class: 'btn btn-ghost cust-toggle',
            role: 'switch',
            'aria-checked': String(on),
            text: on ? (ctrl.onLabel || 'Activé') : (ctrl.offLabel || 'Désactivé'),
            onclick: () => {
              const nextOn = st.params[ctrl.id] !== String(ctrl.onValue);
              st.params[ctrl.id] = nextOn ? String(ctrl.onValue) : String(ctrl.offValue);
              sw.setAttribute('aria-checked', String(nextOn));
              sw.textContent = nextOn ? (ctrl.onLabel || 'Activé') : (ctrl.offLabel || 'Désactivé');
              commit();
            },
          });
          controlsWrap.append(el('div', { class: 'cust-field' }, el('label', { class: 'cust-label', for: cid, text: ctrl.label }), sw));
        }
      }
    }

    resetBtn.addEventListener('click', () => {
      customStates.set(c.slug, defaultCustomState(c));
      buildControls();
      commit();
      announce.textContent = 'Personnalisation réinitialisée';
    });

    buildControls();
    refreshMeta();

    wrap.append(
      el('div', { class: 'cust-head' },
        el('div', { class: 'cust-title-row' },
          el('h2', { id: `cust-h-${c.slug}`, text: 'Personnaliser en direct' }),
          badge),
        resetBtn),
      controlsWrap,
      previewDetails,
    );
    return wrap;
  }

  /* ---------- Familles & Spécimens directs (100 % du composant visible dans son cadre) ---------- */
  const INTENTS = [
    ['Comprendre une donnée', 'Comparer des valeurs, situer une cible et explorer le détail d’un écart.'],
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

  function fitSpecimenFrame(stageEl, frame) {
    const sw = stageEl.clientWidth || 320;
    const sh = stageEl.clientHeight || Math.round(sw * 10 / 16);
    let cw = Number(frame.dataset.cw) || 640;
    let ch = Number(frame.dataset.ch) || 400;

    try {
      const doc = frame.contentDocument;
      if (doc && doc.body) {
        doc.body.classList.add('is-preview');
        doc.documentElement.style.overflow = 'hidden';
        const center = doc.querySelector('.demo-center');
        if (center) center.style.minHeight = '0';
        frame.style.width = '680px';
        frame.style.height = '420px';
        cw = Math.max(680, doc.documentElement.scrollWidth, doc.body.scrollWidth);
        ch = Math.max(420, doc.documentElement.scrollHeight, doc.body.scrollHeight);
        if (center) center.style.minHeight = `${ch}px`;
        frame.dataset.cw = String(cw);
        frame.dataset.ch = String(ch);
      }
    } catch (_) {}

    frame.style.width = `${cw}px`;
    frame.style.height = `${ch}px`;
    const scale = Math.min((sw - 6) / cw, (sh - 6) / ch);
    const tx = Math.max(0, Math.round((sw - cw * scale) / 2));
    const ty = Math.max(0, Math.round((sh - ch * scale) / 2));
    frame.style.transform = `translate(${tx}px, ${ty}px) scale(${scale.toFixed(4)})`;
  }

  function unmountStage(stageEl) {
    const f = stageEl.querySelector('.specimen-frame');
    if (f) f.remove();
    const idx = mountedStages.indexOf(stageEl);
    if (idx !== -1) mountedStages.splice(idx, 1);
  }

  function mountStage(stageEl) {
    const slug = stageEl.dataset.slug;
    const da = getCatalogDa();
    const theme = da ? da.mode : currentTheme();
    let f = stageEl.querySelector('.specimen-frame');
    if (f) {
      applyDaToFrame(f, stageEl);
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
    f.addEventListener('load', () => {
      applyDaToFrame(f, stageEl);
      f.classList.add('is-loaded');
    });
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

  const indexView = el('div', { class: 'lib-index', id: 'panel-components', role: 'tabpanel', 'aria-labelledby': 'tab-components' });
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

  const q = el('input', { type: 'search', id: 'q', placeholder: 'Rechercher par usage, par exemple choisir une place…', autocomplete: 'off' });
  const sortSel = el('select', { id: 'lib-sort', class: 'lib-sort', 'aria-label': 'Trier les composants' },
    el('option', { value: 'default', text: 'Tri : Familles' }),
    el('option', { value: 'alpha', text: 'Nom (A → Z)' }),
    el('option', { value: 'num', text: 'Catalogue (#)' }));

  const jump = el('nav', { class: 'lib-jump', 'aria-label': 'Familles' },
    ...INTENTS.map(([n], i) => el('a', { href: `#famille-${slugOf(n)}` }, document.createTextNode(n + ' '), el('span', { text: String(byIntent[i].length) }))));
  const countEl = el('p', { class: 'lib-count', 'aria-live': 'polite' });

  /* ---------- Sélecteur DA global en tête de /composants/ + Dossier approfondi ---------- */
  const daGlobalRow = el('div', { class: 'da-global-row', role: 'group', 'aria-label': `Appliquer une direction artistique aux ${TOTAL} composants` });
  const daActiveHint = el('span', { class: 'da-active-hint', text: 'Thème du site' });
  const daDossier = el('details', { class: 'da-dossier', hidden: '' });
  const daGlobalButtons = new Map();

  let setCatalogDa = () => {};

  if (STYLES.length) {
    const defBtn = el('button', {
      type: 'button',
      class: 'da-chip da-chip-default',
      'aria-pressed': 'true',
      onclick: () => setCatalogDa('default'),
    }, el('span', { class: 'da-chip-copy' }, el('span', { class: 'da-chip-name', text: 'Par défaut' }), el('span', { class: 'da-chip-ref', text: 'Thème du site' })));
    daGlobalButtons.set('default', defBtn);
    daGlobalRow.append(defBtn);

    STYLES.forEach((st) => {
      const sw = el('span', { class: 'da-swatch', 'aria-hidden': 'true' });
      if (st.swatches && st.swatches.length >= 2) {
        sw.style.setProperty('--sw-a', st.swatches[0]);
        sw.style.setProperty('--sw-b', st.swatches[1]);
      }
      const b = el('button', {
        type: 'button',
        class: 'da-chip',
        'aria-pressed': 'false',
        onclick: () => setCatalogDa(st.id),
      },
        sw,
        el('span', { class: 'da-chip-copy' },
          el('span', { class: 'da-chip-name', text: st.nom.split(/ [(/&]/)[0] }),
          el('span', { class: 'da-chip-ref', text: st.refShort })),
      );
      daGlobalButtons.set(st.id, b);
      daGlobalRow.append(b);
    });
  }

  const daGlobalBar = el('section', { class: 'da-global-bar', 'aria-label': 'Directions artistiques applicables en direct' },
    el('div', { class: 'da-global-head' },
      el('p', { class: 'da-global-kicker', text: 'Essayer un style' }),
      daActiveHint),
    daGlobalRow,
    daDossier,
  );

  indexView.append(
    STYLES.length ? daGlobalBar : null,
    el('div', { class: 'lib-tools' },
      el('label', { class: 'lib-search' }, makeSearchIcon(), el('span', { class: 'visually-hidden', text: 'Rechercher un composant' }), q),
      sortSel),
    jump, countEl, ...sections.map((s) => s.sec), empty);

  window.addEventListener('ass:theme-change', () => {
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
      if (f) fitSpecimenFrame(stageEl, f);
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
        const hay = norm([c.name, c.family, c.what, c.use, c.twist, c.question || '', c.slug, ...c.terms].join(' '));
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
  let activeTransition = null;
  let pendingAction = null;

  // Finir la mise à jour du DOM avant de rejouer la dernière intention.
  function handleSkippedTransition(transition) {
    // Une interruption avant la première image rejette ready, même si finished réussit.
    transition.ready.catch((error) => {
      if (error.name !== 'AbortError') console.error(error);
    });
  }

  function interruptWith(action) {
    pendingAction = action;
    activeTransition?.skipTransition();
  }

  function finishTransition() {
    activeTransition = null;
    busy = false;
    const next = pendingAction;
    pendingAction = null;
    if (next) next();
  }

  function renderDetailContent(c) {
    const ready = c.status === 'ready';
    const i = intentOf(c.family);
    const sib = byIntent[i];
    const k = sib.indexOf(c);
    const prev = sib[k - 1], next = sib[k + 1];

    const closeBtn = el('button', { type: 'button', class: 'btn btn-ghost dialog-close', 'aria-label': 'Fermer le panneau', text: 'Fermer', onclick: () => closeDialog() });
    const crumbs = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" },
      el('a', { href: '#', text: `${TOTAL} composants`, onclick: (e) => { e.preventDefault(); closeDialog(); } }),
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

    const daAtRender = getCatalogDa();
    const defaultPromptText = daAtRender ? `Copier le prompt (${daAtRender.nom})` : 'Copier le prompt';
    const promptBtn = el('button', {
      type: 'button',
      class: 'btn btn-primary',
      text: defaultPromptText,
      onclick: (e) => {
        const isCustom = customPromptLines(c).length > 0;
        copy(promptFor(c), e.currentTarget, isCustom ? 'Prompt personnalisé copié ✓' : 'Prompt copié ✓');
      },
    });
    const updatePromptLabel = (count) => {
      const curDa = getCatalogDa();
      if (count > 0 && curDa) promptBtn.textContent = `Copier le prompt (${curDa.nom} + perso)`;
      else if (count > 0) promptBtn.textContent = 'Copier le prompt personnalisé';
      else if (curDa) promptBtn.textContent = `Copier le prompt (${curDa.nom})`;
      else promptBtn.textContent = 'Copier le prompt';
    };

    if (ready) {
      const { stageEl, frame } = stage(c);
      body.append(stageEl);
      if (Array.isArray(c.controls) && c.controls.length > 0) {
        body.append(customizerPanel(c, frame, updatePromptLabel));
      }
    }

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
      promptBtn,
      el('button', { type: 'button', class: 'btn btn-ghost btn-lot', 'data-slug': c.slug, 'aria-pressed': 'false', text: 'Ajouter à la sélection', onclick: () => toggleLot(c.slug) }));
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
      if (!dialog.open) {
        lastTriggerEl = document.activeElement === document.body ? $('q') : document.activeElement;
        lastTriggerStage = sourceStage;
      }

      const canVT = Boolean(document.startViewTransition) && !reducedMotion() && document.visibilityState === 'visible' && sourceStage && !dialog.open;
      if (canVT) {
        let modalTarget = null;
        sourceStage.style.viewTransitionName = 'comp-morph-stage';
        try {
          const vt = document.startViewTransition(() => {
            sourceStage.style.viewTransitionName = '';
            renderDetailContent(c);
            if (!dialog.open) dialog.showModal();
            $('d-title')?.focus({ preventScroll: true });
            modalTarget = dialog.querySelector('.stage') || dialog.querySelector('.dialog-body');
            if (modalTarget) modalTarget.style.viewTransitionName = 'comp-morph-stage';
          });
          handleSkippedTransition(vt);
          activeTransition = vt;
          await vt.finished.catch(() => {});
        } finally {
          sourceStage.style.viewTransitionName = '';
          if (modalTarget) modalTarget.style.viewTransitionName = '';
        }
      } else {
        const fromRect = !reducedMotion() && sourceStage && !dialog.open ? sourceStage.getBoundingClientRect() : null;
        renderDetailContent(c);
        if (!dialog.open) dialog.showModal();
        $('d-title')?.focus({ preventScroll: true });
        if (fromRect) flipAnimateDialog(fromRect, true);
      }

      dialog.scrollTop = 0;
    } finally {
      finishTransition();
    }
  }

  function clearHashIfComponent() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (CATALOG.some((x) => x.slug === id)) history.replaceState(null, '', location.pathname + location.search);
  }

  async function closeDialog(after) {
    if (busy) {
      if (activeSlug) interruptWith(() => closeDialog(after));
      return;
    }
    if (!dialog.open) { if (after) after(); return; }
    busy = true;
    const slug = activeSlug;
    activeSlug = null;
    document.title = DEFAULT_TITLE;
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
          handleSkippedTransition(vt);
          activeTransition = vt;
          await vt.finished.catch(() => {});
        } finally {
          modalTarget.style.viewTransitionName = '';
          returnStage.style.viewTransitionName = '';
        }
      } else {
        dialog.close();
      }
      if (after) after();
      // Ne pas reprendre le focus si une autre action a déjà suivi la fermeture native.
      else if (document.activeElement === document.body && lastTriggerEl?.isConnected) {
        lastTriggerEl.focus({ preventScroll: true });
      }
    } finally {
      lastTriggerEl = null;
      lastTriggerStage = null;
      finishTransition();
    }
  }

  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDialog();
  });

  dialog.addEventListener('close', () => {
    // Un événement close différé peut appartenir à la vue précédente.
    if (!dialog.open && !busy && activeSlug) {
      activeSlug = null;
      document.title = DEFAULT_TITLE;
      clearHashIfComponent();
    }
  });

  document.addEventListener('click', (e) => {
    const spec = e.target.closest('.specimen');
    if (spec) {
      pendingTriggerStage = spec.querySelector('.specimen-stage');
    }
  }, true);

  /* ---------- Studio des 6 Styles & Directions Artistiques (vrai site live) ---------- */
  let activeDaId = STYLES[0]?.id || 'liquid-glass';
  const stylesView = el('div', { class: 'da-studio', id: 'panel-styles', role: 'tabpanel', 'aria-labelledby': 'tab-styles', hidden: '' });
  let selectStyle = () => {};
  let daLoaded = false;

  const tabComp = $('tab-components');
  const tabStyles = $('tab-styles');

  function renderDaDossierContent(st, includeApplyBtn = false) {
    const refs = (st.references || []).map((r) => el('span', { class: 'da-ref-tag', text: r }));
    return [
      el('header', { class: 'da-analysis-head' },
        el('div', {},
          el('p', { class: 'da-num', text: `${st.num} · Thème ${st.mode === 'light' ? 'clair' : 'sombre'} · Réf. ${st.refShort}` }),
          el('h2', { text: st.nom }),
          el('p', { class: 'da-terms', text: st.termes })),
        el('div', { class: 'da-dossier-actions' },
          includeApplyBtn
            ? el('button', {
                type: 'button',
                class: 'btn btn-primary',
                text: `Appliquer aux ${TOTAL} composants →`,
                onclick: () => {
                  setCatalogDa(st.id);
                  changePanel(tabComp);
                  tabComp.scrollIntoView({ block: 'center' });
                },
              })
            : el('button', {
                type: 'button',
                class: 'btn btn-primary',
                text: `Voir le vrai site en ${st.nom} →`,
                onclick: () => {
                  changePanel(tabStyles, st.id);
                  tabStyles.scrollIntoView({ block: 'center' });
                },
              }),
          el('button', {
            type: 'button',
            class: 'btn btn-ghost',
            text: 'Copier le brief DA',
            onclick: (e) => copy(st.prompt, e.currentTarget, 'Brief DA copié ✓'),
          }))),
      refs.length
        ? el('div', { class: 'da-refs' }, el('span', { class: 'da-comps-lbl', text: 'Références réelles :' }), ...refs)
        : null,
      el('div', { class: 'da-analysis-grid' },
        el('section', {}, el('h3', { text: 'Ce qui définit vraiment cette DA' }), el('p', { text: st.anatomie || st.special })),
        el('section', {}, el('h3', { text: 'Pourquoi ça fonctionne' }), el('p', { text: st.pourquoi })),
        el('section', {}, el('h3', { text: "Où l'utiliser (cas réels)" }), el('p', { text: st.ouUtiliser || st.technique })),
        el('section', {}, el('h3', { text: 'Pourquoi 3 lignes CSS ne suffisent pas' }), el('p', { text: st.piegeCss || st.limite }))),
    ].filter(Boolean);
  }

  setCatalogDa = (daId, fromStudio=false) => {
    if (!fromStudio) return window.studio.choose(daId);
    const valid = daId !== 'default' && STYLES.some((s) => s.id === daId);
    activeCatalogDa = valid ? daId : 'default';
    daGlobalButtons.forEach((btn, key) => btn.setAttribute('aria-pressed', String(key === activeCatalogDa)));

    const st = getCatalogDa();
    daActiveHint.textContent = st ? `${st.num} · ${st.nom} (${st.refShort})` : 'Thème du site';

    document.querySelectorAll('.specimen-stage').forEach((stageEl) => {
      if (st) stageEl.dataset.activeDa = st.id;
      else delete stageEl.dataset.activeDa;
    });

    mountedStages.forEach((stageEl) => {
      const f = stageEl.querySelector('.specimen-frame');
      if (f) applyDaToFrame(f, stageEl);
    });
    const modalFrame = $('comp-dialog')?.querySelector('.stage iframe');
    if (modalFrame) applyDaToFrame(modalFrame);

    if (st) {
      activeDaId = st.id;
      daDossier.hidden = false;
      daDossier.replaceChildren(el('summary',{text:'Comprendre ce style'}), ...renderDaDossierContent(st, false));
      announce.textContent = `Direction artistique ${st.nom} appliquée aux composants`;
    } else {
      daDossier.hidden = true;
      daDossier.replaceChildren();
      announce.textContent = 'Direction artistique réinitialisée sur le thème du site';
    }
  };

  if (STYLES.length) {
    const picker = el('div', { class: 'da-picker', role: 'tablist', 'aria-label': 'Choisir une direction artistique' });
    const stageEl = el('div', { class: 'stage da-live-stage', 'data-device': 'desktop' });
    const daFrame = el('iframe', {
      class: 'da-live-frame',
      title: 'Site vitrine Agent Skills Suite en direction artistique live',
    });
    const fullLink = el('a', { class: 'stage-link', href: `../?da=${activeDaId}`, target: '_blank', rel: 'noopener', text: 'Ouvrir le site entier ↗' });
    const copyDaBtn = el('button', {
      type: 'button',
      class: 'btn btn-primary',
      text: 'Copier ce brief DA pour mon IA',
      onclick: (e) => {
        const cur = STYLES.find((s) => s.id === activeDaId) || STYLES[0];
        copy(cur.prompt, e.currentTarget, 'Brief DA copié ✓');
      },
    });
    const devSeg = el('div', { class: 'seg', role: 'group', 'aria-label': "Taille d'écran" });
    for (const [device, label] of [['desktop', 'Ordinateur'], ['phone', 'Téléphone']]) {
      devSeg.append(el('button', {
        type: 'button',
        'aria-pressed': String(device === 'desktop'),
        text: label,
        onclick: (e) => {
          stageEl.dataset.device = device;
          devSeg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        },
      }));
    }
    const activeBadge = el('span', { class: 'da-stage-name' });

    stageEl.append(
      el('div', { class: 'stage-bar' },
        el('div', { class: 'stage-controls' }, devSeg, activeBadge),
        el('div', { class: 'stage-controls' }, fullLink, copyDaBtn)),
      el('div', { class: 'stage-view' }, daFrame),
    );

    const analysisBox = el('article', { class: 'da-analysis' });
    const pickButtons = new Map();

    STYLES.forEach((st) => {
      const sw = el('span', { class: 'da-swatch', 'aria-hidden': 'true' });
      if (st.swatches && st.swatches.length >= 2) {
        sw.style.setProperty('--sw-a', st.swatches[0]);
        sw.style.setProperty('--sw-b', st.swatches[1]);
      }
      const b = el('button', {
        type: 'button',
        role: 'tab',
        class: 'da-pick-btn',
        'aria-selected': String(st.id === activeDaId),
        onclick: () => {
          selectStyle(st.id, true);
          history.replaceState(null, '', `#da-${st.id}`);
        },
      }, sw, el('span', { class: 'da-pick-num', text: st.num }), el('span', { text: st.nom }));
      pickButtons.set(st.id, b);
      picker.append(b);
    });

    selectStyle = (id, forceLoad = false) => {
      const st = STYLES.find((s) => s.id === id) || STYLES[0];
      activeDaId = st.id;
      pickButtons.forEach((b, key) => b.setAttribute('aria-selected', String(key === st.id)));
      activeBadge.textContent = `${st.num} · ${st.nom}`;
      fullLink.href = `../?da=${st.id}`;

      const wantSrc = `../?retours=0&nointro=1&da=${st.id}`;
      if ((forceLoad || !stylesView.hidden) && daFrame.getAttribute('src') !== wantSrc) {
        daFrame.src = wantSrc;
        daLoaded = true;
      }

      const compChips = (st.composants || []).map((cp) =>
        el('a', { class: 'da-comp-link', href: `#${cp.slug}`, text: `${cp.nom} →` })
      );

      analysisBox.replaceChildren(
        ...renderDaDossierContent(st, true),
        compChips.length
          ? el('div', { class: 'da-comps' }, el('span', { class: 'da-comps-lbl', text: 'Composants signatures :' }), ...compChips)
          : null,
        el('details', { class: 'prompt-preview' },
          el('summary', { text: "Voir le brief complet copié pour l'IA" }),
          el('pre', { class: 'cust-preview-code', text: st.prompt })),
      );
    };

    stylesView.append(
      el('p', {
        class: 'da-studio-lead',
        text: "Inspectez le vrai site vitrine Agent Skills Suite dans chacune des 6 Directions Artistiques — avec références réelles, physique d'interaction et pièges à éviter.",
      }),
      picker,
      stageEl,
      analysisBox,
    );
    selectStyle(activeDaId, false);
  }

  function setMode(mode, daId) {
    const isStyles = mode === 'styles' && STYLES.length > 0;
    indexView.hidden = isStyles;
    stylesView.hidden = !isStyles;
    for (const tab of [tabComp, tabStyles]) {
      const selected = tab === (isStyles ? tabStyles : tabComp);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    if (isStyles) {
      selectStyle(daId || activeDaId, !daLoaded || Boolean(daId));
      document.title = '6 Styles & Directions Artistiques — Agent Skills Suite';
    } else if (!activeSlug) {
      document.title = DEFAULT_TITLE;
    }
  }

  // L’en-tête et les onglets restent fixes pendant le changement de panneau.
  let panelTransition = null;
  let modeRevision = 0;
  function changePanel(tab, daId) {
    const revision = ++modeRevision;
    const styles = tab === tabStyles;
    panelTransition?.skipTransition();
    tab.focus({ preventScroll: true });
    const commit = () => {
      if (revision !== modeRevision) return;
      setMode(styles ? 'styles' : 'components', daId);
      history.replaceState(null, '', styles ? `#da-${activeDaId}` : location.pathname + location.search);
    };
    if (tab.getAttribute('aria-selected') === 'true' || reducedMotion() || !document.startViewTransition) {
      commit();
      return;
    }
    const root = document.documentElement;
    root.dataset.panelDirection = styles ? 'next' : 'previous';
    const transition = document.startViewTransition(commit);
    handleSkippedTransition(transition);
    panelTransition = transition;
    transition.finished.finally(() => {
      if (panelTransition !== transition) return;
      panelTransition = null;
      delete root.dataset.panelDirection;
    });
  }

  for (const tab of [tabComp, tabStyles]) {
    tab.addEventListener('click', () => changePanel(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const other = tab === tabComp ? tabStyles : tabComp;
      changePanel(event.key === 'Home' ? tabComp : event.key === 'End' ? tabStyles : other);
    });
  }

  view.replaceChildren(indexView, stylesView);
  function route() {
    modeRevision++;
    panelTransition?.skipTransition();
    if (busy) {
      interruptWith(route);
      return;
    }
    const id = decodeURIComponent(location.hash.slice(1));
    if (id === 'styles-da' || id === 'repertoire-da') {
      if (dialog.open) dialog.close();
      activeSlug = null;
      setMode('styles');
      saveLot();
      return;
    }
    if (id.startsWith('da-') && STYLES.some((s) => s.id === id.slice(3))) {
      if (dialog.open) dialog.close();
      activeSlug = null;
      setMode('styles', id.slice(3));
      saveLot();
      return;
    }
    const c = CATALOG.find((x) => x.slug === id);
    if (!c && !id && dialog.open) {
      closeDialog();
      return;
    }
    if (c) {
      setMode('components');
      openDialog(c);
    } else {
      if (dialog.open) dialog.close();
      activeSlug = null;
      setMode('components');
      if (id) document.getElementById(id)?.scrollIntoView();
    }
    saveLot();
  }
  addEventListener('hashchange', route);
  window.addEventListener('studio-change',e => setCatalogDa(e.detail.palette,true));
  if (window.studio.palette() !== 'default') setCatalogDa(window.studio.palette(),true);
  filterAndSort();
  route();
})();
