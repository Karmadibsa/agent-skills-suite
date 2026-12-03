#!/usr/bin/env node
/* Recette d'une ou plusieurs présentations faites avec starter.html (skill presentation-html, fiche 03).

   Prérequis, une fois, dans le dossier du projet :
     npm install --no-save --no-package-lock playwright@1.65.2
     npx playwright install chromium        (ou ajouter --chrome pour utiliser le Chrome installé)

   Usage :
     node recette.mjs deck-decideur.html deck-technique.html [--chrome] [--out recette]

   Produit dans le dossier --out (par défaut « recette ») :
     - <deck>/NN.png : chaque diapo dans son état final (toutes les étapes jouées), à 1920 × 1080 ;
     - planche-<deck>.png : planche contact pour la relecture « slop » côte à côte (fiche 03 §7) ;
     - presentateur-<deck>.png : le mode présentateur, pour vérifier que la diapo n'est pas rognée ;
     - recette.json : deckAudit() de chaque deck, transitions, mouvement réduit, temps de parole sur toute la séance.
   Code de sortie 1 si une erreur bloquante est trouvée. */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const useChrome = args.includes('--chrome');
const outIdx = args.indexOf('--out');
const outDir = resolve(outIdx >= 0 ? args[outIdx + 1] : 'recette');
const decks = args.filter((a, k) => a.endsWith('.html') && args[k - 1] !== '--out');
if (!decks.length) { console.error('Usage : node recette.mjs deck.html [autre-deck.html] [--chrome] [--out dossier]'); process.exit(2); }
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch(useChrome ? { channel: 'chrome' } : {});
const report = { date: new Date().toISOString(), decks: [], seance: {}, bloquant: [] };
const speakers = {};

