// Jeton de session signé (HMAC-SHA256) : v1.<contenu base64url>.<signature base64url>
// Aucun secret dans le jeton. Brique générique : aucune dépendance.
import { createHmac, createHash, timingSafeEqual } from 'node:crypto';

export const TOKEN_VERSION = 1;
const b64 = (buf) => Buffer.from(buf).toString('base64url');
const DAY = 86400;

export function readConfig(env = process.env) {
  return {
    accessCode: env.SITE_ACCESS_CODE || '',
    secret: env.SITE_SESSION_SECRET || '',
    epoch: Number.parseInt(env.SESSION_EPOCH || '1', 10) || 1,
    cookieName: env.SESSION_COOKIE_NAME || 'site_session',
    ttlDays: Number.parseInt(env.SESSION_TTL_DAYS || '30', 10) || 30,
    renew: env.SESSION_RENEW !== '0',
  };
}

function sign(payload, secret) {
  return b64(createHmac('sha256', secret).update(payload).digest());
}

export function signSession(cfg, now = Date.now()) {
  const iat = Math.floor(now / 1000);
  const body = b64(JSON.stringify({ v: TOKEN_VERSION, ep: cfg.epoch, iat, exp: iat + cfg.ttlDays * DAY }));
  return `v${TOKEN_VERSION}.${body}.${sign(body, cfg.secret)}`;
}

// Ne lève jamais d'exception : renvoie { valid, reason, claims? }.
export function verifySession(token, cfg, now = Date.now()) {
  try {
    if (!cfg.secret) return { valid: false, reason: 'config' };
    if (typeof token !== 'string') return { valid: false, reason: 'format' };
    const parts = token.split('.');
    if (parts.length !== 3) return { valid: false, reason: 'format' };
    const [ver, body, sig] = parts;
    if (ver !== `v${TOKEN_VERSION}`) return { valid: false, reason: 'version' };
    const expected = Buffer.from(sign(body, cfg.secret));
    const given = Buffer.from(sig);
    if (expected.length !== given.length || !timingSafeEqual(expected, given)) return { valid: false, reason: 'signature' };
    const claims = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (claims.v !== TOKEN_VERSION) return { valid: false, reason: 'version' };
    if (claims.ep !== cfg.epoch) return { valid: false, reason: 'epoch' };
    if (!Number.isFinite(claims.exp) || claims.exp * 1000 <= now) return { valid: false, reason: 'expired' };
    return { valid: true, claims };
  } catch {
    return { valid: false, reason: 'format' };
  }
}

export function needsRenewal(claims, now = Date.now()) {
  return now / 1000 - claims.iat >= DAY;
}

// Comparaison en temps constant : hachage des deux côtés puis timingSafeEqual.
export function compareSecret(given, expected) {
  if (typeof given !== 'string' || typeof expected !== 'string' || !expected) return false;
  const h = (s) => createHash('sha256').update(s).digest();
  return timingSafeEqual(h(given), h(expected));
}

export function buildSessionCookie(token, cfg, url) {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(url).hostname);
  const attrs = [`${cfg.cookieName}=${token}`, 'Path=/', 'HttpOnly', 'SameSite=Strict', `Max-Age=${cfg.ttlDays * DAY}`];
  if (!local) attrs.push('Secure');
  return attrs.join('; ');
}

export function clearCookie(cfg, url) {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(url).hostname);
  return `${cfg.cookieName}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${local ? '' : '; Secure'}`;
}

export function readCookie(request, name) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return '';
}

export function requestHasSession(request, cfg, now = Date.now()) {
  return verifySession(readCookie(request, cfg.cookieName), cfg, now);
}
