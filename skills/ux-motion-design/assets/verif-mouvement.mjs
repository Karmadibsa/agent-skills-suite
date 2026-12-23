#!/usr/bin/env node
/**
 * verif-mouvement.mjs — Script réutilisable de recette des scènes animées, tactile long,
 * mouvement réduit et version sans JS (ux-motion-design, fiche 03 §4).
 *
 * Copier dans scripts/verif/ du projet et lancer :
 *   node scripts/verif/verif-mouvement.mjs http://127.0.0.1:8080/ --out artifacts/verif-motion
 *   node scripts/verif/verif-mouvement.mjs <url> [--scroll-steps 0,0.5,1] [--touch .mon-objet]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const args = process.argv.slice(2);
if (!args.length || args.includes('--help')) {
  console.log('Usage : node verif-mouvement.mjs <url> [--out dir] [--scroll-steps 0,0.5,1] [--touch selector]');
  process.exit(args.length ? 0 : 2);
}

const url = args[0];
const argOf = (flag, def) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const outDir = resolve(argOf('--out', 'verif-mouvement-out'));
const scrollSteps = argOf('--scroll-steps', '0,0.5,1')
  .split(',')
  .map((n) => Math.max(0, Math.min(1, Number(n))))
  .filter((n) => Number.isFinite(n));
const touchSelector = argOf('--touch', null);

mkdirSync(outDir, { recursive: true });

const launchOpts = { headless: true };
if (process.env.SMOKE_CHANNEL) launchOpts.channel = process.env.SMOKE_CHANNEL;

const browser = await chromium.launch(launchOpts);
const failures = [];
const shots = [];

try {
  // 1. Passe desktop + mobile : latence, planche contact au défilement et débordement
  const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktopCtx.newPage();
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') pageErrors.push(`console.error: ${m.text()}`); });

  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForSelector('body', { state: 'visible', timeout: 10000 });
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  const loadMs = Date.now() - t0;
  console.log(`LOAD_LATENCY_MS=${loadMs}`);

  for (const vp of [{ name: '1440', width: 1440, height: 900 }, { name: '375', width: 375, height: 812 }]) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    const maxY = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - window.innerHeight));
    for (let i = 0; i < scrollSteps.length; i++) {
      const k = scrollSteps[i];
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(maxY * k));
      await page.waitForTimeout(180);
      const file = `${vp.name}-step-${i}.png`;
      await page.screenshot({ path: join(outDir, file) });
      shots.push({ file, label: `${vp.name}px · défilement ${Math.round(k * 100)} %` });
    }
  }

  for (const w of [320, 375, 768, 1280, 1440, 1920]) {
    await page.setViewportSize({ width: w, height: 800 });
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (ov > 0) failures.push(`Débordement horizontal ${ov}px à ${w}px`);
  }

  // 2. Geste tactile long par CDP si --touch <selector> fourni
  if (touchSelector) {
    const touchCtx = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
    const tPage = await touchCtx.newPage();
    await tPage.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
    const target = tPage.locator(touchSelector).first();
    await target.waitFor({ state: 'visible', timeout: 10000 });
    const box = await target.boundingBox();
    if (!box) {
      failures.push(`Cible tactile introuvable : ${touchSelector}`);
    } else {
      const cdp = await touchCtx.newCDPSession(tPage);
      const x = Math.round(box.x + box.width / 2);
      const y = Math.round(box.y + box.height / 2);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, radiusX: 8, radiusY: 8, id: 1 }] });
      await tPage.waitForTimeout(220);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + 28, y: y - 40, radiusX: 8, radiusY: 8, id: 1 }] });
      await tPage.waitForTimeout(120);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await tPage.screenshot({ path: join(outDir, 'touch-after.png') });
      shots.push({ file: 'touch-after.png', label: `Tactile long + glisser sur ${touchSelector}` });
    }
    await touchCtx.close();
  }

  if (pageErrors.length) failures.push(...pageErrors);
  await desktopCtx.close();

  // 3. Mouvement réduit : 0 animation Web active (incluant ::before / ::after via subtree)
  const rmCtx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
  await rmPage.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  await rmPage.waitForTimeout(200); // une animation terminée avec fill reste listée : ne compter que celles en cours
  const animCount = await rmPage.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  console.log(`REDUCED_MOTION_ANIMATIONS=${animCount}`);
  if (animCount > 0) failures.push(`prefers-reduced-motion: reduce laisse ${animCount} animation(s) active(s)`);
  await rmCtx.close();

  // 4. Sans JavaScript : tout le contenu reste lisible
  const noJsCtx = await browser.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
  const textLen = await noJsPage.evaluate(() => (document.body?.innerText || '').trim().length);
  console.log(`NO_JS_TEXT_LENGTH=${textLen}`);
  if (textLen === 0) failures.push('Page vide sans JavaScript');
  await noJsPage.screenshot({ path: join(outDir, 'no-js.png') });
  shots.push({ file: 'no-js.png', label: 'Sans JavaScript (contenu lisible)' });
  await noJsCtx.close();

  // Planche contact HTML locale
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cards = shots.map((s) => `<figure style="margin:0;background:#161b22;border:1px solid #30363d;border-radius:8px;overflow:hidden"><figcaption style="padding:8px 12px;font:600 13px/1.3 monospace;color:#e6edf3">${esc(s.label)}</figcaption><img src="${esc(s.file)}" alt="${esc(s.label)}" style="display:block;width:100%;height:auto"></figure>`).join('\n');
  writeFileSync(join(outDir, 'planche-contact.html'), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Planche contact — ${esc(url)}</title></head><body style="margin:24px;background:#0d1117;color:#e6edf3;font-family:system-ui,sans-serif"><h1 style="margin:0 0 16px;font-size:18px">Planche contact · ${esc(url)}</h1><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px">${cards}</div></body></html>`);

  console.log(`SHOTS=${shots.length} OUT=${outDir}`);
  if (failures.length) {
    console.error('FAILURES:\n- ' + failures.join('\n- '));
    process.exitCode = 1;
  } else {
    console.log('VERIF_MOUVEMENT_OK');
  }
} finally {
  await browser.close();
}
