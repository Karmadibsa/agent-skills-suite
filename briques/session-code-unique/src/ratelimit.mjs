// Limite d'essais par origine (5 échecs, blocage 15 min). L'IP n'est jamais stockée : condensé salé tronqué.
// `store` : { get(key), set(key, value) }, asynchrone ; par défaut en mémoire.
import { createHash } from 'node:crypto';

export function memoryStore() {
  const m = new Map();
  return { async get(k) { return m.get(k); }, async set(k, v) { m.set(k, v); } };
}

export function fingerprint(request, secret) {
  const ip = (request.headers.get('x-nf-client-connection-ip') || request.headers.get('x-forwarded-for') || 'inconnu').split(',')[0].trim();
  return createHash('sha256').update(`${secret}|${ip}`).digest('hex').slice(0, 24);
}

export function createLimiter(store, { max = 5, blockMs = 15 * 60 * 1000 } = {}) {
  return {
    // Échec fermé pour le compteur ? Non : si le stockage tombe, l'accès reste ouvert (choix déclaré).
    async isBlocked(key, now = Date.now()) {
      try { const s = await store.get(key); return !!s && s.until > now; } catch { return false; }
    },
    async fail(key, now = Date.now()) {
      try {
        const s = (await store.get(key)) || { n: 0, until: 0 };
        const n = s.until && s.until <= now ? 1 : s.n + 1;
        await store.set(key, { n, until: n >= max ? now + blockMs : 0 });
      } catch { /* protection, pas dépendance */ }
    },
    async reset(key) { try { await store.set(key, { n: 0, until: 0 }); } catch { /* idem */ } },
  };
}
