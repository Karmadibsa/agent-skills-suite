#!/usr/bin/env node
/* Test de fumée du site dans un vrai navigateur (rapport d'audit 2026-12-02, AUD-05 et AUD-12).

   Usage :
     npm install --no-save --no-package-lock playwright@1.65.2
     npx playwright install chromium        # ou SMOKE_CHANNEL=chrome pour utiliser le Chrome installé
     node scripts/smoke_site.mjs
     node scripts/smoke_site.mjs --flows     # parcours interactifs et export autonome seuls
     node scripts/smoke_site.mjs --charts    # accès aux données et navigation entre niveaux
     node scripts/smoke_site.mjs --knowledge # mouvements, recherche et sélection de connaissances

   Pour l'accueil, la bibliothèque et chaque démo du catalogue, à 1280 px et à 375 px,
   avec et sans « mouvement réduit » :
   - aucune erreur JavaScript ni erreur de console ;
   - à 375 px, aucun débordement horizontal ;
   - en mouvement réduit, aucune animation infinie en cours et aucun bloc [data-reveal] resté invisible.
*/
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'website');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.avif': 'image/avif', '.jpg': 'image/jpeg' };

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = normalize(join(ROOT, path));
    if (!file.startsWith(ROOT)) throw new Error('hors du site');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('introuvable');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

// Les démos viennent du catalogue (même lecture que scripts/check_components.py)
const lire = async (f) => { const t = await readFile(join(ROOT, 'composants', f), 'utf8'); return JSON.parse(t.slice(t.indexOf(' = [') + 3).trim().replace(/;\s*$/, '')); };
const demos = [...await lire('catalog.js'), ...await lire('squelettes.js')].filter((c) => c.status === 'ready').map((c) => `/composants/${c.slug}/demo.html`);
const pages = ['/', '/connaissances/', '/composants/', '/composants/#bar-chart', '/composants/#famille-hero', '/composants/#squelettes/laterale-repliable', '/connaissances/#loi-fitts-pouce', '/connaissances/#pour-accueillir', '/mentions-legales.html', ...demos];

const browser = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});
if (['--flows', '--charts', '--knowledge'].some((arg) => process.argv.includes(arg))) {
  try {
    if (process.argv.includes('--knowledge')) {
      const { testKnowledge } = await import('./test_knowledge.mjs');
      await testKnowledge(browser, base);
    }
    if (process.argv.includes('--charts')) {
      const { testCharts } = await import('./test_charts.mjs');
      await testCharts(browser, base);
    }
    if (process.argv.includes('--flows')) {
      const { testComponentFlows } = await import('./test_component_flows.mjs');
      await testComponentFlows(browser, base);
    }
  } finally {
    await browser.close();
    server.close();
  }
  process.exit(0);
}
const failures = [];
let runs = 0;
// Six pages à la fois : même contrôle, six fois moins d'attente.
const parSix = async (liste, f) => { const file = [...liste]; await Promise.all(Array.from({ length: 6 }, async () => { while (file.length) await f(file.shift()); })); };

for (const reducedMotion of ['no-preference', 'reduce']) {
  for (const viewport of [{ width: 1280, height: 800 }, { width: 375, height: 812 }]) {
    const context = await browser.newContext({ viewport, reducedMotion });
    await parSix(pages, async (path) => {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(`exception : ${e.message}`));
      // Les ressources manquantes sont relevées avec leur adresse ; la demande automatique de favicon.ico ne compte pas
      page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(`console : ${m.text()}`); });
      page.on('response', (res) => { if (res.status() >= 400 && !res.url().endsWith('/favicon.ico')) errors.push(`HTTP ${res.status()} : ${res.url().replace(base, '')}`); });
      const label = `${path} @${viewport.width}px${reducedMotion === 'reduce' ? ' (mouvement réduit)' : ''}`;
      try {
        await page.goto(base + path, { waitUntil: 'load' });
        await page.waitForTimeout(400);
        const r = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          infinite: document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length,
          hiddenReveal: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length,
        }));
        // La navigation principale est présente et visible sur les pages du site
        if (!path.includes('/demo.html') && !(await page.getByRole('navigation', { name: 'Navigation principale' }).isVisible())) failures.push(`${label} : navigation principale absente ou invisible`);
        if (errors.length) failures.push(`${label} : ${errors.join(' | ')}`);
        if (viewport.width === 375 && r.overflow > 1) failures.push(`${label} : débordement horizontal de ${r.overflow} px`);
        if (reducedMotion === 'reduce' && r.infinite) failures.push(`${label} : ${r.infinite} animation(s) infinie(s) en mouvement réduit`);
        if (reducedMotion === 'reduce' && r.hiddenReveal) failures.push(`${label} : ${r.hiddenReveal} bloc(s) [data-reveal] invisible(s) en mouvement réduit`);
      } catch (e) {
        failures.push(`${label} : ${e.message}`);
      }
      runs++;
      await page.close();
    });
    await context.close();
  }
}

// Largeurs intermédiaires : la barre du haut et la mise en page tiennent de 320 px (WCAG 1.4.10) à l'écran large
const sitePages = pages.filter((p) => !p.includes('/demo.html'));
const sweep = [320, 600, 768, 901, 1024, 1180];
await parSix(sweep, async (width) => {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  for (const path of sitePages) {
    await page.goto(base + path, { waitUntil: 'load' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) failures.push(`${path} @${width}px : débordement horizontal de ${overflow} px`);
    runs++;
  }
  await page.close();
});
await browser.close();
server.close();

for (const f of failures) console.log(`ÉCHEC : ${f}`);
console.log(`${runs} chargements (${pages.length} pages × 2 largeurs × 2 réglages de mouvement, puis ${sitePages.length} pages × ${sweep.length} largeurs), ${failures.length} échec(s).`);
process.exit(failures.length ? 1 : 0);
