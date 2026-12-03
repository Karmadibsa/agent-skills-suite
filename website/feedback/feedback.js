/* Module « Bug ou idée ? » — skill ux-feedback-module, fiche 08 (mode A : stockage local et export ZIP).
   Sans dépendance. Actif seulement en local (localhost, 127.0.0.1) ou après ?retours=1 (désactiver : ?retours=0),
   pour que les visiteurs du site en ligne ne le voient pas. ?retours=0 le coupe aussi en local, le temps de la page.
   Écarts assumés avec la fiche : pas de détection des noms propres (une expression régulière ne sait pas le faire
   de façon fiable), pas de zoom à la molette (Alt + flèches à la place), pas de traversée du Shadow DOM. */
(() => {
  const FLAG = 'ass_feedback_enabled';
  const ITEMS = 'app_feedback_items';
  const PROJECT = 'agent-skills-suite';
  const RETENTION_MS = 7 * 24 * 3600 * 1000;

  const params = new URLSearchParams(location.search);
  try {
    if (params.get('retours') === '1') localStorage.setItem(FLAG, '1');
    if (params.get('retours') === '0') localStorage.removeItem(FLAG);
  } catch { /* stockage indisponible */ }
  let flagged = false;
  try { flagged = localStorage.getItem(FLAG) === '1'; } catch { /* stockage indisponible */ }
  const local = ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname);
  // ?retours=0 coupe aussi le module en local pour la page en cours : utile pour voir le site tel que le public le voit
  if (params.get('retours') === '0' || (!local && !flagged)) return;

  // ---------- Diagnostic auto-collecté (60 dernières secondes, 5 entrées max) ----------
  const diag = { errors: [], net: [], crumbs: [] };
  const recent = (list) => list.filter((e) => Date.now() - e.t < 60000).slice(-5);
  const push = (list, entry) => { list.push({ t: Date.now(), ...entry }); if (list.length > 20) list.shift(); };
  addEventListener('error', (e) => push(diag.errors, { message: anonymize(String(e.message || 'Erreur')), file: (e.filename || '').split('/').pop(), line: e.lineno || null }));
  addEventListener('unhandledrejection', (e) => push(diag.errors, { message: anonymize(String(e.reason?.message || e.reason || 'Promesse rejetée')) }));
  const origError = console.error;
  console.error = function (...args) { push(diag.errors, { message: anonymize(args.map(String).join(' ').slice(0, 300)) }); return origError.apply(this, args); };
  if (window.fetch) {
    const origFetch = window.fetch;
    window.fetch = async function (input, init) {
      const start = performance.now();
      const method = (init?.method || input?.method || 'GET').toUpperCase();
      const url = cleanUrl(typeof input === 'string' ? input : input?.url || '');
      try {
        const res = await origFetch.apply(this, arguments);
        if (res.status >= 400) push(diag.net, { method, url, status: res.status, ms: Math.round(performance.now() - start) });
        return res;
      } catch (err) {
        push(diag.net, { method, url, status: 'échec réseau', ms: Math.round(performance.now() - start) });
        throw err;
      }
    };
  }
  document.addEventListener('click', (e) => {
    if (selecting || e.target.closest?.('[data-fbk]')) return;
    const el = e.target.closest?.('a, button, summary, [role="button"], [role="tab"], input, select, label') || e.target;
    push(diag.crumbs, { text: `Clic sur ${typeName(el)} « ${anonymize(labelOf(el))} »` });
  }, true);

  // ---------- Anonymisation et échappement ----------
  function anonymize(s) {
    return String(s ?? '')
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[adresse]')
      .replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [jeton]')
      .replace(/\d[\d\s.-]{3,}\d/g, (m) => (m.replace(/\D/g, '').length > 4 ? '[nombre]' : m));
  }
  function cleanUrl(u) {
    try { const x = new URL(u, location.href); return x.origin === location.origin ? x.pathname : x.origin + x.pathname; } catch { return ''; }
  }
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Description d'un élément ----------
  const TYPES = { A: 'Lien', BUTTON: 'Bouton', INPUT: 'Champ', TEXTAREA: 'Champ', SELECT: 'Liste', IMG: 'Image', SVG: 'Icône', H1: 'Titre', H2: 'Titre', H3: 'Titre', H4: 'Titre', P: 'Paragraphe', LI: 'Élément de liste', UL: 'Liste', OL: 'Liste', SECTION: 'Section', NAV: 'Navigation', MAIN: 'Contenu', HEADER: 'En-tête', FOOTER: 'Pied de page', FORM: 'Formulaire', TABLE: 'Tableau', PRE: 'Bloc de code', CODE: 'Code', DETAILS: 'Bloc dépliable', SUMMARY: 'Titre dépliable', IFRAME: 'Démo intégrée', ARTICLE: 'Fiche', LABEL: 'Libellé' };
  function typeName(el) {
    const role = el.getAttribute?.('role');
    if (role) return { button: 'Bouton', tab: 'Onglet', toolbar: "Barre d'outils", dialog: 'Fenêtre', group: 'Groupe' }[role] || role;
    return TYPES[el.tagName?.toUpperCase()] || 'Bloc';
  }
  function labelOf(el) {
    const a = el.getAttribute?.('aria-label') || el.getAttribute?.('alt') || el.getAttribute?.('title');
    if (a) return a.trim().slice(0, 60);
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return el.getAttribute('placeholder') || el.name || el.type || '';
    const t = (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ');
    return t.length > 60 ? t.slice(0, 57) + '…' : t;
  }
  function sectionOf(el) {
    const s = el.closest?.('section, article, header, footer, nav, main, aside, dialog');
    if (!s) return null;
    const name = s.getAttribute('aria-label') || s.querySelector('h1, h2, h3')?.textContent?.trim();
    return `${typeName(s)}${name ? ` « ${name.slice(0, 40)} »` : ''}`;
  }
  function crumbsOf(el) {
    const page = document.title.split('—')[0].trim() || 'Page';
    const sec = sectionOf(el);
    return [page, ...(sec ? [sec] : []), `${typeName(el)} « ${labelOf(el) || el.tagName.toLowerCase()} »`];
  }
  function cssPath(el) {
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && parts.length < 6; n = n.parentElement) {
      if (n.id) { parts.unshift(`#${CSS.escape(n.id)}`); break; }
      let p = n.tagName.toLowerCase();
      const cls = [...n.classList].filter((c) => !c.startsWith('fbk')).slice(0, 2);
      if (cls.length) p += '.' + cls.map((c) => CSS.escape(c)).join('.');
      const sib = n.parentElement ? [...n.parentElement.children].filter((c) => c.tagName === n.tagName) : [];
      if (sib.length > 1) p += `:nth-of-type(${sib.indexOf(n) + 1})`;
      parts.unshift(p);
    }
    return parts.join(' > ');
  }
  function xpath(el) {
    const parts = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const sib = n.parentElement ? [...n.parentElement.children].filter((c) => c.tagName === n.tagName) : [n];
      parts.unshift(`${n.tagName.toLowerCase()}${sib.length > 1 ? `[${sib.indexOf(n) + 1}]` : ''}`);
    }
    return '/' + parts.join('/');
  }
  const KEEP = /^(id|class|type|role|aria-.*|disabled|readonly|placeholder|title|data-testid|data-component)$/;
  function cleanHtml(el) {
    const copy = el.cloneNode(true);
    const walk = (n) => {
      if (n.nodeType === 3) {
        const t = n.textContent.trim();
        if (t.length > 40) n.textContent = '…'; // contenu métier ou rédactionnel : on ne le garde pas
        else n.textContent = anonymize(n.textContent);
        return;
      }
      if (n.nodeType !== 1) { n.remove(); return; }
      for (const at of [...n.attributes]) if (!KEEP.test(at.name)) n.removeAttribute(at.name);
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)) { n.removeAttribute('value'); n.textContent = ''; }
      if (/^(SCRIPT|STYLE)$/.test(n.tagName)) { n.remove(); return; }
      [...n.childNodes].forEach(walk);
    };
    walk(copy);
    const html = copy.outerHTML.replace(/\s+/g, ' ');
    return html.length > 1500 ? html.slice(0, 1500) + '…' : html;
  }
  function snapshot(el) {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const pick = ['display', 'visibility', 'opacity', 'pointerEvents', 'position', 'zIndex', 'overflow', 'color', 'backgroundColor', 'fontSize'];
    return {
      xpath: xpath(el), selector: cssPath(el), tag: el.tagName, id: el.id || null,
      classes: [...el.classList], text: anonymize(labelOf(el)),
      rect: { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) },
      aria: { role: el.getAttribute('role') || null, label: el.getAttribute('aria-label'), disabled: el.getAttribute('aria-disabled') ?? (el.disabled ? 'true' : null), expanded: el.getAttribute('aria-expanded'), selected: el.getAttribute('aria-selected'), invalid: el.getAttribute('aria-invalid') },
      style: Object.fromEntries(pick.map((k) => [k, cs[k]])),
      kids: el.children.length, html: cleanHtml(el), crumbs: crumbsOf(el).map(anonymize),
    };
  }

  // ---------- Interface ----------
  const ICON_BUG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 8v12M9 8a3 3 0 0 1 6 0M3 13h4M17 13h4M4 7l3 2M20 7l-3 2M4 19l3-2M20 19l-3-2"/></svg>';
  const ICON_IDEA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg>';
  const ICON_X = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  // Sur téléphone, les deux boutons passent en icônes (le texte reste lu par les lecteurs d'écran)
  const entry = h(`<span class="fbk-entry" data-fbk>
      <button type="button" class="btn btn-ghost" id="fbk-start" aria-label="Bug ou idée ?">${ICON_BUG.replace('<svg', '<svg class="fbk-ic"')}<span class="fbk-text">Bug ou idée ?</span></button>
      <button type="button" class="btn btn-ghost" id="fbk-mine" aria-label="Mes retours"><svg class="fbk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13h4l2 3h4l2-3h4"/><path d="M6 5h12l2 8v6H4v-6z"/></svg><span class="fbk-text">Mes retours</span><span class="fbk-count" id="fbk-count" hidden></span></button>
    </span>`);
  document.documentElement.classList.add('fbk-on');
  const host = document.querySelector('.topbar-actions');
  if (host) host.prepend(entry);
  else { entry.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:50'; document.body.append(entry); }

  const overlay = h('<div class="fbk-overlay" data-fbk hidden></div>');
  const tip = h('<div class="fbk-tip" data-fbk hidden></div>');
  const banner = h(`<div class="fbk-banner" data-fbk role="status" hidden>
      <span>Cliquez sur l'élément concerné. <kbd>Tab</kbd> pour parcourir, <kbd>Alt</kbd> + flèches pour élargir ou préciser.</span>
      <button type="button" data-act="none">Signaler sans élément</button>
      <button type="button" data-act="cancel">Annuler (Échap)</button>
    </div>`);
  document.body.append(overlay, tip, banner);

  // ---------- État ----------
  let selecting = false;
  let hoverEl = null;       // élément sous le pointeur ou le focus pendant la sélection
  let target = null;        // élément retenu
  let snap = null;          // instantané pris à la sélection (survit à la disparition de l'élément)
  let form = null;          // dialogue du formulaire, conservé entre deux sélections
  let resumeAfterSelect = false;

  function drawOverlay(el, withTip) {
    if (!el || !el.isConnected) { overlay.hidden = tip.hidden = true; return; }
    const r = el.getBoundingClientRect();
    Object.assign(overlay.style, { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px' });
    overlay.hidden = false;
    if (withTip) {
      tip.textContent = crumbsOf(el).join(' › ');
      tip.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px';
      tip.style.top = (r.top > 34 ? r.top - 28 : r.bottom + 6) + 'px';
      tip.hidden = false;
    } else tip.hidden = true;
  }
  const redraw = () => { if (selecting) drawOverlay(hoverEl, true); else if (target && form?.open) drawOverlay(target, false); };
  addEventListener('scroll', redraw, true);
  addEventListener('resize', redraw);

  // ---------- Sélection ----------
  const BLOCK = ['pointerdown', 'mousedown', 'mouseup', 'pointerup', 'click', 'dblclick', 'contextmenu', 'auxclick', 'submit'];
  const isOwn = (el) => !!el?.closest?.('[data-fbk]');
  const pickable = (el) => el && el.nodeType === 1 && !isOwn(el) && el !== document.documentElement && el !== document.body;

  function startSelection(resume) {
    resumeAfterSelect = !!resume;
    selecting = true;
    hoverEl = null;
    document.documentElement.classList.add('fbk-selecting');
    banner.hidden = false;
    BLOCK.forEach((t) => addEventListener(t, onBlock, true));
    addEventListener('pointermove', onMove, true);
    addEventListener('keydown', onKey, true);
    banner.querySelector('button').focus({ preventScroll: true });
  }
  function stopSelection() {
    selecting = false;
    document.documentElement.classList.remove('fbk-selecting');
    banner.hidden = true;
    tip.hidden = true;
    overlay.hidden = true;
    BLOCK.forEach((t) => removeEventListener(t, onBlock, true));
    removeEventListener('pointermove', onMove, true);
    removeEventListener('keydown', onKey, true);
  }
  function onMove(e) {
    if (isOwn(e.target)) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (pickable(el) && el !== hoverEl) { hoverEl = el; drawOverlay(el, true); }
  }
  function onBlock(e) {
    if (isOwn(e.target)) return; // les boutons du bandeau restent utilisables
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'click') {
      const el = document.elementFromPoint(e.clientX, e.clientY) || e.target; // au doigt : l'élément sous le point de contact
      if (pickable(el)) choose(el);
    }
  }
  const focusables = () => [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"]), h1, h2, h3, iframe')]
    .filter((el) => pickable(el) && el.getClientRects().length);
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); stopSelection(); if (resumeAfterSelect) reopenForm(); return; }
    if (isOwn(e.target) && e.key !== 'Tab') return;
    if (e.key === 'Tab') {
      e.preventDefault(); e.stopImmediatePropagation();
      const list = focusables();
      let i = list.indexOf(hoverEl);
      i = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : (i + 1) % list.length;
      hoverEl = list[i];
      hoverEl?.scrollIntoView({ block: 'nearest' });
      drawOverlay(hoverEl, true);
      return;
    }
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && hoverEl) {
      e.preventDefault(); e.stopImmediatePropagation();
      const next = e.key === 'ArrowUp' ? hoverEl.parentElement : hoverEl.firstElementChild;
      if (pickable(next)) { hoverEl = next; drawOverlay(hoverEl, true); }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && hoverEl) { e.preventDefault(); e.stopImmediatePropagation(); choose(hoverEl); return; }
    e.preventDefault(); e.stopImmediatePropagation(); // aucune autre touche n'agit sur la page pendant la sélection
  }
  function choose(el) {
    stopSelection();
    target = el;
    snap = el ? snapshot(el) : null;
    if (resumeAfterSelect) reopenForm(); else openForm();
  }
  banner.addEventListener('click', (e) => {
    const act = e.target.closest('button')?.dataset.act;
    if (act === 'cancel') { stopSelection(); if (resumeAfterSelect) reopenForm(); }
    if (act === 'none') choose(null);
  });

  // ---------- Formulaire ----------
  function openForm() {
    form?.remove();
    form = h(`<dialog class="fbk-dialog" data-fbk aria-labelledby="fbk-title">
      <div class="fbk-head"><h2 id="fbk-title">Bug ou idée ?</h2><button type="button" class="fbk-x" data-act="close" aria-label="Fermer">${ICON_X}</button></div>
      <div data-view="form">
        <div class="fbk-body">
          <div class="fbk-target" data-slot="target"></div>
          <div class="fbk-field" role="radiogroup" aria-labelledby="fbk-kind-l">
            <span id="fbk-kind-l" class="fbk-legend">Type</span>
            <div class="fbk-seg">
              <label>${ICON_BUG}<input type="radio" name="fbk-kind" value="bug" checked> Bug</label>
              <label>${ICON_IDEA}<input type="radio" name="fbk-kind" value="idee"> Idée</label>
            </div>
          </div>
          <label class="fbk-field"><span>Titre <small>(facultatif)</small></span><input type="text" name="title" maxlength="90" autocomplete="off"></label>
          <label class="fbk-field"><span>Description</span><textarea name="body" required aria-describedby="fbk-err"></textarea></label>
          <p class="fbk-error" id="fbk-err" hidden>Décrivez le problème ou l'idée en une phrase au moins.</p>
          <details>
            <summary>Préciser</summary>
            <div class="fbk-body">
              <label class="fbk-field" data-for="bug"><span>Étapes pour reproduire</span><textarea name="repro" placeholder="1. …&#10;2. …"></textarea></label>
              <label class="fbk-field" data-for="bug"><span>Gravité</span><select name="severity"><option value="">Non précisée</option><option value="bloquant">Bloquant</option><option value="majeur">Majeur</option><option value="mineur">Mineur</option><option value="suggere">Suggéré</option></select></label>
              <label class="fbk-field" data-for="idee" hidden><span>Problème résolu ou valeur ajoutée</span><textarea name="problem"></textarea></label>
            </div>
          </details>
          <label class="fbk-check"><input type="checkbox" name="shot"> <span>Joindre une capture d'écran</span></label>
          <p class="fbk-note" data-slot="shot-note" hidden>Le navigateur va vous demander quoi partager : choisissez cet onglet. Rien n'est masqué automatiquement sur la capture, vérifiez qu'elle ne montre pas de données personnelles.</p>
          <div data-slot="paste" hidden class="fbk-paste" tabindex="0">Capture automatique indisponible. Faites une capture (Win + Maj + S ou Cmd + Maj + 4), puis collez-la ici avec Ctrl + V.</div>
        </div>
        <div class="fbk-foot"><button type="button" class="fbk-btn" data-act="close">Annuler</button><button type="button" class="fbk-btn fbk-primary" data-act="verify">Vérifier</button></div>
      </div>
      <div data-view="verify" hidden>
        <div class="fbk-body"><p class="fbk-note" data-slot="verify-note" hidden></p><div class="fbk-shots" data-slot="shots"></div><pre class="fbk-pre" data-slot="md"></pre></div>
        <div class="fbk-foot"><button type="button" class="fbk-btn" data-act="back">Modifier</button><button type="button" class="fbk-btn fbk-primary" data-act="save">Enregistrer</button></div>
      </div>
      <div data-view="done" hidden>
        <div class="fbk-body"><p data-slot="done-msg" role="status"></p></div>
        <div class="fbk-foot"><button type="button" class="fbk-btn" data-act="copy-last">Copier le rapport</button><button type="button" class="fbk-btn fbk-primary" data-act="close">Fermer</button></div>
      </div>
    </dialog>`);
    document.body.append(form);
    form._shot = null;
    form.addEventListener('cancel', (e) => { e.preventDefault(); requestClose(); });
    form.addEventListener('click', onFormClick);
    form.addEventListener('change', (e) => {
      if (e.target.name === 'fbk-kind') {
        form.querySelectorAll('[data-for]').forEach((n) => { n.hidden = n.dataset.for !== e.target.value; });
      }
      if (e.target.name === 'shot') form.querySelector('[data-slot="shot-note"]').hidden = !e.target.checked;
    });
    form.addEventListener('paste', onPaste);
    fillTarget();
    form.showModal();
    form.querySelector('textarea[name="body"]').focus();
    drawOverlay(target, false);
  }
  function reopenForm() {
    if (!form) return openForm();
    fillTarget();
    form.classList.remove('fbk-hidden');
    form.showModal();
    drawOverlay(target, false);
  }
  function fillTarget() {
    const slot = form.querySelector('[data-slot="target"]');
    slot.replaceChildren();
    const p = document.createElement('p');
    p.textContent = snap ? snap.crumbs.join(' › ') : 'Aucun élément sélectionné : retour sur la page entière.';
    const row = h('<div class="fbk-row"></div>');
    if (target?.parentElement && pickable(target.parentElement)) row.append(h('<button type="button" class="fbk-btn fbk-small" data-act="widen">Élargir la zone</button>'));
    row.append(h(`<button type="button" class="fbk-btn fbk-small" data-act="reselect">${snap ? "Changer d'élément" : 'Choisir un élément'}</button>`));
    slot.append(p, row);
  }
  function view(name) { form.querySelectorAll('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== name; }); }
  function requestClose() {
    const text = form.querySelector('textarea[name="body"]').value.trim();
    const done = !form.querySelector('[data-view="done"]').hidden;
    if (text && !done && !confirm('Abandonner la saisie en cours ?')) return;
    form.close(); form.remove(); form = null; target = null; snap = null; overlay.hidden = true;
  }
  function values() {
    const f = (n) => form.querySelector(`[name="${n}"]`);
    return {
      kind: form.querySelector('input[name="fbk-kind"]:checked').value,
      title: f('title').value.trim(), body: f('body').value.trim(), repro: f('repro').value.trim(),
      severity: f('severity').value || null, problem: f('problem').value.trim(), shot: f('shot').checked,
    };
  }
  async function onFormClick(e) {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    if (act === 'close') requestClose();
    if (act === 'widen' && target?.parentElement) { target = target.parentElement; snap = snapshot(target); fillTarget(); drawOverlay(target, false); }
    if (act === 'reselect') { form.close(); startSelection(true); }
    if (act === 'back') view('form');
    if (act === 'verify') await verify();
    if (act === 'save') await save();
    if (act === 'copy-last') copyText(form._md, e.target);
  }

  // ---------- Capture d'écran (getDisplayMedia, sur accord explicite) ----------
  async function capture() {
    const note = form.querySelector('[data-slot="verify-note"]');
    if (!navigator.mediaDevices?.getDisplayMedia) return fallback();
    form.classList.add('fbk-hidden');
    await new Promise((r) => setTimeout(r, 400));
    const t0 = performance.now();
    let stream;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser' }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include' });
      const video = document.createElement('video');
      video.srcObject = stream; video.muted = true;
      await new Promise((r) => { video.onloadedmetadata = r; });
      await video.play();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const scale = video.videoWidth / innerWidth;
      const crop = (x, y, w, hgt) => {
        const c = document.createElement('canvas');
        c.width = Math.round(w * scale); c.height = Math.round(hgt * scale);
        c.getContext('2d').drawImage(video, x * scale, y * scale, w * scale, hgt * scale, 0, 0, c.width, c.height);
        return c.toDataURL('image/png');
      };
      const full = crop(0, 0, innerWidth, innerHeight);
      let zone = null;
      if (target?.isConnected) {
        const r = target.getBoundingClientRect();
        const x = Math.max(0, r.left - 160), y = Math.max(0, r.top - 160);
        zone = crop(x, y, Math.min(innerWidth, r.right + 160) - x, Math.min(innerHeight, r.bottom + 160) - y);
      }
      return { zone, full };
    } catch (err) {
      if (err.name === 'NotAllowedError' && performance.now() - t0 > 600) {
        note.textContent = 'Capture refusée : le retour sera enregistré sans image.';
        note.hidden = false;
        return null;
      }
      return fallback();
    } finally {
      stream?.getTracks().forEach((t) => t.stop()); // éteint tout de suite l'indicateur d'enregistrement
      form.classList.remove('fbk-hidden');
    }
  }
  function fallback() {
    const paste = form.querySelector('[data-slot="paste"]');
    paste.hidden = false;
    view('form');
    paste.focus();
    return 'fallback';
  }
  function onPaste(e) {
    const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
    if (!item) return;
    e.preventDefault();
    const reader = new FileReader();
    reader.onload = () => {
      form._shot = { zone: null, full: reader.result };
      const paste = form.querySelector('[data-slot="paste"]');
      paste.textContent = 'Capture collée. Elle sera jointe au retour.';
    };
    reader.readAsDataURL(item.getAsFile());
  }

  // ---------- Vérification et enregistrement ----------
  function makeId() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const rnd = crypto.getRandomValues(new Uint16Array(1))[0].toString(16).toUpperCase().padStart(4, '0');
    return `FBK-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${rnd}`;
  }
  function buildItem(v, id, at) {
    return {
      id, at, kind: v.kind, title: anonymize(v.title), body: anonymize(v.body),
      repro: v.kind === 'bug' ? anonymize(v.repro) || null : null,
      severity: v.kind === 'bug' ? v.severity : null,
      problem: v.kind === 'idee' ? anonymize(v.problem) || null : null,
      target: snap,
      tech: { ua: navigator.userAgent, screen: `${screen.width}x${screen.height}`, viewport: `${innerWidth}x${innerHeight}`, dpr: devicePixelRatio, lang: navigator.language, online: navigator.onLine, url: location.origin + location.pathname, route: location.pathname + location.hash },
      diagnostics: {
        errors: recent(diag.errors).map(({ t, ...e }) => ({ at: new Date(t).toISOString(), ...e })),
        networkFailures: recent(diag.net).map(({ t, ...e }) => ({ at: new Date(t).toISOString(), ...e })),
        userBreadcrumbs: recent(diag.crumbs).map((c) => c.text),
      },
      hasShot: false,
    };
  }
  const SEV = { bloquant: 'Bloquant', majeur: 'Majeur', mineur: 'Mineur', suggere: 'Suggéré' };
  function toMarkdown(it, n, imgs) {
    const date = new Date(it.at).toLocaleString('fr-FR');
    const t = it.target;
    const lines = [
      `### [${it.kind === 'bug' ? 'BUG' : 'IDÉE'}] ${esc(it.title || it.body.split('\n')[0].slice(0, 80))}`,
      `**ID :** \`${it.id}\` | **Date :** ${date}`,
      '#### 1. Description', esc(it.body),
    ];
    if (it.kind === 'bug') {
      lines.push('#### 2. Étapes de reproduction & Gravité', `- **Gravité :** ${SEV[it.severity] || 'Non précisée'}`);
      if (it.repro) lines.push('- **Étapes :**', ...esc(it.repro).split('\n').map((l) => `  ${l}`));
    } else lines.push('#### 2. Problème résolu / Valeur ajoutée', esc(it.problem || 'Non précisé'));
    lines.push('#### 3. Cible Sémantique');
    if (t) {
      lines.push(
        `- **Composant :** \`${t.tag}${t.id ? '#' + t.id : ''}${t.classes.length ? '.' + t.classes.join('.') : ''}\``,
        `- **Fil d'Ariane :** ${esc(t.crumbs.join(' › '))}`,
        `- **Sélecteur :** \`${t.selector}\``,
        `- **XPath :** \`${t.xpath}\``,
        `- **Dimensions :** ${t.rect.width}x${t.rect.height}px (Top: ${t.rect.top}px, Left: ${t.rect.left}px)`,
        `- **Styles clés :** display: ${t.style.display} | opacity: ${t.style.opacity} | pointer-events: ${t.style.pointerEvents} | zIndex: ${t.style.zIndex}`,
        `- **Attributs ARIA :** ${Object.entries(t.aria).filter(([, v]) => v != null).map(([k, v]) => `${k === 'role' ? 'role' : 'aria-' + k}="${esc(v)}"`).join(' | ') || 'aucun'}`,
        `- **HTML (nettoyé) :** \`${t.html.replace(/`/g, "'")}\``,
      );
    } else lines.push('- Aucun élément sélectionné (retour sur la page entière).');
    const d = it.diagnostics;
    lines.push(
      '#### 4. Environnement Technique & Diagnostics',
      `- **URL :** \`${it.tech.url}\``,
      `- **Navigateur :** ${esc(it.tech.ua)}`,
      `- **Écran / Viewport :** ${it.tech.screen} (DPR ${it.tech.dpr}) | Viewport ${it.tech.viewport}`,
      `- **Dernières erreurs JS (60s) :** ${d.errors.length ? d.errors.map((e) => `\`${esc(e.message)}\`${e.file ? ` (${e.file}:${e.line})` : ''}`).join(' ; ') : 'aucune'}`,
      `- **Requêtes en échec (60s) :** ${d.networkFailures.length ? d.networkFailures.map((r) => `\`${r.method} ${r.url}\` → HTTP ${r.status} (${r.ms} ms)`).join(' ; ') : 'aucune'}`,
      `- **Dernières interactions :** ${d.userBreadcrumbs.length ? esc(d.userBreadcrumbs.join(' → ')) : 'aucune'}`,
    );
    if (imgs) lines.push(...imgs.map((src) => `![Capture](${src})`));
    return lines.join('\n');
  }
  async function verify() {
    const v = values();
    const err = form.querySelector('#fbk-err');
    if (!v.body) { err.hidden = false; form.querySelector('textarea[name="body"]').focus(); return; }
    err.hidden = true;
    form.querySelector('[data-slot="verify-note"]').hidden = true;
    let shot = form._shot;
    if (v.shot && !shot) {
      const res = await capture();
      if (res === 'fallback') return; // l'utilisateur colle sa capture puis revient sur « Vérifier »
      shot = res;
    }
    form._pending = { item: buildItem(v, makeId(), new Date().toISOString()), shot };
    form._pending.item.hasShot = !!(shot?.zone || shot?.full);
    const shots = form.querySelector('[data-slot="shots"]');
    shots.replaceChildren(...[shot?.zone, shot?.full].filter(Boolean).map((src, i) => { const img = new Image(); img.src = src; img.alt = i === 0 && shot.zone ? 'Capture de la zone' : "Capture de l'écran"; return img; }));
    form.querySelector('[data-slot="md"]').textContent = toMarkdown(form._pending.item);
    view('verify');
    form.querySelector('[data-act="save"]').focus();
  }
  async function save() {
    const { item, shot } = form._pending;
    const note = form.querySelector('[data-slot="verify-note"]');
    try {
      const items = readItems();
      items.push(item);
      localStorage.setItem(ITEMS, JSON.stringify(items));
    } catch (err) {
      note.textContent = err?.name === 'QuotaExceededError'
        ? 'Stockage local plein : exportez puis videz vos retours (« Mes retours »). Votre saisie est conservée.'
        : "Le retour n'a pas pu être enregistré. Votre saisie est conservée.";
      note.hidden = false;
      return;
    }
    if (shot && (shot.zone || shot.full)) {
      try { await idb('readwrite', (s) => s.put(shot, item.id)); } catch {
        note.textContent = "Retour enregistré, mais la capture n'a pas pu être stockée."; note.hidden = false;
      }
    }
    form._md = toMarkdown(item);
    form.querySelector('[data-slot="done-msg"]').textContent = `Retour ${item.id} enregistré. Retrouvez-le dans « Mes retours ».`;
    view('done');
    form.querySelector('[data-act="copy-last"]').focus();
    overlay.hidden = true;
    updateCount();
  }

  // ---------- Stockage ----------
  function readItems() {
    try { return JSON.parse(localStorage.getItem(ITEMS)) || []; } catch { return []; }
  }
  function idb(mode, fn) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('FeedbackDB', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('screenshots');
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const tx = open.result.transaction('screenshots', mode);
        const req = fn(tx.objectStore('screenshots'));
        tx.oncomplete = () => { open.result.close(); resolve(req?.result); };
        tx.onerror = () => reject(tx.error);
      };
    });
  }
  function updateCount() {
    const n = readItems().length;
    const c = document.getElementById('fbk-count');
    c.textContent = n;
    c.hidden = n === 0;
    document.getElementById('fbk-mine').setAttribute('aria-label', `Mes retours (${n})`);
  }
  async function purge(ids) {
    const keep = ids ? readItems().filter((i) => !ids.includes(i.id)) : [];
    try { keep.length ? localStorage.setItem(ITEMS, JSON.stringify(keep)) : localStorage.removeItem(ITEMS); } catch { /* rien */ }
    try { await idb('readwrite', (s) => (ids ? ids.forEach((id) => s.delete(id)) : s.clear())); } catch { /* base absente */ }
    updateCount();
  }
  // Conservation : 7 jours au plus
  const expired = readItems().filter((i) => Date.now() - new Date(i.at).getTime() > RETENTION_MS).map((i) => i.id);
  if (expired.length) purge(expired);

  // ---------- Mes retours ----------
  async function openList() {
    const dlg = h(`<dialog class="fbk-dialog fbk-wide" data-fbk aria-labelledby="fbk-list-title">
      <div class="fbk-head"><h2 id="fbk-list-title">Mes retours</h2><button type="button" class="fbk-x" data-act="close" aria-label="Fermer">${ICON_X}</button></div>
      <div class="fbk-body">
        <div class="fbk-seg" role="radiogroup" aria-label="Filtrer">
          <label><input type="radio" name="fbk-filter" value="all" checked> Tous</label>
          <label><input type="radio" name="fbk-filter" value="bug"> Bugs</label>
          <label><input type="radio" name="fbk-filter" value="idee"> Idées</label>
        </div>
        <ul class="fbk-list" data-slot="list"></ul>
        <p class="fbk-note">Les retours restent dans ce navigateur, 7 jours au plus. Exportez l'archive pour les transmettre.</p>
      </div>
      <div class="fbk-foot">
        <button type="button" class="fbk-btn fbk-danger" data-act="purge">Nouvelle session</button>
        <button type="button" class="fbk-btn" data-act="copy-all">Tout copier</button>
        <button type="button" class="fbk-btn fbk-primary" data-act="zip">Exporter l'archive (.zip)</button>
      </div>
    </dialog>`);
    document.body.append(dlg);
    const render = () => {
      const filter = dlg.querySelector('input[name="fbk-filter"]:checked').value;
      const items = readItems().filter((i) => filter === 'all' || i.kind === filter);
      const ul = dlg.querySelector('[data-slot="list"]');
      ul.replaceChildren();
      if (!items.length) { ul.append(h('<li><p class="fbk-empty">Aucun retour pour le moment. Utilisez « Bug ou idée ? » sur n\'importe quel élément de la page.</p></li>')); return; }
      for (const it of items) {
        // Gabarit fixe, valeurs posées ensuite avec dataset et textContent : rien du stockage n'est interprété comme du HTML
        const li = h('<li><div class="fbk-meta"><span class="fbk-kind"></span><strong></strong><small></small></div><p style="margin:0"></p><div class="fbk-actions"><button type="button" class="fbk-btn fbk-small">Copier</button><button type="button" class="fbk-btn fbk-small fbk-danger">Supprimer</button></div></li>');
        const kind = li.querySelector('.fbk-kind');
        kind.dataset.kind = it.kind === 'bug' ? 'bug' : 'idee';
        kind.textContent = it.kind === 'bug' ? 'Bug' : 'Idée';
        const [copyB, delB] = li.querySelectorAll('.fbk-actions button');
        copyB.dataset.copy = it.id;
        delB.dataset.del = it.id;
        li.querySelector('strong').textContent = it.title || it.body.slice(0, 60);
        li.querySelector('small').textContent = `${it.id} · ${new Date(it.at).toLocaleString('fr-FR')}${it.hasShot ? ' · avec capture' : ''}`;
        li.querySelector('p').textContent = it.target ? it.target.crumbs.join(' › ') : 'Page entière';
        ul.append(li);
      }
    };
    dlg.addEventListener('change', render);
    dlg.addEventListener('cancel', () => setTimeout(() => dlg.remove()));
    dlg.addEventListener('click', async (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'close') { dlg.close(); dlg.remove(); }
      if (b.dataset.copy) copyText(toMarkdown(readItems().find((i) => i.id === b.dataset.copy)), b);
      if (b.dataset.del && confirm('Supprimer ce retour ?')) { await purge([b.dataset.del]); render(); }
      if (b.dataset.act === 'copy-all') copyText(readItems().map((it, i) => toMarkdown(it, i + 1)).join('\n\n---\n\n'), b);
      if (b.dataset.act === 'purge' && confirm('Effacer tous les retours et leurs captures de ce navigateur ?')) { await purge(); render(); }
      if (b.dataset.act === 'zip') {
        const n = await exportZip();
        if (n && confirm(`Archive créée avec ${n} retour${n > 1 ? 's' : ''}. Vider maintenant les retours exportés de ce navigateur ?`)) { await purge(); render(); }
      }
    });
    render();
    dlg.showModal();
  }

  async function copyText(text, button) {
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('data-fbk', ''); ta.style.cssText = 'position:fixed;opacity:0';
      (button.closest('dialog') || document.body).append(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    const o = button.textContent; button.textContent = 'Copié'; setTimeout(() => { button.textContent = o; }, 1500);
  }

  // ---------- Archive ZIP (méthode « stockée », sans compression ni dépendance) ----------
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (b) => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder();
    const d = new Date();
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    const chunks = [], central = [];
    let offset = 0;
    for (const f of files) {
      const name = enc.encode(f.name), data = f.data, crc = crc32(data);
      const head = new DataView(new ArrayBuffer(30));
      [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, time, 2], [12, date, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, name.length, 2], [28, 0, 2]]
        .forEach(([o, v, s]) => (s === 4 ? head.setUint32(o, v, true) : head.setUint16(o, v, true)));
      chunks.push(new Uint8Array(head.buffer), name, data);
      const cen = new DataView(new ArrayBuffer(46));
      [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, time, 2], [14, date, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, offset, 4]]
        .forEach(([o, v, s]) => (s === 4 ? cen.setUint32(o, v, true) : cen.setUint16(o, v, true)));
      central.push(new Uint8Array(cen.buffer), name);
      offset += 30 + name.length + data.length;
    }
    const cenSize = central.reduce((n, c) => n + c.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    [[0, 0x06054b50, 4], [4, 0, 2], [6, 0, 2], [8, files.length, 2], [10, files.length, 2], [12, cenSize, 4], [16, offset, 4], [20, 0, 2]]
      .forEach(([o, v, s]) => (s === 4 ? end.setUint32(o, v, true) : end.setUint16(o, v, true)));
    return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type: 'application/zip' });
  }
  const dataUrlBytes = (u) => Uint8Array.from(atob(u.split(',')[1]), (c) => c.charCodeAt(0));
  async function exportZip() {
    const items = readItems();
    if (!items.length) { alert('Aucun retour à exporter.'); return 0; }
    const files = [], parts = [`# Retours — ${PROJECT}`, '', `Exporté le ${new Date().toLocaleString('fr-FR')} · ${items.length} retour(s)`, ''];
    for (let i = 0; i < items.length; i++) {
      const it = items[i], n = String(i + 1).padStart(2, '0');
      let shot = null;
      try { shot = await idb('readonly', (s) => s.get(it.id)); } catch { /* pas de capture */ }
      const imgs = [];
      for (const [k, label] of [['zone', 'zone'], ['full', 'ecran']]) {
        if (!shot?.[k]) continue;
        const name = `images/${n}-${it.id}-${label}.png`;
        files.push({ name, data: dataUrlBytes(shot[k]) });
        imgs.push(name);
      }
      parts.push(toMarkdown(it, i + 1, imgs), '', '---', '');
    }
    files.unshift({ name: 'retours.md', data: new TextEncoder().encode(parts.join('\n')) });
    files.push({ name: 'retours.json', data: new TextEncoder().encode(JSON.stringify(items, null, 2)) });
    const d = new Date(), pad = (x) => String(x).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zip(files));
    a.download = `retours-${PROJECT}-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}h${pad(d.getMinutes())}.zip`;
    a.setAttribute('data-fbk', '');
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return items.length;
  }

  // ---------- Points d'entrée ----------
  document.getElementById('fbk-start').addEventListener('click', () => { if (form?.open) return; target = null; snap = null; startSelection(false); });
  document.getElementById('fbk-mine').addEventListener('click', openList);
  updateCount();
  window.__fbk = { anonymize, cleanHtml, zip, crc32 }; // pour les tests de recette
})();
