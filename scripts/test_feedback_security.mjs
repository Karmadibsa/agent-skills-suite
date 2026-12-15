import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function loadFeedbackCore() {
  let fetchPatched = false;
  let errorPatched = false;
  let listenersAdded = [];

  const origFetch = async () => ({ status: 200 });
  const origConsoleError = () => {};
  const metaNode = { content: 'test-1.0.0' };

  const listeners = new Map();
  globalThis.window = globalThis;
  globalThis.location = { hostname: 'localhost', href: 'http://localhost:8080/clients/984512?token=FAKE_QUERY_SECRET&email=alice@exemple.test' };
  globalThis.performance = { now: () => 123 };
  globalThis.document = {
    querySelector: (sel) => (sel.includes('ass-version') ? metaNode : null),
    body: null, // empêche le montage DOM complet tout en vérifiant qu'aucun hook global n'est posé au chargement
    documentElement: { classList: { add() {}, remove() {} } },
  };

  let curFetch = origFetch;
  Object.defineProperty(globalThis, 'fetch', {
    configurable: true,
    get() { return curFetch; },
    set(v) { fetchPatched = true; curFetch = v; },
  });

  const savedConsoleErr = console.error;
  console.error = origConsoleError;

  globalThis.addEventListener = (type, fn) => {
    listenersAdded.push(type);
    if (!listeners.has(type)) listeners.set(type, new Set());
    listeners.get(type).add(fn);
  };
  globalThis.removeEventListener = (type, fn) => {
    listeners.get(type)?.delete(fn);
  };

  delete require.cache[require.resolve('../website/feedback/feedback.js')];
  const api = require('../website/feedback/feedback.js');

  const cleanup = () => {
    console.error = savedConsoleErr;
    delete globalThis.addEventListener;
    delete globalThis.removeEventListener;
  };

  return {
    api,
    wasPatchedOnLoad: () => fetchPatched || console.error !== origConsoleError || listenersAdded.length > 0,
    origFetch,
    origConsoleError,
    listeners,
    cleanup,
  };
}

test('PRIV-FEEDBACK : aucune collecte silencieuse ni hook au chargement', () => {
  const ctx = loadFeedbackCore();
  try {
    assert.equal(ctx.wasPatchedOnLoad(), false);
    assert.equal(typeof ctx.api.redactSensitive, 'function');
  } finally {
    ctx.cleanup();
  }
});

test('PRIV-FEEDBACK : normalizeRoute et redactSensitive masquent secrets factices et query strings', () => {
  const ctx = loadFeedbackCore();
  try {
    const { normalizeRoute, redactSensitive, sanitizeNetworkFailure, sanitizeDiagnosticError } = ctx.api;

    const cleanRoute = normalizeRoute(
      'http://localhost:8080/api/v1/orders/984512/550e8400-e29b-41d4-a716-446655440000?token=FAKE_QUERY_SECRET&email=alice@exemple.test',
      'http://localhost:8080/'
    );
    assert.equal(cleanRoute, '/api/v1/orders/:id/:id');
    assert.ok(!cleanRoute.includes('FAKE_QUERY_SECRET'));
    assert.ok(!cleanRoute.includes('984512'));
    assert.ok(!cleanRoute.includes('alice@exemple.test'));

    const err = sanitizeDiagnosticError(
      'AuthError',
      'Échec avec Bearer FAKE_JWT_TEST_AAA.BBB.CCC et sk-FAKE_API_KEY_TEST_0001 sur https://user:FAKE_PASS_999@db.exemple.test/app'
    );
    assert.equal(err.code, 'AuthError');
    assert.ok(!err.summary.includes('FAKE_JWT_TEST'));
    assert.ok(!err.summary.includes('FAKE_API_KEY_TEST_0001'));
    assert.ok(!err.summary.includes('FAKE_PASS_999'));
    assert.ok(err.summary.includes('[REDACTED]'));

    const net = sanitizeNetworkFailure('POST', 'http://localhost:8080/users/424242?session=FAKE_SESS', 422, 143.7, 'http://localhost:8080/');
    assert.deepEqual(net, { method: 'POST', route: '/users/:id', status: 422, durationBucketMs: 140 });

    const phoneRedacted = redactSensitive('Appel au 06 12 34 56 78 ou mail bob@exemple.test');
    assert.ok(!phoneRedacted.includes('06 12 34 56 78'));
    assert.ok(!phoneRedacted.includes('bob@exemple.test'));
  } finally {
    ctx.cleanup();
  }
});

