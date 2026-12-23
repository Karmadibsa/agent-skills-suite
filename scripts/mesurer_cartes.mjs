#!/usr/bin/env node
/* Mesure la hauteur de chaque démo et choisit la taille de sa carte sur la page Composants.
   Lancé par : python scripts/build_site.py --mesurer [slug…]     (SMOKE_CHANNEL=chrome pour le Chrome installé)
   Écrit scripts/cartes.json : { slug: [colonnes, rangées, hauteur sur téléphone] }. Un champ "carte" du catalogue l'emporte. */
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ICI = fileURLToPath(new URL('.', import.meta.url)), RACINE = resolve(ICI, '../website');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.avif': 'image/avif' };
const serveur = createServer(async (q, r) => {
  try { const f = join(RACINE, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(RACINE)) throw 0; const b = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(b); }
  catch { r.writeHead(404); r.end(); }
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const lire = async (f) => { const t = await readFile(join(RACINE, 'composants', f), 'utf8'); return JSON.parse(t.slice(t.indexOf(' = [') + 3).trim().replace(/;\s*$/, '')); };
const tous = [...await lire('catalog.js'), ...await lire('squelettes.js')];
const but = join(ICI, 'cartes.json'); let cartes = {}; try { cartes = JSON.parse(await readFile(but, 'utf8')); } catch { /* premier passage */ }
const choix = process.argv.slice(2), file = tous.filter((c) => !choix.length || choix.includes(c.slug));
const nav = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});
// Une rangée = 150 px + 18 px d'écart. Titre et marges de la carte : 104 px.
const rangees = (h) => Math.ceil((h + 104 + 18) / 168);
await Promise.all(Array.from({ length: 6 }, async () => {
  const page = await nav.newPage({ reducedMotion: 'reduce' });
  for (let c; (c = file.shift());) {
    const h = {};
    for (const l of [330, 400, 620, 820]) {
      await page.setViewportSize({ width: l, height: 200 }); await page.goto(`http://127.0.0.1:${serveur.address().port}/composants/${c.slug}/demo.html?theme=light`);
      h[l] = await page.evaluate(async () => { document.body.classList.add('is-preview'); await document.fonts.ready; await new Promise((r) => setTimeout(r, 60)); const n = document.querySelector('[data-snippet]') || document.body; return Math.ceil(Math.max(n.scrollHeight, n.getBoundingClientRect().height) + (n.getBoundingClientRect().left > 4 ? 28 : 0)); });
    }
    const un = rangees(h[400]), deux = rangees(h[820]), page2 = c.family === 'Écrans complets' || /^(Hero|Barre|Pied)/.test(c.family);
    const large = un > 3 && deux * 2 <= un * 1.34;
    cartes[c.slug] = c.carte || (c.ecran === 'telephone' ? [1, 5, 760] : page2 ? [1, Math.max(2, Math.min(rangees(h[620]), 5)), Math.min(620, Math.max(230, h[330] + 104))] : [large ? 2 : 1, Math.max(2, Math.min(large ? deux : un, 5)), Math.min(620, Math.max(230, h[330] + 104))]);
  }
}));
await nav.close(); serveur.close();
const connus = new Set(tous.map((c) => c.slug));
await writeFile(but, '{\n' + Object.keys(cartes).filter((s) => connus.has(s)).sort().map((s) => `  ${JSON.stringify(s)}: ${JSON.stringify(cartes[s])}`).join(',\n') + '\n}\n');
console.log(`${choix.length || tous.length} cartes mesurées.`);
