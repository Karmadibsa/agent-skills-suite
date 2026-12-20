// Trois gestionnaires au format Web (Request -> Response), compatibles Netlify Functions v2.
import { readConfig, signSession, verifySession, needsRenewal, compareSecret, buildSessionCookie, clearCookie, readCookie } from './session.mjs';
import { fingerprint } from './ratelimit.mjs';

const headers = (extra = {}) => ({ 'content-type': 'application/json', 'cache-control': 'no-store', ...extra });
const json = (status, data, extra) => new Response(JSON.stringify(data), { status, headers: headers(extra) });

export function originOk(request) {
  const origin = request.headers.get('origin');
  return !origin || origin === new URL(request.url).origin;
}

async function readJson(request, maxBytes = 4096) {
  const text = await request.text();
  if (text.length > maxBytes) throw new Error('trop gros');
  return JSON.parse(text || '{}');
}

export function createAuthHandlers({ limiter, env = process.env, now = () => Date.now() }) {
  const cfgOf = () => readConfig(env);
  return {
    async login(request) {
      const cfg = cfgOf();
      if (request.method !== 'POST') return json(405, { error: 'method' });
      if (!cfg.accessCode || !cfg.secret) return json(503, { error: 'config' }); // échec fermé
      if (!originOk(request)) return json(403, { error: 'origin' });
      let body;
      try { body = await readJson(request); } catch { return json(400, { error: 'corps' }); }
      const code = typeof body.code === 'string' ? body.code : '';
      if (!code) return json(400, { error: 'vide' }); // non compté comme tentative
      const key = fingerprint(request, cfg.secret);
      if (await limiter.isBlocked(key, now())) return json(429, { error: 'bloque' });
      if (!compareSecret(code, cfg.accessCode)) { await limiter.fail(key, now()); return json(401, { error: 'refuse' }); }
      await limiter.reset(key);
      return json(200, { ok: true }, { 'set-cookie': buildSessionCookie(signSession(cfg, now()), cfg, request.url) });
    },
    async session(request) {
      const cfg = cfgOf();
      const r = verifySession(readCookie(request, cfg.cookieName), cfg, now());
      if (!r.valid) return json(401, { authenticated: false });
      const extra = cfg.renew && needsRenewal(r.claims, now()) ? { 'set-cookie': buildSessionCookie(signSession(cfg, now()), cfg, request.url) } : {};
      return json(200, { authenticated: true }, extra);
    },
    async logout(request) {
      if (request.method !== 'POST') return json(405, { error: 'method' });
      if (!originOk(request)) return json(403, { error: 'origin' });
      return json(200, { ok: true }, { 'set-cookie': clearCookie(cfgOf(), request.url) });
    },
  };
}

// Garde à appeler en tête de TOUTE fonction qui lit ou écrit des données.
export function guard(request, env = process.env, now = Date.now()) {
  const cfg = readConfig(env);
  const r = verifySession(readCookie(request, cfg.cookieName), cfg, now);
  return r.valid ? null : json(401, { error: 'session' });
}