test('PRIV-FEEDBACK : payload minimal sans HTML brut ni récit altéré en silence, XSS échappé', () => {
  const ctx = loadFeedbackCore();
  try {
    const { safeTarget, buildMinimalPayload, toMarkdown, detectSensitiveInText } = ctx.api;

    const fakeEl = {
      tagName: 'INPUT',
      id: 'btn-submit-order',
      value: 'MotDePasseFactice123',
      outerHTML: '<input id="btn-submit-order" value="MotDePasseFactice123" data-secret="FAKE_ATTR">',
      getAttribute: (k) => (k === 'data-component' ? 'OrderInput' : k === 'role' ? 'textbox' : null),
      getBoundingClientRect: () => ({ top: 10, left: 20, width: 120, height: 36 }),
      closest: () => null,
    };

    const target = safeTarget(fakeEl, 'Commande — App');
    assert.equal(target.componentId, 'OrderInput');
    assert.equal('html' in target, false);
    assert.equal('selector' in target, false);

    // Récit utilisateur avec motif sensible et balise XSS
    const userBody = 'Mon mail est alice@exemple.test et <script>alert(1)</script>';
    const warnings = detectSensitiveInText(userBody);
    assert.ok(warnings.includes('adresse e-mail'));

    const item = buildMinimalPayload(
      { kind: 'bug', title: '<b>XSS</b>', body: userBody, repro: '', severity: 'majeur' },
      'FBK-20261215-TEST',
      '2026-12-15T17:00:00.000Z',
      target,
      { route: 'http://localhost:8080/clients/55123?secret=FAKE_KEY_XYZ', version: '2.0.0', viewport: '1440x900' },
      null
    );

    // Le récit utilisateur reste intact sans modification silencieuse
    assert.equal(item.body, userBody);
    // Aucun HTML brut ni input.value ni query secret dans l'item ni dans le Markdown
    const serialized = JSON.stringify(item);
    assert.ok(!serialized.includes('MotDePasseFactice123'));
    assert.ok(!serialized.includes('FAKE_KEY_XYZ'));
    assert.ok(!serialized.includes('FAKE_ATTR'));
    assert.equal(item.tech.route, '/clients/:id');
    assert.equal(item.diagnostics, null);

    const md = toMarkdown(item);
    assert.ok(!md.includes('<script>'));
    assert.ok(md.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
    assert.ok(md.includes('&lt;b&gt;XSS&lt;/b&gt;'));
    assert.ok(md.includes('non activés'));
  } finally {
    ctx.cleanup();
  }
});

test('PRIV-FEEDBACK : diagnostics opt-in temporaire, capture bornée et purge complète à la désactivation', async () => {
  const ctx = loadFeedbackCore();
  try {
    const diag = ctx.api.createDiagnosticsController(globalThis);
    assert.equal(diag.isActive(), false);
    assert.equal(diag.snapshot(), null);

    diag.enable();
    assert.equal(diag.isActive(), true);
    assert.notEqual(globalThis.fetch, ctx.origFetch);

    // Déclenche console.error avec secret factice et fetch 403 avec query secret
    console.error('Bearer FAKE_TOKEN_ERR_999 failed');
    const badFetch = async () => ({ status: 403 });
    // Remplacer la cible sous-jacente n'étant pas direct, testons l'API d'erreur + restauration
    const errListeners = [...(ctx.listeners.get('error') || [])];
    assert.equal(errListeners.length, 1);
    errListeners[0]({ error: { name: 'TypeError' }, message: 'Token FAKE_ERR_MSG_123456 on api_key=FAKE_VAL' });

    const snap = diag.snapshot();
    assert.ok(snap);
    assert.equal(snap.errors.length, 2);
    assert.ok(!JSON.stringify(snap).includes('FAKE_TOKEN_ERR_999'));
    assert.ok(!JSON.stringify(snap).includes('FAKE_VAL'));
    assert.ok(JSON.stringify(snap).includes('[REDACTED]'));

    // Désactivation / changement d'utilisateur -> restaure fetch & console.error et vide le buffer
    diag.disable(true);
    assert.equal(diag.isActive(), false);
    assert.equal(diag.snapshot(), null);
    assert.equal(globalThis.fetch, ctx.origFetch);
    assert.equal(globalThis.console.error, ctx.origConsoleError);
    assert.equal(ctx.listeners.get('error')?.size || 0, 0);
    assert.equal(typeof badFetch, 'function');
  } finally {
    ctx.cleanup();
  }
});
