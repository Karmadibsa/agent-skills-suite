import test from 'node:test';
import assert from 'node:assert/strict';
import { createRefreshAuth, memoryStore } from '../src/refresh.mjs';

const secret = 'y'.repeat(40);
const mk = (t = { v: 1e12 }) => ({ t, a: createRefreshAuth({ store: memoryStore(), secret, now: () => t.v }) });

test('secret trop court refusé', () => assert.throws(() => createRefreshAuth({ store: memoryStore(), secret: 'court' })));
test('connexion : accès valide', async () => {
  const { a } = mk(); const s = await a.login('axel');
  assert.equal(a.verifyAccess(s.access).claims.sub, 'axel');
});
test('accès expiré après 15 min, falsifié refusé', async () => {
  const { a, t } = mk(); const s = await a.login('axel');
  assert.equal(a.verifyAccess(s.access.slice(0, -2) + 'AA').valid, false);
  t.v += 16 * 60e3; assert.equal(a.verifyAccess(s.access).reason, 'expired');
});
test('rafraîchissement : rotation, nouveau jeton différent', async () => {
  const { a } = mk(); const s = await a.login('axel'); const r = await a.refresh(s.refresh);
  assert.equal(r.ok, true); assert.notEqual(r.refresh, s.refresh);
  assert.equal((await a.refresh(r.refresh)).ok, true);
});
test('réutilisation d’un ancien jeton : famille entière révoquée', async () => {
  const { a } = mk(); const s = await a.login('axel'); const r = await a.refresh(s.refresh);
  assert.equal((await a.refresh(s.refresh)).reason, 'reutilisation');
  assert.equal((await a.refresh(r.refresh)).reason, 'revoque');
});
test('jeton inconnu et jeton expiré refusés', async () => {
  const { a, t } = mk(); assert.equal((await a.refresh('nimportequoi')).reason, 'inconnu');
  const s = await a.login('axel'); t.v += 31 * 86400e3; assert.equal((await a.refresh(s.refresh)).reason, 'expire');
});
test('déconnexion révoque la famille', async () => {
  const { a } = mk(); const s = await a.login('axel'); await a.logout(s.refresh);
  assert.equal((await a.refresh(s.refresh)).reason, 'revoque');
});
test('le jeton brut n’est jamais stocké', async () => {
  const store = memoryStore(); const a = createRefreshAuth({ store, secret }); const s = await a.login('axel');
  assert.equal(await store.get(s.refresh), undefined);
});
