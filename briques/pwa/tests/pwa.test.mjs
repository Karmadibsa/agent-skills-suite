import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const src = (f) => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');

function boot(overrides = {}) {
  const store = new Map(), listeners = {}, calls = { skip: 0, claim: 0, deleted: [] };
  const caches = {
    async open(name) { if (!store.has(name)) store.set(name, new Map()); const m = store.get(name);
      return { async addAll(u) { u.forEach((x) => m.set(x, 'precache:' + x)); }, async put(k, v) { m.set(typeof k === 'string' ? k : k.url, v); } }; },
    async keys() { return [...store.keys()]; },
    async delete(k) { calls.deleted.push(k); return store.delete(k); },
    async match(r) { const k = typeof r === 'string' ? r : r.url; for (const m of store.values()) { if (m.has(k)) return m.get(k); const path = new URL(k, 'https://s.test').pathname; if (m.has(path)) return m.get(path); } },
  };
  const self = { location: { origin: 'https://s.test' }, addEventListener: (t, f) => (listeners[t] = f), skipWaiting: () => calls.skip++, clients: { claim: () => calls.claim++ }, caches };
  const ctx = vm.createContext({ self, caches, URL, fetch: overrides.fetch || (async () => ({ ok: true, clone() { return this; } })), Promise });
  vm.runInContext(src('sw.js'), ctx);
  const ev = (req) => { let p; listeners.fetch({ request: req, respondWith: (x) => (p = x) }); return p; };
  return { store, listeners, calls, ev };
}
const wait = (listeners, t, extra = {}) => { let p; listeners[t]({ ...extra, waitUntil: (x) => (p = x) }); return p; };

test('installation : précache de la page hors ligne', async () => {
  const { listeners, store } = boot(); await wait(listeners, 'install');
  assert.ok(store.get('site-v1').has('/hors-ligne.html'));
});
test('activation : anciens caches supprimés, autres conservés', async () => {
  const { listeners, store, calls } = boot();
  store.set('site-v0', new Map()); store.set('site-v1', new Map()); store.set('autre', new Map());
  await wait(listeners, 'activate');
  assert.deepEqual(calls.deleted, ['site-v0']); assert.equal(calls.claim, 1);
});
test('SKIP_WAITING appelle skipWaiting', () => { const { listeners, calls } = boot(); listeners.message({ data: 'SKIP_WAITING' }); listeners.message({ data: 'autre' }); assert.equal(calls.skip, 1); });
test('API, POST et autre origine : jamais interceptés', () => {
  const { ev } = boot();
  assert.equal(ev({ method: 'GET', url: 'https://s.test/api/auth/session', mode: 'cors' }), undefined);
  assert.equal(ev({ method: 'POST', url: 'https://s.test/x', mode: 'cors' }), undefined);
  assert.equal(ev({ method: 'GET', url: 'https://autre.test/x', mode: 'cors' }), undefined);
});
test('navigation hors ligne : repli sur /hors-ligne.html', async () => {
  const { ev, listeners } = boot({ fetch: async () => { throw new Error('offline'); } }); await wait(listeners, 'install');
  assert.equal(await ev({ method: 'GET', url: 'https://s.test/page', mode: 'navigate' }), 'precache:/hors-ligne.html');
});
test('statique : cache d’abord', async () => {
  const { ev, listeners } = boot({ fetch: async () => { throw new Error('ne doit pas être appelé'); } }); await wait(listeners, 'install');
  assert.equal(await ev({ method: 'GET', url: 'https://s.test/', mode: 'cors' }), 'precache:/');
});
test('manifeste : champs requis et icône maskable', () => {
  const m = JSON.parse(src('manifest.webmanifest'));
  for (const k of ['name', 'short_name', 'start_url', 'display', 'icons']) assert.ok(m[k], k);
  assert.ok(m.icons.some((i) => i.sizes === '512x512'));
  assert.ok(m.icons.some((i) => i.purpose === 'maskable'));
});
