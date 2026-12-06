// Captures des pages produites par compare_skills.py et planche de jugement à l'aveugle.
//   node scripts/compare_shots.mjs evals/comparaison/<horodatage>
// Produit dans ce dossier : shots/*.png, aveugle.html (pages marquées A, B, C… dans un ordre
// tiré au hasard par demande), cle.json (correspondance lettre → variante, à ouvrir après le jugement).
// Playwright requis (voir scripts/smoke_site.mjs) ; SMOKE_CHANNEL=chrome pour le Chrome installé.
import { readdirSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const dir = resolve(process.argv[2] || '');
if (!process.argv[2]) { console.error('Usage : node scripts/compare_shots.mjs <dossier de résultats>'); process.exit(1); }
const shots = join(dir, 'shots');
mkdirSync(shots, { recursive: true });
const runs = readdirSync(dir).filter(d => d.includes('__') && statSync(join(dir, d)).isDirectory());
const browser = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});
const mesures = {};
for (const run of runs) {
  const html = readdirSync(join(dir, run)).find(f => f.endsWith('.html'));
  if (!html) { mesures[run] = { erreur: 'aucune page' }; continue; }
  const m = { erreurs: [] };
  for (const [w, h] of [[1440, 900], [375, 812]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    p.on('pageerror', e => m.erreurs.push(e.message));
    await p.goto(pathToFileURL(join(dir, run, html)).href);
    await p.waitForTimeout(1200);
    await p.screenshot({ path: join(shots, `${run}__${w}.png`) });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w + 1) m.erreurs.push(`déborde à ${w} px (${sw})`);
    await ctx.close();
  }
  mesures[run] = m;
}
await browser.close();

const parTache = {};
for (const run of runs) (parTache[run.split('__')[0]] ||= []).push(run);
const cle = {};
let corps = '';
for (const [tache, liste] of Object.entries(parTache)) {
  const melange = liste.filter(r => !mesures[r].erreur).sort(() => Math.random() - 0.5);
  cle[tache] = {};
  corps += `<h2>${tache}</h2><div class="g">`;
  melange.forEach((run, i) => {
    const l = String.fromCharCode(65 + i);
    cle[tache][l] = run;
    corps += `<figure><figcaption>${l}</figcaption><img src="shots/${run}__1440.png" alt="${tache} ${l}, 1440 px"><img class="m" src="shots/${run}__375.png" alt="${tache} ${l}, 375 px"></figure>`;
  });
  corps += '</div>';
}
writeFileSync(join(dir, 'aveugle.html'), `<!doctype html><html lang="fr"><meta charset="utf-8"><title>Jugement à l'aveugle</title>
<style>body{font:16px system-ui;margin:24px;background:#f4f4f2;color:#1a1a1a}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(560px,1fr));gap:24px}
figure{margin:0;display:flex;gap:8px;align-items:flex-start}figcaption{font-weight:700;font-size:28px;width:32px}img{width:420px;border:1px solid #ccc}img.m{width:120px}</style>
<h1>Classez chaque demande, de la meilleure à la moins bonne, avant d'ouvrir cle.json</h1>${corps}</html>`);
writeFileSync(join(dir, 'cle.json'), JSON.stringify(cle, null, 1));
writeFileSync(join(dir, 'mesures.json'), JSON.stringify(mesures, null, 1));
console.log(`Planche : ${join(dir, 'aveugle.html')}`);
