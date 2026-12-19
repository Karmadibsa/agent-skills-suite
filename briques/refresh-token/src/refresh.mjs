// Jeton d'accès court (HMAC) + jeton de rafraîchissement opaque, haché côté serveur, à rotation.
// Réutilisation d'un ancien jeton de rafraîchissement = vol présumé : toute la famille est révoquée.
// `store` : { get(id), set(id, rec), revokeFamily(family) } asynchrone. Aucune dépendance.
import { createHmac, createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const b64 = (b) => Buffer.from(b).toString('base64url');
const sha = (s) => createHash('sha256').update(s).digest('hex');

export function memoryStore() {
  const recs = new Map();
  return {
    async get(id) { return recs.get(id); },
    async set(id, rec) { recs.set(id, rec); },
    async revokeFamily(family) { for (const r of recs.values()) if (r.family === family) r.revoked = true; },
  };
}

export function createRefreshAuth({ store, secret, accessTtlS = 900, refreshTtlS = 30 * 86400, now = () => Date.now() }) {
  if (!secret || secret.length < 32) throw new Error('secret de 32 caractères minimum');
  const signAccess = (sub, family) => {
    const iat = Math.floor(now() / 1000);
    const body = b64(JSON.stringify({ sub, fam: family, iat, exp: iat + accessTtlS }));
    return `${body}.${b64(createHmac('sha256', secret).update(body).digest())}`;
  };
  async function issue(sub, family = b64(randomBytes(12))) {
    const refresh = b64(randomBytes(32));
    const id = sha(refresh);
    await store.set(id, { sub, family, used: false, revoked: false, exp: Math.floor(now() / 1000) + refreshTtlS });
    return { access: signAccess(sub, family), refresh, family };
  }
  return {
    login: (sub) => issue(sub),
    verifyAccess(token) {
      try {
        const [body, sig] = String(token).split('.');
        const exp = Buffer.from(b64(createHmac('sha256', secret).update(body).digest()));
        const got = Buffer.from(sig || '');
        if (exp.length !== got.length || !timingSafeEqual(exp, got)) return { valid: false, reason: 'signature' };
        const c = JSON.parse(Buffer.from(body, 'base64url').toString());
        if (c.exp * 1000 <= now()) return { valid: false, reason: 'expired' };
        return { valid: true, claims: c };
      } catch { return { valid: false, reason: 'format' }; }
    },
    async refresh(refreshToken) {
      const rec = await store.get(sha(String(refreshToken)));
      if (!rec) return { ok: false, reason: 'inconnu' };
      if (rec.revoked) return { ok: false, reason: 'revoque' };
      if (rec.used) { await store.revokeFamily(rec.family); return { ok: false, reason: 'reutilisation' }; }
      if (rec.exp * 1000 <= now()) return { ok: false, reason: 'expire' };
      rec.used = true;
      await store.set(sha(String(refreshToken)), rec);
      return { ok: true, ...(await issue(rec.sub, rec.family)) };
    },
    async logout(refreshToken) {
      const rec = await store.get(sha(String(refreshToken)));
      if (rec) await store.revokeFamily(rec.family);
    },
  };
}
