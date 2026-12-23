// Chasse aux fausses interfaces : touche chaque commande visible de chaque démo et signale celles qui ne changent rien.
// Vérifie aussi que chaque partie nommée (champ « sel ») et chaque partie mise en avant (« vise ») existe à l'écran.
// Usage : node scripts/test_vivant.mjs [slug…]   (SMOKE_CHANNEL=chrome pour le Chrome installé)
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'website'), voulus = process.argv.slice(2);
const lire = (f) => { const w = {}; new Function('window', fs.readFileSync(path.join(R, 'composants', f), 'utf8'))(w); return Object.values(w)[0]; };
const file = [...lire('catalog.js'), ...lire('squelettes.js')].filter((c) => c.status === 'ready' && (!voulus.length || voulus.some((v) => c.slug.includes(v)))), total = file.length;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => fs.readFile(path.join(R, decodeURIComponent(new URL(q.url, 'http://x').pathname)), (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': types[path.extname(q.url.split('?')[0])] || 'application/octet-stream' }); r.end(e ? '' : d); })).listen(0);
const nav = await chromium.launch({ channel: process.env.SMOKE_CHANNEL || undefined }), fautes = [];
const COMMANDES = 'button:not(:disabled), a[href], input:not([type=hidden]):not(:disabled), select, summary, [role=button], [role=tab], [role=switch]';
// L'état complet de l'écran, en texte : contenu, attributs, valeurs, défilement, style des parties animées.
const etat = () => { const v = [...document.querySelectorAll('input, select, textarea')].map((n) => n.type === 'checkbox' || n.type === 'radio' ? n.checked : n.value).join(); return document.body.innerHTML + v + scrollX + scrollY + [...document.querySelectorAll('*')].reduce((s, n) => s + n.scrollTop + n.scrollLeft, 0) + document.querySelectorAll('dialog[open], details[open], :popover-open').length + (window.copied || '') + document.documentElement.className; };

async function controler(page, c) {
  const url = `http://127.0.0.1:${srv.address().port}/composants/${c.slug}/demo.html?theme=light`, aller = async () => { await page.goto('about:blank'); await page.goto(url); await page.waitForTimeout(60); };
  await page.setViewportSize(c.ecran ? { width: 390, height: 844 } : { width: 1000, height: 760 });
  const visible = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].some((x) => { const r = x.getBoundingClientRect(); return r.width && r.height && x.checkVisibility({ visibilityProperty: true }); }), sel);
  for (const [nom, sel] of [['mise en avant', c.vise], ...(c.parts || []).map((p) => [`partie « ${p.fr} »`, p.sel])]) {
    if (!sel) continue; await aller(); if (await visible(sel)) continue;
    if (c.montre) { await page.click(c.montre); await page.waitForTimeout(450); }
    if (!await visible(sel)) fautes.push(`${c.slug} : ${nom}, rien de visible pour « ${sel} »`);
  }
  let fichier = false; const choix = () => { fichier = true; }; page.on('filechooser', choix);
  await aller(); const n = await page.locator(COMMANDES).count();
  for (let i = 0; i < Math.min(n, 40); i++) {
    if (i) await aller(); const l = page.locator(COMMANDES).nth(i); if (!await l.isVisible().catch(() => false)) continue;
    const quoi = await l.evaluate((x) => ({ t: x.type || x.tagName, nom: (x.getAttribute('aria-label') || x.labels?.[0]?.textContent || x.textContent || '').trim().slice(0, 30), eteint: x.getAttribute('aria-disabled') === 'true', courant: x.matches('[aria-current], [aria-selected=true], [aria-pressed=true], [aria-checked=true], :checked'), ailleurs: x.matches('a[href]') && !(x.getAttribute('href') || '').startsWith('#') }));
    if (quoi.courant || quoi.ailleurs || quoi.eteint || ['text', 'search', 'email', 'tel', 'number', 'date', 'range', 'select-one', 'password', 'textarea', 'color', 'time', 'url'].includes(quoi.t)) continue;
    if (await l.evaluate((x) => x.matches('.logo'))) { // un logo ramène au départ : on part d'ailleurs
      const autre = page.locator(':is(nav, .panneau) a:not([aria-current]):visible'); if (!await autre.count()) await page.locator('[data-ouvre]:visible').first().click({ timeout: 900 }).catch(() => {}); if (await autre.count()) await autre.last().click();
    }
    if (quoi.t === 'submit') await l.evaluate((x) => x.form?.querySelectorAll('input').forEach((c) => { if (!c.value && !['checkbox', 'radio'].includes(c.type)) c.value = c.type === 'email' ? 'ines@exemple.fr' : c.type === 'tel' ? '0600000000' : 'Vélo'; }));
    const avant = await page.evaluate(etat); await l.click({ timeout: 900 }).catch(() => l.evaluate((x) => x.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })))); await page.waitForTimeout(90);
    let apres = await page.evaluate(etat).catch(() => 'parti'); if (apres === avant) { await page.waitForTimeout(500); apres = await page.evaluate(etat).catch(() => 'parti'); }
    if (apres === avant && !fichier) { // seconde chance : avec les mouvements, et après avoir fait défiler
      await page.emulateMedia({ reducedMotion: 'no-preference' }); await aller(); await page.evaluate(() => { scrollTo(0, 300); document.querySelectorAll('*').forEach((x) => { if (x.scrollHeight > x.clientHeight + 200) x.scrollTop = 300; }); }); await page.waitForTimeout(1300);
      const repos = await page.evaluate(etat); await page.waitForTimeout(300); if (repos === await page.evaluate(etat)) { await l.evaluate((x) => x.click()); await page.waitForTimeout(150); if (await page.evaluate(etat) !== repos) apres = 'vu'; } await page.emulateMedia({ reducedMotion: 'reduce' }); if (apres === 'vu') continue;
    }
    if (fichier) { fichier = false; continue; }
    if (apres === avant) fautes.push(`${c.slug} : « ${quoi.nom} » (${quoi.t}) ne change rien`);
    else if (apres !== 'parti' && apres.replace(/ aria-current="[^"]*"/g, '') === avant.replace(/ aria-current="[^"]*"/g, '')) fautes.push(`${c.slug} : « ${quoi.nom} » déplace le repère, mais pas le contenu`);
  }
  page.off('filechooser', choix);
}
await Promise.all(Array.from({ length: 8 }, async () => {
  const ctx = await nav.newContext({ reducedMotion: 'reduce' }); await ctx.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (s) => { window.copied = s; } } }); });
  const page = await ctx.newPage(); page.setDefaultTimeout(6000);
  for (let c; (c = file.shift());) await controler(page, c).catch((e) => fautes.push(`${c.slug} : ${e.message.split('\n')[0]}`));
}));
await nav.close(); srv.close();
console.log(fautes.sort().join('\n')); console.log(`${total} démos, ${fautes.length} faute(s).`); process.exitCode = fautes.length ? 1 : 0;
