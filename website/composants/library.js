/* Atelier des composants : recherche, styles, fiche avec réglages en direct, liste à emporter.
   Chargé à la demande par page.js, après catalog.js. */
(() => {
  'use strict';
  const { calme, charger, dire, creer: el, norme } = window.site;
  const CATALOG = window.COMPONENT_CATALOG || [];
  const DEFAULT_TITLE = document.title;
  const LOT_KEY = 'ass-component-lot';
  const $ = (id) => document.getElementById(id);
  const carte = (slug) => document.querySelector(`.specimen[href="${slug}/demo.html"]`);
  const demoUrl = (c) => new URL(`${c.slug}/demo.html`, location.href.split('#')[0]).href;

  let STYLES = [], styleActif = '', sombre = false;
  const getCatalogDa = () => STYLES.find((s) => s.id === styleActif) || null;
  const theme = () => getCatalogDa()?.mode || (sombre ? 'dark' : 'light');
  function habiller(frame) {
    const root = frame?.contentDocument?.documentElement; if (!root) return;
    if (getCatalogDa()) root.setAttribute('data-da', styleActif); else root.removeAttribute('data-da');
    root.setAttribute('data-theme', theme()); root.style.colorScheme = theme();
  }

  /* Les fenêtres et la barre n'existent qu'une fois l'atelier ouvert. */
  const fermer = () => el('form', { method: 'dialog' }, el('button', { class: 'puce fermer', text: 'Fermer' }));
  document.body.append(
    el('div', { class: 'panier', id: 'lot-bar', hidden: '' }, el('span', { id: 'lot-count' }), el('button', { type: 'button', class: 'bouton petit', id: 'lot-review', 'aria-haspopup': 'dialog', text: 'Préparer la demande' })),
    el('dialog', { id: 'comp-dialog', 'aria-labelledby': 'd-title', closedby: 'any' }),
    el('dialog', { id: 'manual-copy', class: 'feuille', 'aria-labelledby': 'manual-title' }, fermer(), el('h2', { id: 'manual-title', text: 'Copie à la main' }), el('label', { for: 'manual-content', text: 'Le navigateur a bloqué la copie. Le texte est sélectionné : faites Ctrl + C.' }), el('textarea', { id: 'manual-content', rows: '9', readonly: '' })),
    el('dialog', { id: 'lot-editor', class: 'feuille', 'aria-labelledby': 'lot-title' }, fermer(), el('h2', { id: 'lot-title', text: 'Ma liste' }), el('p', { id: 'lot-style' }), el('ol', { id: 'lot-items' }),
      el('fieldset', { id: 'lot-guidance' }, el('legend', { text: 'Conseils à joindre' }), el('div', { id: 'lot-options' }), el('a', { href: '../connaissances/', target: '_blank', rel: 'noopener', text: 'Choisir d’autres fiches (nouvel onglet)' })),
      el('p', { class: 'rangee' }, el('label', { for: 'lot-format', text: 'Longueur' }), el('select', { id: 'lot-format' }, el('option', { value: 'compact', text: 'Courte' }), el('option', { value: 'full', text: 'Détaillée' })), el('span', { id: 'lot-length', role: 'status' })),
      el('textarea', { id: 'lot-preview', rows: '7', readonly: '', 'aria-label': 'Demande à copier' }),
      el('div', { class: 'rangee' }, el('button', { type: 'button', class: 'bouton petit', id: 'lot-copy', text: 'Copier la demande' }), el('button', { type: 'button', class: 'puce', id: 'lot-clear', text: 'Vider ma liste' }), el('span', { id: 'lot-status', role: 'status' }))),
  );
  $('lot-clear').addEventListener('click', () => $('lot-editor').close());

  async function copy(text, button, fait = 'Copié') {
    try { await navigator.clipboard.writeText(text); dire(fait); }
    catch { $('manual-content').value = text; $('manual-copy').showModal(); $('manual-content').focus(); $('manual-content').select(); }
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
  const promptFor = (c) => {
    const custom = customPromptLines(c);
    const da = getCatalogDa();
    return [
      `Ajoute à ce projet le composant « ${c.name} ».`,
      '',
      details(c),
      ...(da ? ['', `Direction artistique choisie : ${da.nom} (réf. ${da.refShort})`, da.prompt] : []),
      ...(custom.length ? ['', "Personnalisation choisie (à appliquer dès l'intégration) :", ...custom] : []),
      '',
      'Contraintes :',
      ...RULES.map((r) => `- ${r}`),
    ].join('\n');
  };
  function compactBrief(items, extra) {
    const da = getCatalogDa();
    return [
      'Adapte à la pile et aux jetons du projet. Vérifie chaque composant avant de passer au suivant.',
      da && 'Direction artistique commune · ' + da.nom + ' — ' + da.anatomie,
      ...items.map((c) => [
        c.name + ' — ' + c.what, 'Éviter · ' + c.avoid,
        'Mobile · ' + c.phone, 'Clavier · ' + c.keyboard, 'Mouvement réduit · ' + c.reduced,
        ...customPromptLines(c), c.status === 'ready' && demoUrl(c)
      ].filter(Boolean).join('\n')),
      ...extra.map((f) => f.titre + ' — ' + f.article.map((a) => a.p).join(' ')),
      extra.some((f) => f.composant?.motion) && 'Conserver les choix validés. Sinon proposer le geste et une alternative immobile. Préserver le focus.',
      'Respecte le mouvement réduit. Vérifie clavier, souris et tactile. Signale les contrôles non réalisés.'
    ].filter(Boolean).join('\n');
  }
  const promptForLot = (items) => {
    const da = getCatalogDa();
    return [
      items.length === 1 ? 'Intègre et vérifie le composant suivant dans ce projet.' :
        `Ajoute à ce projet les ${items.length} composants suivants, un par un et dans cet ordre. Termine et vérifie chacun avant de passer au suivant.`,
      ...(da ? ['', `Direction artistique commune : ${da.nom} (réf. ${da.refShort})`, da.prompt] : []),
      '',
      ...items.map((c, i) => {
        const custom = customPromptLines(c);
        return `${i + 1}. ${c.name}\n${details(c, '   ')}${custom.length ? `\n   Personnalisation choisie :\n${custom.map((l) => `   ${l}`).join('\n')}` : ''}\n`;
      }),
      'Contraintes communes :',
      ...RULES.map((r) => `- ${r}`),
    ].join('\n');
  };

  /* ---------- Lot ---------- */
  let lot = [];
  try { lot = JSON.parse(localStorage.getItem(LOT_KEY)) || []; } catch { lot = []; }
  lot = [...new Set(Array.isArray(lot) ? lot : [])].filter((slug) => CATALOG.some((c) => c.slug === slug));

  function saveLot() {
    try { localStorage.setItem(LOT_KEY, JSON.stringify(lot)); } catch {}
    const bar = $('lot-bar');
    bar.hidden = lot.length === 0;
    $('lot-count').textContent = `${lot.length} composant${lot.length > 1 ? 's' : ''} choisi${lot.length > 1 ? 's' : ''}`;
    document.querySelectorAll('.btn-lot').forEach((b) => {
      const inLot = lot.includes(b.dataset.slug);
      b.setAttribute('aria-pressed', inLot);
      b.textContent = inLot ? 'Retirer de ma liste' : 'Ajouter à ma liste';
    });
  }
  function toggleLot(slug) {
    lot = lot.includes(slug) ? lot.filter((s) => s !== slug) : [...lot, slug];
    if (!lot.length) { chosen.clear(); options = []; }
    saveLot();
    dire($('lot-count').textContent);
  }
  const editor = $('lot-editor');
  const chosen = new Set();
  let options = [];
  function updatePrompt() {
    const items = lot.map((slug) => CATALOG.find((c) => c.slug === slug));
    const extra = options.filter((f) => chosen.has(f.id));
    const long = promptForLot(items) + (extra.length ? '\n\n' + window.selectionConnaissances.consigne(extra) : '');
    const prompt = $('lot-format').value === 'compact' ? compactBrief(items, extra) : long;
    $('lot-preview').value = prompt;
    const gain = Math.round(100 * (1 - prompt.length / long.length));
    $('lot-length').textContent = prompt.length.toLocaleString('fr-FR') + ' caractères' + (gain > 0 ? ' · ' + gain + ' % de texte en moins' : '');
    $('lot-status').textContent = '';
  }
  $('lot-format').onchange = updatePrompt;
  function showOptions() {
    const saved = window.selectionConnaissances ? window.selectionConnaissances.lire() : [];
    const available = (window.CONNAISSANCES_FICHES || []).filter((f) => f.composant?.motion || saved.includes(f));
    if (available.length === options.length && available.every((f, i) => f === options[i])) return;
    options = available;
    $('lot-options').replaceChildren(...options.map((f) => {
      const input = el('input', { type: 'checkbox', value: f.id });
      input.checked = chosen.has(f.id);
      input.onchange = () => {
        if (input.checked) chosen.add(f.id);
        else chosen.delete(f.id);
        updatePrompt();
      };
      return el('label', {}, input, el('span', { text: f.titre }));
    }));
    updatePrompt();
  }
  function renderItems() {
    $('lot-items').replaceChildren(...lot.map((slug, index) => {
      const item = CATALOG.find((c) => c.slug === slug);
      const remove = el('button', {
        type: 'button', class: 'puce', text: 'Retirer',
        'aria-label': 'Retirer ' + item.name, onclick: () => {
          toggleLot(slug);
          if (!lot.length) {
            editor.close();
            returnToCatalog();
            return;
          }
          renderItems();
          $('lot-items').children[Math.min(index, lot.length - 1)].querySelector('button').focus();
        }
      });
      return el('li', {}, el('span', { text: item.name }), remove);
    }));
    updatePrompt();
  }
  function returnToCatalog() { $('q').focus(); }
  $('lot-clear').addEventListener('click', () => {
    lot = [];
    chosen.clear();
    options = [];
    saveLot();
    dire('Liste vidée');
    returnToCatalog();
  });
  $('lot-review').addEventListener('click', async () => {
    $('lot-style').textContent = `Style : ${getCatalogDa()?.nom || 'celui de votre projet'}`;
    renderItems();
    editor.showModal();
    // Les fiches (130 Ko) n'arrivent qu'ici : la liste s'affiche sans les attendre.
    await charger('../connaissances/fiches.js').then(() => charger('../connaissances/selection.js')).catch(() => {});
    showOptions();
  });
  window.addEventListener('storage', (e) => {
    if (editor.open && window.selectionConnaissances && e.key === window.selectionConnaissances.key) showOptions();
  });
  $('lot-copy').addEventListener('click', async () => {
    const preview = $('lot-preview');
    try {
      await navigator.clipboard.writeText(preview.value);
      $('lot-status').textContent = 'Consigne copiée';
    } catch {
      preview.focus();
      preview.select();
      $('lot-status').textContent = 'Copiez le texte sélectionné.';
    }
  });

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
      const copyBtn = el('button', { type: 'button', class: 'puce', text: 'Copier ce fichier', onclick: (e) => copy(files[current].text, e.currentTarget) });
      const single = () => {
        const get = (n) => files.find((f) => f.name === n)?.text || '';
        return ['<!doctype html>', '<html lang="fr">', '<head>', '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', `<title>${c.name}</title>`, '<style>', ':root { color-scheme: light dark; }', get('CSS'), '</style>', '</head>', '<body>', get('HTML'), get('JS') ? `<script>\n${get('JS')}\n<\/script>` : '', '</body>', '</html>'].filter(Boolean).join('\n');
      };
      const singleBtn = el('button', { type: 'button', class: 'puce', text: 'Tout en un fichier', onclick: (e) => copy(single(), e.currentTarget, 'HTML complet copié') });
      panel.replaceChildren(
        el('div', { class: 'code-bar' }, el('div', { class: 'code-tabs', role: 'tablist', 'aria-label': 'Fichiers' }, ...tabs), el('div', { class: 'code-actions' }, singleBtn, copyBtn)),
        pre,
        c.code.note ? el('p', { class: 'code-note', text: c.code.note }) : null,
      );
      select(0);
    };
    return panel;
  }

  /* ---------- Démo dans la fiche ---------- */
  function stage(c) {
    const s = el('div', { class: 'stage', 'data-device': 'desktop' });
    const frame = el('iframe', { title: `Démo : ${c.name}`, src: `${c.slug}/demo.html?theme=${theme()}` });
    frame.addEventListener('load', () => { habiller(frame); applyCustomizations(frame, c); });
    const tailles = el('div', { class: 'rangee', role: 'group', 'aria-label': 'Taille d’écran' });
    for (const [device, label] of [['desktop', 'Ordinateur'], ['phone', 'Téléphone']]) tailles.append(el('button', { type: 'button', class: 'puce', 'aria-pressed': String(device === 'desktop'), text: label, onclick: (e) => { s.dataset.device = device; [...tailles.children].forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }));
    const nuit = el('button', { type: 'button', class: 'puce', 'aria-pressed': String(sombre), text: 'Sombre', onclick: () => { sombre = !sombre; nuit.setAttribute('aria-pressed', String(sombre)); habiller(frame); } });
    if (getCatalogDa()) nuit.hidden = true;
    s.append(el('div', { class: 'rangee stage-bar' }, tailles, nuit, el('button', { type: 'button', class: 'puce', text: 'Rejouer', onclick: () => { frame.src = `${c.slug}/demo.html?theme=${theme()}&r=${Date.now()}`; } }), el('a', { class: 'puce', href: `${c.slug}/demo.html?theme=${theme()}`, target: '_blank', rel: 'noopener', text: 'Plein écran' })), el('div', { class: 'stage-view' }, frame));
    return { stageEl: s, frame };
  }

  function customizerPanel(c, frame, onUpdatePrompt) {
    const wrap = el('section', { class: 'customizer', 'aria-labelledby': `cust-h-${c.slug}` });
    const badge = el('span', { class: 'cust-badge' });
    const resetBtn = el('button', { type: 'button', class: 'puce cust-reset', text: 'Réinitialiser' });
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
          const seg = el('div', { class: 'rangee', role: 'group', 'aria-labelledby': cid });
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
            class: 'puce cust-toggle',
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
      dire('Personnalisation réinitialisée');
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

  /* ---------- Fiche d'un composant ---------- */
  const dialog = $('comp-dialog');
  let activeSlug = null, lastTriggerEl = null, lastTriggerStage = null, pendingTriggerStage = null, busy = false;

  function renderDetailContent(c) {
    const freres = CATALOG.filter((x) => x.family === c.family), k = freres.indexOf(c);
    const da = getCatalogDa();
    const demande = el('button', { type: 'button', class: 'bouton', text: 'Copier la demande pour mon IA', onclick: (e) => copy(promptFor(c), e.currentTarget, 'Demande copiée. Collez-la dans votre IA.') });
    const { stageEl, frame } = stage(c);
    const code = codePanel(c, `${c.slug}-code`);
    const voir = el('button', { type: 'button', class: 'puce', 'aria-expanded': 'false', 'aria-controls': `${c.slug}-code`, text: 'Voir le code', onclick: () => { const ouvre = code.hidden; code.hidden = !ouvre; voir.setAttribute('aria-expanded', String(ouvre)); voir.textContent = ouvre ? 'Masquer le code' : 'Voir le code'; if (ouvre) { code.load(); code.scrollIntoView({ block: 'nearest', behavior: calme ? 'auto' : 'smooth' }); } } });
    const faits = el('dl', { class: 'facts' }, ...[['Ce que ça fait', c.what], ['Pour', c.use], ['À éviter', c.avoid], ['Au téléphone', c.phone], ['Au clavier', c.keyboard], ['Sans animation', c.reduced], ['Son petit plus', c.twist]].filter(([, v]) => v).map(([t, v]) => el('div', {}, el('dt', { text: t }), el('dd', { text: v }))));
    const voisin = (x, sens) => x && el('a', { href: `#${x.slug}` }, el('small', { text: sens }), x.name);
    dialog.replaceChildren(
      el('button', { type: 'button', class: 'puce fermer', text: 'Fermer', onclick: () => closeDialog() }),
      el('div', { class: 'gauche' }, stageEl, code, c.controls?.length ? faits : null),
      el('div', { class: 'droite' },
        el('header', {}, el('h2', { id: 'd-title', tabindex: '-1', text: c.name }), c.question ? el('p', { class: 'question', text: `« ${c.question} »` }) : null, el('p', { class: 'termes', text: `Aussi appelé : ${c.terms.join(', ')}` })),
        el('div', { class: 'rangee' }, demande, el('button', { type: 'button', class: 'puce btn-lot', 'data-slug': c.slug, 'aria-pressed': 'false', onclick: () => toggleLot(c.slug) }), voir),
        da ? el('p', { class: 'termes', text: `Style joint à la demande : ${da.nom}` }) : null,
        c.controls?.length ? customizerPanel(c, frame, () => {}) : faits,
        el('nav', { class: 'pager', 'aria-label': `Autres composants : ${c.family}` }, voisin(freres[k - 1], 'Avant'), voisin(freres[k + 1], 'Après'))),
    );
    saveLot();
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
        : carte(c.slug);
      pendingTriggerStage = null;
      lastTriggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      lastTriggerStage = sourceStage;

      const canVT = Boolean(document.startViewTransition) && !calme && document.visibilityState === 'visible' && sourceStage && !dialog.open;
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
        const fromRect = !calme && sourceStage && !dialog.open ? sourceStage.getBoundingClientRect() : null;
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
    document.title = DEFAULT_TITLE;
    clearHashIfComponent();

    const returnStage = (lastTriggerStage && lastTriggerStage.isConnected) ? lastTriggerStage : (slug ? carte(slug) : null);
    const modalTarget = dialog.querySelector('.stage') || dialog.querySelector('.dialog-body');
    const canVT = Boolean(document.startViewTransition) && !calme && document.visibilityState === 'visible' && !after && returnStage && modalTarget;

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
    if (document.startViewTransition && !calme && lastTriggerStage?.isConnected) {
      e.preventDefault();
      closeDialog();
    }
  });

  dialog.addEventListener('close', () => {
    if (activeSlug) {
      activeSlug = null;
      document.title = DEFAULT_TITLE;
      clearHashIfComponent();
    }
  });

  document.addEventListener('click', (e) => { const s = e.target.closest('.specimen'); if (s) pendingTriggerStage = s; }, true);

  /* ---------- Recherche ---------- */
  const q = $('q'), cartes = [...document.querySelectorAll('.specimen')], familles = [...document.querySelectorAll('.famille')];
  const mots = new Map(CATALOG.map((c) => [c.slug, norme([c.name, c.family, c.what, c.question || '', c.slug, ...c.terms].join(' '))]));
  const slugDe = (a) => a.getAttribute('href').split('/')[0];
  function filtrer() {
    const cherche = norme(q.value).split(/\s+/).filter(Boolean); let n = 0;
    cartes.forEach((a) => { const ok = cherche.every((m) => mots.get(slugDe(a))?.includes(m)); a.hidden = !ok; if (ok) n++; });
    familles.forEach((f) => { const v = f.querySelectorAll('.specimen:not([hidden])').length; f.hidden = !v; f.querySelector('h2 span').textContent = v; });
    $('vide').hidden = n > 0; $('lib-count').textContent = cherche.length ? `${n} composant${n > 1 ? 's' : ''} sur ${CATALOG.length}` : '';
  }
  q.addEventListener('input', filtrer); if (q.value) filtrer();

  /* ---------- Styles : les vignettes visibles deviennent de vraies démos habillées ---------- */
  const vivantes = [];
  const retirer = (a) => { a.querySelector('iframe')?.remove(); const i = vivantes.indexOf(a); if (i >= 0) vivantes.splice(i, 1); };
  function animer(a) {
    if (a.querySelector('iframe')) return habiller(a.querySelector('iframe'));
    while (vivantes.length >= 14) retirer(vivantes.find((x) => !x.visible) || vivantes[0]);
    const f = el('iframe', { tabindex: '-1', 'aria-hidden': 'true', title: '', src: `${slugDe(a)}/demo.html?theme=${theme()}` });
    f.addEventListener('load', () => {
      habiller(f); const d = f.contentDocument, n = d?.querySelector('[data-snippet]'); if (!n) return; d.body.classList.add('is-preview');
      const b = n.getBoundingClientRect(), L = a.clientWidth - 20, w = Math.min(760, Math.max(b.width + 40, 380, (b.height + 40) * 480 / 328)), k = L / w;
      f.style.transform = `scale(${k}) translate(${-Math.max(0, Math.min(760 - w, b.x + b.width / 2 - w / 2))}px, ${-Math.max(0, b.y - Math.max(20, (w * 328 / 480 - b.height) / 2))}px)`; f.classList.add('prete');
    });
    a.append(f); vivantes.push(a);
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => { e.target.visible = e.isIntersecting; if (e.isIntersecting && styleActif) animer(e.target); }), { rootMargin: '120px' });
  cartes.forEach((a) => io.observe(a));
  async function style(id) {
    if (id && !STYLES.length) { await charger('styles.js'); STYLES = window.DESIGN_STYLES || []; }
    styleActif = STYLES.some((s) => s.id === id) ? id : ''; const st = getCatalogDa();
    document.querySelectorAll('[data-style]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.style === styleActif)));
    if (!st) [...vivantes].forEach(retirer); else { vivantes.forEach((a) => habiller(a.querySelector('iframe'))); cartes.filter((a) => a.visible).forEach(animer); }
    habiller(dialog.querySelector('.stage iframe'));
    $('dossier').hidden = !st; if (!st) return;
    const lien = (x) => { const c = CATALOG.find((y) => y.slug === x.slug); return c && el('a', { class: 'puce', href: `#${c.slug}`, text: c.name }); };
    $('dossier').replaceChildren(
      el('div', {}, el('h3', { text: st.nom }), el('p', { text: `Repères : ${(st.references || []).join(' ; ')}.` }), el('div', { class: 'rangee' }, el('button', { type: 'button', class: 'bouton petit', text: 'Copier ce style pour mon IA', onclick: (e) => copy(st.prompt, e.currentTarget, 'Style copié. Collez-le dans votre IA.') }), ...(st.composants || []).map(lien))),
      el('dl', { class: 'facts' }, ...[['Ce qui le définit', st.anatomie], ['Pourquoi ça marche', st.pourquoi], ['Où l’utiliser', st.ouUtiliser], ['Le piège', st.piegeCss]].filter(([, v]) => v).map(([t, v]) => el('div', {}, el('dt', { text: t }), el('dd', { text: v })))));
    dire(`${st.nom} appliqué aux composants`);
  }

  /* ---------- Adresses : #composant, #famille-…, #styles-da, #da-… ---------- */
  function route() {
    const id = decodeURIComponent(location.hash.slice(1)), c = CATALOG.find((x) => x.slug === id);
    if (c) return openDialog(c);
    if (dialog.open) dialog.close(); activeSlug = null;
    if (id.startsWith('da-')) style(id.slice(3)).then(() => $('styles-da').scrollIntoView());
    else if (id === 'repertoire-da') $('styles-da').scrollIntoView();
  }
  addEventListener('hashchange', route);
  window.bibliotheque = { style };
  saveLot(); route();
})();
