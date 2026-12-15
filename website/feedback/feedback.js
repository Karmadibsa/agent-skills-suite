/* Module « Bug ou idée ? » — skill ux-feedback-module, fiche 08 (PRIV-FEEDBACK, sans dépendance).
   Actif seulement en local (localhost, 127.0.0.1) ou après ?retours=1 (désactiver : ?retours=0).
   Aucune collecte silencieuse au chargement : mode minimal par défaut (ID sûr, route générique, viewport),
   allowlist structurée avant stockage, diagnostics opt-in temporaire (60 s), capture zone seule par défaut
   et retrait individuel avant copie/export. */
(() => {
  const FLAG = 'ass_feedback_enabled';
  const ITEMS = 'app_feedback_items';
  const PROJECT = 'agent-skills-suite';
  const APP_VERSION = document.querySelector('meta[name="ass-version"]')?.content || 'suite-local';
  const RETENTION_MS = 7 * 24 * 3600 * 1000;
  const DIAG_WINDOW_MS = 60 * 1000;
  const DIAG_MAX = 5;

  // ---------- Sanitisation & allowlist pure (testable hors DOM) ----------
  function redactSensitive(s) {
    return String(s ?? '')
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[adresse]')
      .replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [REDACTED]')
      .replace(/([a-z]+:\/\/)([^/\s:@]+):([^/\s@]+)@/gi, '$1[REDACTED]:[REDACTED]@')
      .replace(/\b(?:sk|pk|ghp|gho|glpat|xox[baprs]|AKIA|AIza)[_-]?[A-Za-z0-9_-]{8,}\b/g, '[REDACTED]')
      .replace(/\b(token|secret|password|passwd|pwd|api[_-]?key|apikey|auth|session|cookie|jwt|sid)\s*([:=])\s*([^\s&;,]+)/gi, '$1$2[REDACTED]')
      .replace(/\d[\d\s.-]{3,}\d/g, (m) => (m.replace(/\D/g, '').length > 4 ? '[nombre]' : m));
  }

  function detectSensitiveInText(s) {
    const text = String(s ?? '');
    const kinds = [];
    if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text)) kinds.push('adresse e-mail');
    if (/Bearer\s+\S+|\b(?:sk|pk|ghp|gho|glpat|xox[baprs]|AKIA|AIza)[_-]?[A-Za-z0-9_-]{8,}\b|\b(?:token|secret|password|api[_-]?key)\s*[:=]\s*\S+/i.test(text)) {
      kinds.push('jeton ou mot de passe apparent');
    }
    if (/\d[\d\s.-]{3,}\d/.test(text) && text.match(/\d[\d\s.-]{3,}\d/g).some((m) => m.replace(/\D/g, '').length > 4)) {
      kinds.push('suite de plus de 4 chiffres');
    }
    return kinds;
  }

  function normalizeRoute(u, baseHref = (typeof location !== 'undefined' && location?.href) ? location.href : 'http://localhost/') {
    try {
      const x = new URL(String(u || '/'), baseHref);
      const baseOrigin = new URL(baseHref).origin;
      const cleanPath = (x.pathname || '/')
        .split('/')
        .map((seg) => {
          if (!seg) return '';
          if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(seg)) return ':id';
          if (/^\d+$/.test(seg)) return ':id';
          if (/^[A-Za-z0-9_-]{20,}$/.test(seg) || /[A-Z0-9]{16,}/.test(seg)) return ':token';
          if (/@/.test(seg)) return ':adresse';
          return redactSensitive(seg);
        })
        .join('/');
      return x.origin === baseOrigin ? (cleanPath || '/') : `${x.origin}${cleanPath || '/'}`;
    } catch {
      return '/';
    }
  }

  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function sanitizeDiagnosticError(type, rawMsg) {
    const code = String(type || 'Error').replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 40) || 'Error';
    const firstLine = String(rawMsg || 'Erreur').split(/\r?\n/)[0].slice(0, 140);
    return { code, summary: redactSensitive(firstLine) };
  }

  function sanitizeNetworkFailure(method, url, status, durationMs, baseHref) {
    const m = String(method || 'GET').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10) || 'GET';
    const ms = Number.isFinite(Number(durationMs)) ? Math.max(0, Math.round(Number(durationMs) / 10) * 10) : null;
    const st = typeof status === 'number' ? status : 'réseau';
    return { method: m, route: normalizeRoute(url, baseHref), status: st, durationBucketMs: ms };
  }

  function safeIdToken(raw) {
    const v = String(raw || '').trim();
    if (!v || v.length > 64) return null;
    if (detectSensitiveInText(v).length) return null;
    if (!/^[A-Za-z0-9_.:-]+$/.test(v)) return null;
    return v;
  }

  const TYPES = {
    A: 'Lien', BUTTON: 'Bouton', INPUT: 'Champ', TEXTAREA: 'Champ', SELECT: 'Liste',
    IMG: 'Image', SVG: 'Icône', H1: 'Titre', H2: 'Titre', H3: 'Titre', H4: 'Titre',
    P: 'Paragraphe', LI: 'Élément de liste', UL: 'Liste', OL: 'Liste', SECTION: 'Section',
    NAV: 'Navigation', MAIN: 'Contenu', HEADER: 'En-tête', FOOTER: 'Pied de page',
    FORM: 'Formulaire', TABLE: 'Tableau', PRE: 'Bloc de code', CODE: 'Code',
    DETAILS: 'Bloc dépliable', SUMMARY: 'Titre dépliable', IFRAME: 'Démo intégrée', ARTICLE: 'Fiche', LABEL: 'Libellé'
  };
  function typeName(el) {
    const role = el?.getAttribute?.('role');
    if (role) return { button: 'Bouton', tab: 'Onglet', toolbar: "Barre d'outils", dialog: 'Fenêtre', group: 'Groupe' }[role] || role;
    return TYPES[el?.tagName?.toUpperCase()] || 'Bloc';
  }
  function safeSectionLabel(el) {
    const s = el?.closest?.('section, article, header, footer, nav, main, aside, dialog');
    if (!s) return null;
    const raw = s.getAttribute?.('aria-label') || s.querySelector?.('h1, h2, h3')?.textContent?.trim() || '';
    const cleaned = raw ? redactSensitive(raw.replace(/\s+/g, ' ').trim()).slice(0, 40) : '';
    return `${typeName(s)}${cleaned ? ` « ${cleaned} »` : ''}`;
  }
  function safeComponentId(el) {
    if (!el?.getAttribute) return null;
    return safeIdToken(el.getAttribute('data-component'))
      || safeIdToken(el.getAttribute('data-testid'))
      || safeIdToken(el.id);
  }
  function safeTarget(el, docTitle = 'Page') {
    if (!el) return null;
    const r = el.getBoundingClientRect ? el.getBoundingClientRect() : { top: 0, left: 0, width: 0, height: 0 };
    const compId = safeComponentId(el);
    const role = el.getAttribute?.('role') || null;
    const page = redactSensitive(String(docTitle || 'Page').split('—')[0].trim() || 'Page').slice(0, 50);
    const sec = safeSectionLabel(el);
    const elemLabel = `${typeName(el)}${compId ? ` (${compId})` : ''}`;
    return {
      componentId: compId,
      tag: el.tagName || 'EL',
      role,
      rect: { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) },
      crumbs: [page, ...(sec ? [sec] : []), elemLabel],
    };
  }

  function buildMinimalPayload(v, id, at, targetSnap, tech, diagnostics = null) {
    // Allowlist structurée : aucune capture d'HTML brut, ni valeur de champ, ni query string.
    // Le récit utilisateur (title, body, repro, problem) n'est jamais modifié silencieusement.
    return {
      id,
      at,
      kind: v.kind === 'idee' ? 'idee' : 'bug',
      title: String(v.title ?? ''),
      body: String(v.body ?? ''),
      repro: v.kind === 'bug' ? (String(v.repro ?? '').trim() || null) : null,
      severity: v.kind === 'bug' ? (v.severity || null) : null,
      problem: v.kind === 'idee' ? (String(v.problem ?? '').trim() || null) : null,
      target: targetSnap ? {
        componentId: safeIdToken(targetSnap.componentId),
        tag: String(targetSnap.tag || 'EL'),
        role: targetSnap.role ? String(targetSnap.role).slice(0, 32) : null,
        rect: targetSnap.rect,
        crumbs: (targetSnap.crumbs || []).map((c) => redactSensitive(c)),
      } : null,
      tech: {
        route: normalizeRoute(tech?.route || '/'),
        version: redactSensitive(String(tech?.version || APP_VERSION)).slice(0, 32),
        viewport: String(tech?.viewport || ''),
      },
      diagnostics: diagnostics ? {
        errors: (diagnostics.errors || []).slice(-DIAG_MAX).map((e) => ({ at: e.at, ...sanitizeDiagnosticError(e.code, e.summary) })),
        networkFailures: (diagnostics.networkFailures || []).slice(-DIAG_MAX).map((n) => ({ at: n.at, ...sanitizeNetworkFailure(n.method, n.route, n.status, n.durationBucketMs) })),
      } : null,
      hasShot: false,
    };
  }

  const SEV = { bloquant: 'Bloquant', majeur: 'Majeur', mineur: 'Mineur', suggere: 'Suggéré' };
  function toMarkdown(it, _n, imgs) {
    const date = new Date(it.at).toLocaleString('fr-FR');
    const t = it.target;
    const firstLine = (it.title || it.body.split('\n')[0] || '').slice(0, 80);
    const lines = [
      `### [${it.kind === 'bug' ? 'BUG' : 'IDÉE'}] ${esc(firstLine)}`,
      `**ID :** \`${esc(it.id)}\` | **Date :** ${esc(date)}`,
      '#### 1. Description',
      esc(it.body),
    ];
    if (it.kind === 'bug') {
      lines.push('#### 2. Étapes de reproduction & Gravité', `- **Gravité :** ${SEV[it.severity] || 'Non précisée'}`);
      if (it.repro) lines.push('- **Étapes :**', ...esc(it.repro).split('\n').map((l) => `  ${l}`));
    } else {
      lines.push('#### 2. Problème résolu / Valeur ajoutée', esc(it.problem || 'Non précisé'));
    }
    lines.push('#### 3. Cible Sémantique (minimale)');
    if (t) {
      lines.push(
        `- **Composant sûr :** \`${esc(t.tag)}\`${t.componentId ? ` · \`${esc(t.componentId)}\`` : ''}${t.role ? ` (\`role="${esc(t.role)}"\`)` : ''}`,
        `- **Fil d'Ariane :** ${esc((t.crumbs || []).join(' › '))}`,
        `- **Dimensions :** ${t.rect.width}x${t.rect.height}px (Top: ${t.rect.top}px, Left: ${t.rect.left}px)`,
      );
    } else {
      lines.push('- Aucun élément sélectionné (retour sur la page entière).');
    }
    const d = it.diagnostics;
    lines.push(
      '#### 4. Contexte Minimal & Diagnostics (opt-in)',
      `- **Route :** \`${esc(it.tech.route)}\` | **Version :** \`${esc(it.tech.version)}\` | **Viewport :** ${esc(it.tech.viewport)}`,
    );
    if (d) {
      lines.push(
        `- **Erreurs JS (opt-in, 60 s) :** ${d.errors.length ? d.errors.map((e) => `\`${esc(e.code)}: ${esc(e.summary)}\``).join(' ; ') : 'aucune'}`,
        `- **Échecs HTTP (opt-in, 60 s) :** ${d.networkFailures.length ? d.networkFailures.map((r) => `\`${esc(r.method)} ${esc(r.route)}\` → HTTP ${esc(r.status)}${r.durationBucketMs != null ? ` (~${r.durationBucketMs} ms)` : ''}`).join(' ; ') : 'aucun'}`,
      );
    } else {
      lines.push('- **Diagnostics temporaires :** non activés');
    }
    if (imgs?.length) lines.push(...imgs.map((src) => `![Capture](${src})`));
    return lines.join('\n');
  }

  // ---------- Archive ZIP (méthode « stockée », sans compression ni dépendance) ----------
  const CRC = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
    return t;
  })();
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

  // ---------- Contrôleur de diagnostics opt-in temporaire (zéro écoute au chargement) ----------
  function createDiagnosticsController(win = typeof window !== 'undefined' ? window : null) {
    const state = { active: false, errors: [], net: [], timer: null, restore: null };
    const prune = () => {
      const cutoff = Date.now() - DIAG_WINDOW_MS;
      state.errors = state.errors.filter((e) => e.ts >= cutoff).slice(-DIAG_MAX);
      state.net = state.net.filter((n) => n.ts >= cutoff).slice(-DIAG_MAX);
    };
    const pushErr = (type, msg) => {
      if (!state.active) return;
      prune();
      state.errors.push({ ts: Date.now(), at: new Date().toISOString(), ...sanitizeDiagnosticError(type, msg) });
      if (state.errors.length > DIAG_MAX) state.errors.shift();
    };
    const pushNet = (method, url, status, ms) => {
      if (!state.active) return;
      prune();
      state.net.push({ ts: Date.now(), at: new Date().toISOString(), ...sanitizeNetworkFailure(method, url, status, ms, win?.location?.href) });
      if (state.net.length > DIAG_MAX) state.net.shift();
    };
    function disable(purgeBuffer = true) {
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      if (state.restore) { state.restore(); state.restore = null; }
      state.active = false;
      if (purgeBuffer) { state.errors = []; state.net = []; }
    }
    function enable() {
      if (state.active || !win) return;
      state.active = true;
      state.errors = [];
      state.net = [];
      const onError = (e) => pushErr(e?.error?.name || 'Error', e?.message);
      const onRej = (e) => pushErr('UnhandledRejection', e?.reason?.message || e?.reason);
      const origConsoleError = win.console?.error;
      const origFetch = win.fetch;
      if (win.addEventListener) {
        win.addEventListener('error', onError);
        win.addEventListener('unhandledrejection', onRej);
      }
      if (win.console && origConsoleError) {
        win.console.error = function (...args) {
          pushErr('console.error', args.map((a) => (typeof a === 'string' ? a : (a?.message || String(a)))).join(' '));
          return origConsoleError.apply(this, args);
        };
      }
      if (origFetch) {
        win.fetch = async function (input, init) {
          const start = win.performance?.now ? win.performance.now() : Date.now();
          const method = (init?.method || input?.method || 'GET').toUpperCase();
          const url = typeof input === 'string' ? input : input?.url || '';
          try {
            const res = await origFetch.apply(this, arguments);
            const elapsed = (win.performance?.now ? win.performance.now() : Date.now()) - start;
            if (res.status >= 400) pushNet(method, url, res.status, elapsed);
            return res;
          } catch (err) {
            const elapsed = (win.performance?.now ? win.performance.now() : Date.now()) - start;
            pushNet(method, url, 'échec réseau', elapsed);
            throw err;
          }
        };
      }
      state.restore = () => {
        if (win.removeEventListener) {
          win.removeEventListener('error', onError);
          win.removeEventListener('unhandledrejection', onRej);
        }
        if (win.console && origConsoleError) win.console.error = origConsoleError;
        if (origFetch) win.fetch = origFetch;
      };
      state.timer = setTimeout(() => disable(false), DIAG_WINDOW_MS);
    }
    function snapshot() {
      prune();
      if (!state.active && !state.errors.length && !state.net.length) return null;
      return {
        errors: state.errors.map(({ ts, ...rest }) => rest),
        networkFailures: state.net.map(({ ts, ...rest }) => rest),
      };
    }
    return { enable, disable, snapshot, isActive: () => state.active };
  }

  const coreApi = {
    redactSensitive,
    detectSensitiveInText,
    normalizeRoute,
    sanitizeDiagnosticError,
    sanitizeNetworkFailure,
    safeTarget,
    safeComponentId,
    buildMinimalPayload,
    toMarkdown,
    zip,
    crc32,
    createDiagnosticsController,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = coreApi;
  }

  // ---------- Montage DOM (navigateur uniquement) ----------
  if (typeof window === 'undefined' || typeof document === 'undefined' || !document.body) return;

  const params = new URLSearchParams(location.search);
  try {
    if (params.get('retours') === '1') localStorage.setItem(FLAG, '1');
    if (params.get('retours') === '0') localStorage.removeItem(FLAG);
  } catch { /* stockage indisponible */ }
  let flagged = false;
  try { flagged = localStorage.getItem(FLAG) === '1'; } catch { /* stockage indisponible */ }
  const local = ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname);
  if (params.get('retours') === '0' || (!local && !flagged)) {
    window.__fbk = coreApi;
    return;
  }

  const diagCtrl = createDiagnosticsController(window);

  const ICON_BUG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 8v12M9 8a3 3 0 0 1 6 0M3 13h4M17 13h4M4 7l3 2M20 7l-3 2M4 19l3-2M20 19l-3-2"/></svg>';
  const ICON_IDEA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg>';
  const ICON_X = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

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

  let selecting = false;
  let hoverEl = null;
  let target = null;
  let snap = null;
  let form = null;
  let resumeAfterSelect = false;

  function drawOverlay(el, withTip) {
    if (!el || !el.isConnected) { overlay.hidden = tip.hidden = true; return; }
    const r = el.getBoundingClientRect();
    Object.assign(overlay.style, { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px' });
    overlay.hidden = false;
    if (withTip) {
      const s = safeTarget(el, document.title);
      tip.textContent = s.crumbs.join(' › ');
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
    if (isOwn(e.target)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'click') {
      const el = document.elementFromPoint(e.clientX, e.clientY) || e.target;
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
    e.preventDefault(); e.stopImmediatePropagation();
  }
  function choose(el) {
    stopSelection();
    target = el;
    snap = el ? safeTarget(el, document.title) : null;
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
          <label class="fbk-check"><input type="checkbox" name="diagOptIn"> <span>Activer un diagnostic temporaire (60 s : erreurs JS normalisées et échecs HTTP par route générique, sans saisie ni clic)</span></label>
          <p class="fbk-note" data-slot="diag-note" hidden>Diagnostic actif pour 60 s (max 5 entrées en RAM). Stocké localement seulement si vous l'incluez à l'étape Vérifier ; purgé à l'annulation ou la fermeture.</p>
          <label class="fbk-check"><input type="checkbox" name="shotZone"> <span>Joindre une capture de la zone sélectionnée</span></label>
          <label class="fbk-check"><input type="checkbox" name="shotFull"> <span>Inclure aussi la capture de l'écran complet (besoin distinct : peut montrer des infos hors zone)</span></label>
          <p class="fbk-note" data-slot="shot-note" hidden>Le navigateur va demander quoi partager (getDisplayMedia). Rien n'est masqué automatiquement ; cet accord technique ne vaut pas consentement juridique.</p>
          <div data-slot="paste" hidden class="fbk-paste" tabindex="0">Capture automatique indisponible. Faites une capture (Win + Maj + S ou Cmd + Maj + 4), puis collez-la ici avec Ctrl + V.</div>
        </div>
        <div class="fbk-foot"><button type="button" class="fbk-btn" data-act="close">Annuler</button><button type="button" class="fbk-btn fbk-primary" data-act="verify">Vérifier</button></div>
      </div>
      <div data-view="verify" hidden>
        <div class="fbk-body">
          <div class="fbk-note" data-slot="sensitive-warn" hidden></div>
          <p class="fbk-note" data-slot="verify-note" hidden></p>
          <div class="fbk-shots" data-slot="shots"></div>
          <div class="fbk-row" data-slot="diag-controls" hidden></div>
          <pre class="fbk-pre" data-slot="md"></pre>
        </div>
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
      if (e.target.name === 'shotZone' || e.target.name === 'shotFull') {
        const anyShot = form.querySelector('[name="shotZone"]').checked || form.querySelector('[name="shotFull"]').checked;
        form.querySelector('[data-slot="shot-note"]').hidden = !anyShot;
      }
      if (e.target.name === 'diagOptIn') {
        if (e.target.checked) diagCtrl.enable();
        else diagCtrl.disable(true);
        form.querySelector('[data-slot="diag-note"]').hidden = !e.target.checked;
      }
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
    diagCtrl.disable(true);
    form.close(); form.remove(); form = null; target = null; snap = null; overlay.hidden = true;
  }
  function values() {
    const f = (n) => form.querySelector(`[name="${n}"]`);
    return {
      kind: form.querySelector('input[name="fbk-kind"]:checked').value,
      title: f('title').value.trim(), body: f('body').value.trim(), repro: f('repro').value.trim(),
      severity: f('severity').value || null, problem: f('problem').value.trim(),
      shotZone: f('shotZone').checked, shotFull: f('shotFull').checked,
      diagOptIn: f('diagOptIn').checked,
    };
  }
  function refreshVerifyPreview() {
    if (!form?._pending) return;
    const { item, shot } = form._pending;
    item.hasShot = !!(shot?.zone || shot?.full);
    const shots = form.querySelector('[data-slot="shots"]');
    shots.replaceChildren();
    for (const [key, label] of [['zone', 'Capture de la zone'], ['full', "Capture de l'écran complet"]]) {
      if (!shot?.[key]) continue;
      const fig = h('<figure class="fbk-shot-item"></figure>');
      const img = new Image(); img.src = shot[key]; img.alt = label;
      const btn = h(`<button type="button" class="fbk-btn fbk-small fbk-danger" data-act="drop-${key}">Retirer (${key === 'zone' ? 'zone' : 'écran complet'})</button>`);
      fig.append(img, btn);
      shots.append(fig);
    }
    const diagBox = form.querySelector('[data-slot="diag-controls"]');
    diagBox.replaceChildren();
    if (item.diagnostics) {
      diagBox.hidden = false;
      diagBox.append(h('<button type="button" class="fbk-btn fbk-small fbk-danger" data-act="drop-diag">Retirer les diagnostics techniques</button>'));
    } else {
      diagBox.hidden = true;
    }
    const warn = form.querySelector('[data-slot="sensitive-warn"]');
    warn.replaceChildren();
    const detected = detectSensitiveInText([item.title, item.body, item.repro, item.problem].filter(Boolean).join('\n'));
    if (detected.length) {
      warn.hidden = false;
      const msg = document.createElement('span');
      msg.textContent = `Attention : votre texte contient des motifs sensibles possibles (${detected.join(', ')}). `;
      const btn = h('<button type="button" class="fbk-btn fbk-small" data-act="redact-text">Masquer les motifs détectés</button>');
      warn.append(msg, btn);
    } else {
      warn.hidden = true;
    }
    form.querySelector('[data-slot="md"]').textContent = toMarkdown(item);
  }
  async function onFormClick(e) {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    if (act === 'close') requestClose();
    if (act === 'widen' && target?.parentElement) { target = target.parentElement; snap = safeTarget(target, document.title); fillTarget(); drawOverlay(target, false); }
    if (act === 'reselect') { form.close(); startSelection(true); }
    if (act === 'back') view('form');
    if (act === 'verify') await verify();
    if (act === 'save') await save();
    if (act === 'copy-last') copyText(form._md, e.target);
    if (act === 'drop-zone' && form._pending?.shot) { delete form._pending.shot.zone; refreshVerifyPreview(); }
    if (act === 'drop-full' && form._pending?.shot) { delete form._pending.shot.full; refreshVerifyPreview(); }
    if (act === 'drop-diag' && form._pending?.item) { form._pending.item.diagnostics = null; diagCtrl.disable(true); refreshVerifyPreview(); }
    if (act === 'redact-text' && form._pending?.item) {
      const it = form._pending.item;
      it.title = redactSensitive(it.title);
      it.body = redactSensitive(it.body);
      if (it.repro) it.repro = redactSensitive(it.repro);
      if (it.problem) it.problem = redactSensitive(it.problem);
      refreshVerifyPreview();
    }
  }

  // ---------- Capture d'écran (zone seule par défaut, getDisplayMedia sur accord explicite) ----------
  async function capture(wantZone, wantFull) {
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
      const full = wantFull ? crop(0, 0, innerWidth, innerHeight) : null;
      let zone = null;
      if (wantZone && target?.isConnected) {
        const r = target.getBoundingClientRect();
        const x = Math.max(0, r.left - 160), y = Math.max(0, r.top - 160);
        zone = crop(x, y, Math.min(innerWidth, r.right + 160) - x, Math.min(innerHeight, r.bottom + 160) - y);
      } else if (wantZone && !wantFull) {
        zone = crop(0, 0, innerWidth, innerHeight);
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
      stream?.getTracks().forEach((t) => t.stop());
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
      form._shot = { zone: reader.result, full: null };
      const paste = form.querySelector('[data-slot="paste"]');
      paste.textContent = 'Capture collée. Elle sera jointe à l’aperçu avant enregistrement.';
    };
    reader.readAsDataURL(item.getAsFile());
  }

  function makeId() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const rnd = crypto.getRandomValues(new Uint16Array(1))[0].toString(16).toUpperCase().padStart(4, '0');
    return `FBK-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${rnd}`;
  }
  async function verify() {
    const v = values();
    const err = form.querySelector('#fbk-err');
    if (!v.body) { err.hidden = false; form.querySelector('textarea[name="body"]').focus(); return; }
    err.hidden = true;
    form.querySelector('[data-slot="verify-note"]').hidden = true;
    let shot = form._shot;
    if ((v.shotZone || v.shotFull) && !shot) {
      const res = await capture(v.shotZone, v.shotFull);
      if (res === 'fallback') return;
      shot = res;
    }
    const diagSnap = v.diagOptIn ? diagCtrl.snapshot() : null;
    const item = buildMinimalPayload(v, makeId(), new Date().toISOString(), snap, {
      route: location.href,
      version: APP_VERSION,
      viewport: `${innerWidth}x${innerHeight}`,
    }, diagSnap);
    form._pending = { item, shot };
    refreshVerifyPreview();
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
    diagCtrl.disable(true);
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
    if (!ids) diagCtrl.disable(true);
    const keep = ids ? readItems().filter((i) => !ids.includes(i.id)) : [];
    try { keep.length ? localStorage.setItem(ITEMS, JSON.stringify(keep)) : localStorage.removeItem(ITEMS); } catch { /* rien */ }
    try { await idb('readwrite', (s) => (ids ? ids.forEach((id) => s.delete(id)) : s.clear())); } catch { /* base absente */ }
    updateCount();
  }
  addEventListener('fbk:user-changed', () => { purge(); });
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

  document.getElementById('fbk-start').addEventListener('click', () => { if (form?.open) return; target = null; snap = null; startSelection(false); });
  document.getElementById('fbk-mine').addEventListener('click', openList);
  updateCount();
  window.__fbk = coreApi;
})();
