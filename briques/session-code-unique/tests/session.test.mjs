import test from 'node:test';
import assert from 'node:assert/strict';
import { readConfig, signSession, verifySession, needsRenewal, compareSecret, buildSessionCookie } from '../src/session.mjs';
import { createLimiter, memoryStore } from '../src/ratelimit.mjs';
import { createAuthHandlers, guard } from '../src/handlers.mjs';

const env = { SITE_ACCESS_CODE: 'Code-Tres-Long-42!', SITE_SESSION_SECRET: 'x'.repeat(40), SESSION_EPOCH: '1' };
const cfg = readConfig(env);
const URL0 = 'https://exemple.test';
const post = (path, body, h = {}) => new Request(URL0 + path, { method: 'POST', headers: { origin: URL0, 'x-forwarded-for': '1.1.1.1', ...h }, body: JSON.stringify(body) });
const mk = (e = env, t = () => Date.now()) => createAuthHandlers({ limiter: createLimiter(memoryStore()), env: e, now: t });
const cookieOf = (res) => (res.headers.get('set-cookie') || '').split(';')[0];

test('jeton valide accepté', () => assert.equal(verifySession(signSession(cfg), cfg).valid, true));
test('signature falsifiée refusée', () => {
  const t = signSession(cfg), p = t.split('.');
  assert.equal(verifySession(`${p[0]}.${p[1]}.${p[2].slice(0, -2)}AA`, cfg).reason, 'signature');
  const forged = Buffer.from(JSON.stringify({ v: 1, ep: 1, iat: 0, exp: 9e9 })).toString('base64url');
  assert.equal(verifySession(`v1.${forged}.${p[2]}`, cfg).valid, false);
});
test('jeton expiré refusé', () => assert.equal(verifySession(signSession(cfg, 0), cfg, 31 * 86400e3).reason, 'expired'));
test('version inconnue refusée', () => assert.equal(verifySession(signSession(cfg).replace(/^v1/, 'v2'), cfg).reason, 'version'));
test('jeton bricolé : jamais d’exception', () => { for (const x of [undefined, '', 'a.b', 'v1.@@.@@', 42]) assert.equal(verifySession(x, cfg).valid, false); });
test('ancienne SESSION_EPOCH refusée', () => {
  const t = signSession(cfg);
  assert.equal(verifySession(t, readConfig({ ...env, SESSION_EPOCH: '2' })).reason, 'epoch');
});
test('comparaison du code', () => { assert.equal(compareSecret('a', 'a'), true); assert.equal(compareSecret('a', 'b'), false); assert.equal(compareSecret('', ''), false); });
test('renouvellement seulement après 1 jour', () => {
  const t0 = 1e12, c = { iat: Math.floor(t0 / 1000) };
  assert.equal(needsRenewal(c, t0 + 3600e3), false);
  assert.equal(needsRenewal(c, t0 + 86400e3), true);
});
test('cookie : HttpOnly, SameSite, Secure sauf localhost', () => {
  const prod = buildSessionCookie('t', cfg, 'https://a.test/x'), loc = buildSessionCookie('t', cfg, 'http://localhost:8888/x');
  for (const c of [prod, loc]) assert.match(c, /HttpOnly; SameSite=Strict/);
  assert.match(prod, /Secure/); assert.doesNotMatch(loc, /Secure/);
});
test('login : bon code → 200 + cookie, session valide', async () => {
  const h = mk();
  const res = await h.login(post('/api/auth/login', { code: env.SITE_ACCESS_CODE }));
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  const s = await h.session(new Request(URL0 + '/api/auth/session', { headers: { cookie: cookieOf(res) } }));
  assert.equal(s.status, 200);
});
test('login : mauvais code → 401, saisie vide → 400 non comptée', async () => {
  const h = mk();
  assert.equal((await h.login(post('/l', { code: 'non' }))).status, 401);
  for (let i = 0; i < 10; i++) assert.equal((await h.login(post('/l', { code: '' }))).status, 400);
  assert.equal((await h.login(post('/l', { code: env.SITE_ACCESS_CODE }))).status, 200);
});
test('5 échecs puis blocage, par origine', async () => {
  const h = mk();
  for (let i = 0; i < 5; i++) await h.login(post('/l', { code: 'non' }));
  assert.equal((await h.login(post('/l', { code: env.SITE_ACCESS_CODE }))).status, 429);
  assert.equal((await h.login(post('/l', { code: env.SITE_ACCESS_CODE }, { 'x-forwarded-for': '2.2.2.2' }))).status, 200);
});
test('blocage levé après 15 min', async () => {
  let t = 1e12; const h = mk(env, () => t);
  for (let i = 0; i < 5; i++) await h.login(post('/l', { code: 'non' }));
  t += 16 * 60e3;
  assert.equal((await h.login(post('/l', { code: env.SITE_ACCESS_CODE }))).status, 200);
});
test('Origin étranger refusé, secret ou code manquant = 503', async () => {
  const h = mk();
  assert.equal((await h.login(post('/l', { code: 'x' }, { origin: 'https://evil.test' }))).status, 403);
  assert.equal((await mk({ ...env, SITE_ACCESS_CODE: '' }).login(post('/l', { code: 'x' }))).status, 503);
  assert.equal((await mk({ ...env, SITE_SESSION_SECRET: '' }).login(post('/l', { code: 'x' }))).status, 503);
});
test('corps trop gros refusé', async () => assert.equal((await mk().login(post('/l', { code: 'a'.repeat(5000) }))).status, 400));
test('session renouvelée seulement si jeton ≥ 1 jour', async () => {
  let t = 1e12; const h = mk(env, () => t);
  const ck = cookieOf(await h.login(post('/l', { code: env.SITE_ACCESS_CODE })));
  const ask = () => h.session(new Request(URL0 + '/s', { headers: { cookie: ck } }));
  assert.equal((await ask()).headers.get('set-cookie'), null);
  t += 2 * 86400e3;
  assert.match((await ask()).headers.get('set-cookie'), /^site_session=/);
});
test('garde : sans cookie 401, avec cookie null ; ancien epoch refusé', async () => {
  const ck = cookieOf(await mk().login(post('/l', { code: env.SITE_ACCESS_CODE })));
  assert.equal(guard(new Request(URL0 + '/d'), env).status, 401);
  assert.equal(guard(new Request(URL0 + '/d', { headers: { cookie: ck } }), env), null);
  assert.equal(guard(new Request(URL0 + '/d', { headers: { cookie: ck } }), { ...env, SESSION_EPOCH: '2' }).status, 401);
});
test('logout efface le cookie', async () => {
  const res = await mk().logout(post('/o', {}));
  assert.match(res.headers.get('set-cookie'), /Max-Age=0/);
});
