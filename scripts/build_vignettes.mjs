#!/usr/bin/env node
/* Photographie chaque démo du catalogue et range les vignettes par famille.

   Usage : node scripts/build_vignettes.mjs <dossier de sortie>   (SMOKE_CHANNEL=chrome pour le Chrome installé)
   puis    python scripts/build_site.py --vignettes <dossier>
   Une vignette = 480 × 328 px, sur fond clair, cadrée au plus près du composant. */
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const RACINE = resolve(fileURLToPath(new URL('..', import.meta.url)), 'website');
const sortie = resolve(process.argv[2] || 'vignettes');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
// Quelques démos ne montrent rien avant un geste : on le fait avant la photo. « tout » cadre l'écran entier.
const GESTES = {
  'mega-menu': { clic: '[data-menu-btn=produits]', tout: 1 }, 'offline-banner': { clic: ['#off', '#add'], tout: 1 }, 'pwa-install-prompt': { clic: '#simuler', tout: 1 },
  'bottom-sheet': { clic: 'main button', tout: 1 }, 'command-palette': { clic: 'main button', tout: 1 }, 'toast-stack': { clic: ['[data-push] >> nth=0', '[data-push] >> nth=1', '[data-push] >> nth=2'], tout: 1 }, 'dock-magnification': { survol: '.dock-item:nth-child(4)' }, 'nav-mega-menu': { largeur: 1100, clic: '.top', tout: 1 },
  'spotlight-card': { survol: '[data-snippet] > :nth-child(2)' }, 'collapsible-sidebar': { largeur: 960, tout: 1 }, 'pinned-horizontal-scroll': { defile: 0.35, tout: 1 },
};
const serveur = createServer(async (q, r) => {
  try { const f = join(RACINE, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(RACINE)) throw 0; const b = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(b); }
  catch { r.writeHead(404); r.end(); }
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${serveur.address().port}/composants/`;
const texte = await readFile(join(RACINE, 'composants/catalog.js'), 'utf8');
const liste = JSON.parse(texte.slice(texte.indexOf('CATALOG =') + 9).trim().replace(/;\s*$/, '')).filter((c) => c.status === 'ready').map((c) => c.slug);
const choix = process.argv.slice(3); const file = choix.length ? choix : [...liste];
await mkdir(sortie, { recursive: true });
const nav = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});
await Promise.all(Array.from({ length: 6 }, async () => {
  const page = await nav.newPage({ viewport: { width: 760, height: 519 }, reducedMotion: 'reduce' });
  for (let s; (s = file.shift());) {
    const g = GESTES[s] || {}; await page.setViewportSize({ width: g.largeur || 760, height: Math.round((g.largeur || 760) * 328 / 480) });
    await page.goto(`${base}${s}/demo.html?theme=light`); await page.evaluate(() => document.fonts.ready);
    await page.evaluate((d) => { const n = document.querySelector('[data-snippet]') || document.querySelector('main'), r = n.getBoundingClientRect(); if (d) scrollTo(0, r.top + r.height * d); else if (r.bottom > innerHeight) n.scrollIntoView({ block: r.height > innerHeight ? 'start' : 'center', behavior: 'instant' }); }, g.defile || 0);
    for (const c of [g.clic || []].flat()) await page.locator(c).first().click({ timeout: 3000 }).catch(() => console.log(`${s} : geste « ${c} » impossible`));
    if (g.survol) await page.locator(g.survol).first().hover();
    await page.waitForTimeout(400);
    // Cadre : le plus petit rectangle de rapport 480/328 qui entoure le composant, sans dépasser la page.
    const c = await page.evaluate((tout) => {
      document.querySelectorAll('.demo-hint').forEach((n) => { n.style.visibility = 'hidden'; });
      const n = document.querySelector('[data-snippet]') || document.querySelector('main'), r = n.getBoundingClientRect(), R = 480 / 328, H = innerHeight;
      if (tout) return { x: 0, y: 0, width: innerWidth, height: H };
      let w = Math.min(Math.max(r.width + 40, 380), 760), h = w / R; if (r.height + 40 > h) { h = Math.min(r.height + 40, H); w = Math.min(760, h * R); h = w / R; }
      return { x: Math.max(0, Math.min(760 - w, r.x + r.width / 2 - w / 2)), y: Math.max(0, Math.min(H - h, r.height + 40 > h ? r.y - 20 : r.y + r.height / 2 - h / 2)), width: w, height: h };
    }, g.tout);
    await page.screenshot({ path: join(sortie, `${s}.png`), clip: c });
  }
}));
await nav.close(); serveur.close();
console.log(`${choix.length || liste.length} vignettes dans ${sortie}`);
