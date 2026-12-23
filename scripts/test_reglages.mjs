// Vérifie que chaque réglage de chaque composant change vraiment quelque chose à l'écran.
// Usage : node scripts/test_reglages.mjs [slug…]   (SMOKE_CHANNEL=chrome pour le Chrome installé, --defauts pour lister les valeurs de départ fausses)
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'website'), args = process.argv.slice(2);
const lire = (f) => { const w = {}; new Function('window', fs.readFileSync(path.join(R, 'composants', f), 'utf8'))(w); return Object.values(w)[0]; };
const tous = [...lire('catalog.js'), ...lire('squelettes.js')], voulus = args.filter((a) => a[0] !== '-');
const liste = tous.filter((c) => c.status === 'ready' && (!voulus.length || voulus.includes(c.slug)));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => fs.readFile(path.join(R, decodeURIComponent(new URL(q.url, 'http://x').pathname)), (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': types[path.extname(q.url)] || 'application/octet-stream' }); r.end(e ? '' : d); })).listen(0);
const nav = await chromium.launch({ channel: process.env.SMOKE_CHANNEL || undefined }), fautes = [], defauts = [];

const OUVRIR = { 'setup-wizard': ['[data-suite]'], 'snackbar-undo': ['li button'], 'toast-stack': ['[data-push]', '[data-push]:nth-of-type(2)', '[data-push]:nth-of-type(3)'] };

async function controler(page, c) {
  if (!Array.isArray(c.controls) || c.controls.length < 2) fautes.push(`${c.slug} : moins de deux réglages`);
  if (!c.controls) return;
  await page.goto(`http://127.0.0.1:${srv.address().port}/composants/${c.slug}/demo.html`); await page.waitForTimeout(120);
  // Certaines pièces n'existent qu'après un geste.
  for (const s of OUVRIR[c.slug] || []) { await page.click(s); await page.waitForTimeout(150); }
  if (c.slug === 'scroll-reveal') await page.evaluate(() => { document.documentElement.classList.add('reveal-ready'); document.querySelector('[data-reveal]').classList.remove('is-in'); });
  const res = await page.evaluate((ctrls) => {
    const fige = document.createElement('style'); fige.textContent = '*,*::before,*::after{transition-property:none!important}'; document.head.append(fige);
    const f = document.createElement('style'); document.head.append(f);
    const noeuds = [...document.querySelectorAll('body, body *')], couleurs = () => noeuds.map((n) => ['', '::before', '::after'].map((p) => { const s = getComputedStyle(n, p || null); return [s.color, s.backgroundColor, s.fill, s.stroke, s.borderTopColor, s.borderBottomColor, s.backgroundImage, s.boxShadow, s.accentColor, s.outlineColor, s.caretColor, s.textDecorationColor].join(); }).join()).join('|');
    const out = [];
    for (const k of ctrls) {
      if (k.type === 'texte') { if (!document.querySelector(k.target)) out.push([k.id, 'cible introuvable ' + k.target]); continue; }
      if (k.type === 'accent') { const a = couleurs(); for (const v of ['--ui-accent', '--ui-chart-1']) document.documentElement.style.setProperty(v, '#0a7f83'); const b = couleurs(); for (const v of ['--ui-accent', '--ui-chart-1']) document.documentElement.style.removeProperty(v); if (a === b) out.push([k.id, 'la couleur ne change rien']); continue; }
      const essais = k.type === 'range' ? [k.default === k.max ? k.min : k.max] : k.type === 'toggle' ? [k.offValue] : k.options.filter((o) => o.value !== k.default).map((o) => o.value);
      for (const v of essais) {
        const regle = k.type === 'segmented' ? k.options.find((o) => o.value === v).css : k.css; if (!regle) { if (!k.cssVar && !k.attr) out.push([k.id, 'option sans effet : ' + v]); continue; }
        f.textContent = regle.replaceAll('$', v); let change = false, trouve = false; const morts = [];
        const regles = [...f.sheet.cssRules].flatMap((r) => r.selectorText ? [r] : [...r.cssRules]).map((r) => [r.selectorText, [...r.style]]); f.textContent = '';
        for (const [sel, props] of regles) {
          for (const un of sel.split(/,(?![^(]*\))/)) {
            const pseudo = /::view-transition/.test(un) ? null : (un.match(/::(before|after|backdrop|details-content)/) || [''])[0];
            if (pseudo === null) { change = trouve = true; continue; }
            const els = [...document.querySelectorAll(un.replace(/::[\w-]+/g, '').trim() || '*')]; if (!els.length) { morts.push(un.trim()); continue; }
            trouve = true; const lis = () => els.map((n) => { const s = getComputedStyle(n, pseudo || null); return props.map((p) => s.getPropertyValue(p)).join(); }).join('|');
            const a = lis(); if (k.type === 'range' && regle.includes(':$' + k.unit) && k.unit !== '%') { const p = props.find((x) => new RegExp(x.replace(/^(border|padding).*/, '$1') + '[\\w-]*:\\$').test(regle)); if (p) out.push([k.id, 'défaut', k.default, getComputedStyle(els[0], pseudo || null).getPropertyValue(p), p]); }
            f.textContent = regle.replaceAll('$', v); if (lis() !== a) change = true; f.textContent = '';
          }
        }
        if (!trouve) out.push([k.id, 'aucun élément pour ' + morts.join(', ')]); else if (!change) out.push([k.id, 'ne change rien (' + v + ')']);
      }
    }
    return out;
  }, c.controls);
  for (const [id, m, ...r] of res) (m === 'défaut' ? defauts : fautes).push(m === 'défaut' ? [c.slug, id, ...r] : `${c.slug} · ${id} : ${m}`);
}
const file = [...liste];
await Promise.all(Array.from({ length: 6 }, async () => { const p = await nav.newPage({ viewport: { width: 1100, height: 800 } }); while (file.length) { const c = file.shift(); try { await controler(p, c); } catch (e) { fautes.push(`${c.slug} : ${e.message.split('\n')[0]}`); } } }));
await nav.close(); srv.close();
if (args.includes('--defauts')) for (const [s, id, d, r, p] of defauts) { const n = parseFloat(r) * (/m?s$/.test(r) && r.endsWith('s') && !r.endsWith('ms') && d > 20 ? 1000 : 1); if (Number.isNaN(n) || Math.abs(n - d) > .6) console.log(`défaut ${s} ${id} ${d} ${r} ${p}`); }
fautes.forEach((x) => console.log('✗ ' + x)); console.log(`${liste.length} composants, ${liste.reduce((n, c) => n + (c.controls?.length || 0), 0)} réglages, ${fautes.length} faute(s).`);
process.exit(fautes.length ? 1 : 0);