for (const file of decks) {
  const name = basename(file, '.html');
  const url = pathToFileURL(resolve(file)).href;
  const dir = join(outDir, name);
  mkdirSync(dir, { recursive: true });
  const r = { deck: name, erreursJs: [] };

  // 1. Recette interne du moteur et captures de chaque diapo
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => r.erreursJs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('[audit]')) r.erreursJs.push(m.text()); });
  await page.goto(url);
  await page.waitForTimeout(600);
  r.deckAudit = await page.evaluate(() => {
    if (!window.deckAudit) return { ok: false, errors: ['deckAudit() absent : ce fichier ne vient pas du moteur starter.html'] };
    const x = window.deckAudit();
    return { ok: x.ok, errors: x.errors, warns: x.warns, compositions: x.layouts, provisoires: x.slots };
  });
  const meta = await page.evaluate(() => [...document.querySelectorAll('.stage > .slide')].map((s) => ({
    annexe: !!s.dataset.annex, titre: s.dataset.title || '', intervenant: s.dataset.speaker || '',
    mots: [...s.querySelectorAll('.notes p')].map((p) => p.textContent).join(' ').split(/\s+/).filter(Boolean).length,
  })));
  r.diapos = meta.length;
  for (let k = 1; k <= meta.length; k++) {
    await page.goto('about:blank');
    await page.goto(url + '#' + k + '.99');
    await page.waitForTimeout(1500);
    await page.screenshot({ path: join(dir, String(k).padStart(2, '0') + '.png') });
  }

  // 2. Transitions : à 40, 140 et 260 ms d'un changement de diapo, une diapo opaque reste à l'écran (aucun flash noir)
  r.transitions = [];
  for (let k = 1; k < meta.length; k++) {
    await page.goto('about:blank');
    await page.goto(url + '#' + k + '.99');
    await page.waitForTimeout(250);
    await page.keyboard.press('ArrowRight');
    let t0 = 0;
    for (const ms of [40, 140, 260]) {
      await page.waitForTimeout(ms - t0); t0 = ms;
      // Une diapo au moins est affichée avec une opacité effective (elle et ses parents) proche de 1
      const ok = await page.evaluate(() => [...document.querySelectorAll('.slide')].some((s) => {
        if (s.closest('.thumb, .toc, .presenter, #presenter')) return false;
        let o = 1;
        for (let e = s; e && e !== document.documentElement; e = e.parentElement) {
          const cs = getComputedStyle(e);
          if (cs.display === 'none' || cs.visibility === 'hidden') return false;
          o *= parseFloat(cs.opacity);
        }
        const r = s.getBoundingClientRect();
        return o >= 0.98 && r.width > 0 && r.height > 0;
      }));
      if (!ok) r.transitions.push(`diapo ${k} → ${k + 1} à ${ms} ms : écran sans diapo opaque`);
    }
  }

  // 3. Mode présentateur : la diapo entière reste visible à gauche du panneau
  await page.goto('about:blank'); await page.goto(url + '#1');
  await page.waitForTimeout(300);
  await page.keyboard.press('p');
  await page.waitForTimeout(300);
  r.presentateur = await page.evaluate(() => {
    const st = document.querySelector('#stage').getBoundingClientRect(), dk = document.querySelector('#deck').getBoundingClientRect();
    return { diapoEntiere: st.left >= dk.left - 1 && st.right <= dk.right + 1 && st.top >= dk.top - 1 && st.bottom <= dk.bottom + 1 };
  });
  await page.screenshot({ path: join(outDir, `presentateur-${name}.png`) });
  await ctx.close();

  // 4. Mouvement réduit : 60 ms après un changement de diapo, aucune animation en cours
  const ctxR = await browser.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
  const pr = await ctxR.newPage();
  await pr.goto(url + '#1'); await pr.waitForTimeout(300);
  r.mouvementReduit = [];
  for (let k = 1; k < Math.min(meta.length, 12); k++) {
    await pr.keyboard.press('ArrowRight');
    await pr.waitForTimeout(60);
    const n = await pr.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    if (n) r.mouvementReduit.push(`après le clic ${k} : ${n} animation(s) en cours`);
  }
  await ctxR.close();

  // 5. Planche contact : une page d'images, capturée (aucune dépendance en plus)
  const sheet = await browser.newPage({ viewport: { width: 1920, height: 400 } });
  const imgs = meta.map((m, k) => `<figure><img src="${pathToFileURL(join(dir, String(k + 1).padStart(2, '0') + '.png')).href}"><figcaption>${String(k + 1).padStart(2, '0')}${m.annexe ? ' · annexe' : ''} · ${m.titre.replace(/[<&]/g, '')}</figcaption></figure>`).join('');
  // Page écrite sur disque puis ouverte en file:// : une page vide ne peut pas charger d'images locales
  const sheetFile = join(outDir, `planche-${name}.html`);
  writeFileSync(sheetFile, `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;background:#111;font:14px system-ui;color:#ddd}main{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}img{width:100%;display:block;border:1px solid #333}figure{margin:0}figcaption{padding:4px 0}</style><main>${imgs}</main>`);
  await sheet.goto(pathToFileURL(sheetFile).href);
  await sheet.waitForTimeout(500);
  await sheet.screenshot({ path: join(outDir, `planche-${name}.png`), fullPage: true });
  await sheet.close();

  // 6. Temps de parole estimé (135 mots/min) pour la séance entière
  meta.filter((m) => !m.annexe).forEach((m) => { speakers[m.intervenant || '—'] = (speakers[m.intervenant || '—'] || 0) + m.mots / 135 * 60; });

  if (!r.deckAudit.ok) report.bloquant.push(`${name} : deckAudit() en échec (${r.deckAudit.errors.length} erreur(s))`);
  if (r.erreursJs.length) report.bloquant.push(`${name} : ${r.erreursJs.length} erreur(s) JavaScript`);
  if (r.transitions.length) report.bloquant.push(`${name} : ${r.transitions.length} transition(s) avec un écran vide`);
  if (r.mouvementReduit.length) report.bloquant.push(`${name} : animations actives en mouvement réduit`);
  if (!r.presentateur.diapoEntiere) report.bloquant.push(`${name} : diapo rognée en mode présentateur`);
  report.decks.push(r);
}

const vals = Object.values(speakers), mean = vals.reduce((a, b) => a + b, 0) / (vals.length || 1);
report.seance = {
  intervenants: Object.fromEntries(Object.entries(speakers).map(([n, s]) => { const sec = Math.round(s); return [n, `${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, '0')} s`]; })),
  alertes: Object.entries(speakers).filter(([, s]) => mean && Math.abs(s - mean) / mean > 0.2).map(([n, s]) => `${n} : ${Math.round((s - mean) / mean * 100)} % par rapport à la moyenne`),
};
await browser.close();
writeFileSync(join(outDir, 'recette.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ bloquant: report.bloquant, seance: report.seance, avertissements: report.decks.map((d) => ({ deck: d.deck, warns: (d.deckAudit.warns || []).length })) }, null, 2));
console.log(`Captures et planches : ${outDir}`);
process.exit(report.bloquant.length ? 1 : 0);
