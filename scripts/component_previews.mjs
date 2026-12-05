#!/usr/bin/env node
/**
 * Génère l'aperçu (preview.jpg, 640 × 400) de chaque composant prêt, affiché dans l'index de la bibliothèque.
 * La démo est rendue à 800 × 500 en thème clair, mouvement réduit, à l'échelle 0,8.
 * Usage : node scripts/component_previews.mjs [slug…]   (sans argument : tous les composants prêts)
 * Navigateur : Chromium de Playwright, ou Chrome installé avec SMOKE_CHANNEL=chrome.
 */
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'website', 'composants');
const text = await readFile(join(ROOT, 'catalog.js'), 'utf8');
const catalog = JSON.parse(text.slice(text.indexOf('window.COMPONENT_CATALOG =') + 'window.COMPONENT_CATALOG ='.length).trim().replace(/;\s*$/, ''));
const wanted = process.argv.slice(2);
const ready = catalog.filter((c) => c.status === 'ready' && (!wanted.length || wanted.includes(c.slug)));

const browser = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});
const ctx = await browser.newContext({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 0.8, colorScheme: 'light', reducedMotion: 'reduce' });
for (const c of ready) {
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(join(ROOT, c.slug, 'demo.html')).href + '?theme=light');
  await page.waitForTimeout(600);
  await page.screenshot({ path: join(ROOT, c.slug, 'preview.jpg'), type: 'jpeg', quality: 70 });
  await page.close();
  console.log('aperçu', c.slug);
}
await browser.close();
