#!/usr/bin/env node
/**
 * recette-cookies.mjs : ce qu'un site dépose AVANT le choix, après un refus, après un accord, après un retrait.
 * Relève des faits. Ne conclut jamais à une conformité juridique (legal-compliance, fiche 06).
 *
 *   node recette-cookies.mjs <url> --refuser "<sélecteur>" --accepter "<sélecteur>" [--rouvrir "<sélecteur>"]
 *        [--exempts session,panier] [--attente 2500] [--json releve.json]
 *
 * Sélecteurs Playwright acceptés, ex. "text=Tout refuser". Demande Playwright dans le projet.
 * Navigateur déjà installé : SMOKE_CHANNEL=chrome. Aucune valeur de cookie ou de stockage n'est lue ni écrite.
 * --exempts : noms (cookies, clés de stockage, domaines) justifiés par écrit comme strictement nécessaires.
 * Code 0 : tout joué, rien à signaler. 1 : points à examiner. 2 : recette impossible ou incomplète.
 */
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = (nom, defaut = null) => { const i = args.indexOf(nom); return i >= 0 && args[i + 1] ? args[i + 1] : defaut; };
const url = args[0];
if (!url || url.startsWith('--')) {
  console.error('Usage : node recette-cookies.mjs <url> --refuser <sél.> --accepter <sél.> [--rouvrir <sél.>] [--exempts a,b] [--json f]');
  process.exit(2);
}
let chromium;
try { ({ chromium } = createRequire(join(process.cwd(), 'x.js'))('playwright')); }
catch { console.error('Non fait : Playwright absent de ce projet. Faire la recette à la main (fiche 06).'); process.exit(2); }

const refuser = opt('--refuser'), accepter = opt('--accepter'), rouvrir = opt('--rouvrir');
const attente = Math.max(0, Number(opt('--attente', '2500')) || 0);
const exempts = new Set((opt('--exempts', '') || '').split(',').map((s) => s.trim()).filter(Boolean));
const hote = new URL(url).hostname;
const signaler = [], nonFait = [], etats = {};

const navigateur = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});

/** Un navigateur neuf par scénario : sinon le premier choix fausse les suivants. */
async function scenario(nom, actions) {
  const ctx = await navigateur.newContext();
  const page = await ctx.newPage();
  let tiers = new Set();
  page.on('request', (r) => { try { const h = new URL(r.url()).hostname; if (h && h !== hote) tiers.add(h); } catch { /* data:, blob: */ } });
  const releve = async (etape) => {
    await page.waitForTimeout(attente);
    const maintenant = Date.now() / 1000;
    const cookies = (await ctx.cookies()).map((c) => ({ nom: c.name, domaine: c.domain, jours: c.expires > 0 ? Math.round((c.expires - maintenant) / 86400) : null,
      secure: c.secure, httpOnly: c.httpOnly, sameSite: c.sameSite }));
    const cles = await page.evaluate(() => {
      const lire = (f) => { try { return Object.keys(f()); } catch { return []; } };
      return { local: lire(() => localStorage), session: lire(() => sessionStorage) };
    });
    etats[etape] = { cookies, stockage: cles, tiers: [...tiers].sort() };
    tiers = new Set();
    return etats[etape];
  };
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    await actions(page, releve);
  } catch (e) { nonFait.push(`${nom} : ${String(e.message).split('\n')[0]}`); }
  await ctx.close();
}
const cliquer = (page, sel) => page.locator(sel).first().click({ timeout: 8000 });
const noms = (e) => [...e.cookies.map((c) => c.nom), ...e.stockage.local, ...e.stockage.session, ...e.tiers];
const suspects = (e, connus = new Set()) => [...new Set(noms(e))].filter((n) => !exempts.has(n) && !connus.has(n));

await scenario('avant le choix', async (page, releve) => {
  const e = await releve('avant');
  for (const n of suspects(e)) signaler.push(`Avant tout choix : « ${n} » présent. Strictement nécessaire ou exempté ? Sinon à bloquer.`);
  if (refuser && accepter) {
    const [r, a] = await Promise.all([refuser, accepter].map((s) => page.locator(s).first().isVisible()));
    if (a && !r) signaler.push('Accepter est visible au premier niveau, refuser non.');
  }
});
if (refuser) {
  await scenario('refus', async (page, releve) => {
    const avant = new Set(noms(etats.avant ?? { cookies: [], stockage: { local: [], session: [] }, tiers: [] }));
    await cliquer(page, refuser);
    for (const n of suspects(await releve('refus'), avant)) signaler.push(`Après refus : « ${n} » apparaît. Mémoire du refus, ou traceur ?`);
    await page.reload({ waitUntil: 'load' });
    const e = await releve('refus_recharge');
    for (const n of suspects(e, new Set([...avant, ...noms(etats.refus)]))) signaler.push(`Après refus et rechargement : « ${n} » apparaît.`);
    if (await page.locator(refuser).first().isVisible()) signaler.push('Le choix est redemandé juste après un refus.');
  });
} else nonFait.push('refus : --refuser non fourni');
if (accepter) {
  await scenario('accord', async (page, releve) => {
    await cliquer(page, accepter);
    await releve('accord');
    if (!rouvrir || !refuser) { nonFait.push('retrait : --rouvrir et --refuser nécessaires'); return; }
    await cliquer(page, rouvrir);
    await cliquer(page, refuser);
    await page.reload({ waitUntil: 'load' });
    const apres = await releve('retrait');
    const permis = new Set([...noms(etats.avant), ...noms(etats.refus_recharge ?? etats.avant)]);
    for (const n of suspects(apres, permis)) signaler.push(`Après retrait : « ${n} » reste présent ou appelé.`);
  });
} else nonFait.push('accord et retrait : --accepter non fourni');
await navigateur.close();

const rapport = { url: new URL(url).origin + new URL(url).pathname, date: new Date().toISOString(), etats, a_examiner: signaler, non_fait: nonFait,
  limites: ['Une seule page, un seul navigateur.', 'Empreinte de navigateur et traitement côté serveur non détectés.', 'Choix par finalité, clavier et texte du bandeau : à vérifier à la main.', 'Relevé technique, pas un avis juridique.'] };
if (opt('--json')) writeFileSync(opt('--json'), JSON.stringify(rapport, null, 2));
for (const [k, e] of Object.entries(etats)) console.log(`${k} : ${e.cookies.length} cookie(s), ${e.stockage.local.length + e.stockage.session.length} clé(s) de stockage, tiers : ${e.tiers.join(', ') || 'aucun'}`);
for (const s of signaler) console.log('À EXAMINER ', s);
for (const s of nonFait) console.log('NON FAIT ', s);
for (const s of rapport.limites) console.log('LIMITE ', s);
process.exit(signaler.length ? 1 : nonFait.length || !etats.avant ? 2 : 0);
