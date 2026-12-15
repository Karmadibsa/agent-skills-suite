import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const kit = resolve('skills/product-spec-docs/assets/reprise');
const out = process.argv[2] ? resolve(process.argv[2]) : await mkdtemp(join(tmpdir(),'reprise-'));
const browser = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel:process.env.SMOKE_CHANNEL } : {});
try {
  const page = await browser.newPage({ viewport:{width:320,height:760}, offline:true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (!r.url().startsWith('file:')) errors.push(r.url()); });
  for (const [role,query,id] of [
    ['metier','creer un flux','ajouter-flux'],
    ['admin','synchronisations glpi','synchroniser-glpi'],
    ['integration','GET /flux','lire-flux'],
    ['support','FLOW-GLPI-UNAVAILABLE','incident-glpi'],
  ]) {
    const dir = join(out, role);
    execFileSync('python', [join(kit,'construire.py'),role,dir]);
    await page.goto(pathToFileURL(join(dir,'index.html')).href);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    await page.fill('#q', query);
    assert.equal(await page.locator('nav a').first().getAttribute('href'),'#'+id);
    await page.locator('nav a').first().press('Enter');
    assert.ok(page.url().endsWith('#'+id));
    await page.fill('#q',role==='metier'?'GLPI':'article introuvable');
    assert.equal(await page.locator('article:visible').count(),0);
    if (role !== 'admin') continue;
    for (const [scope,n] of [['',5],['module:Exploitation',2],['incident-glpi',1]]) {
      await page.selectOption('#scope',scope);
      const downloaded = page.waitForEvent('download');
      await page.locator('#md').press('Enter');
      const md = await readFile(await (await downloaded).path(),'utf8');
      assert.equal(md.match(/^## /gm)?.length,n);
      assert.ok(md.includes('FLOW-GLPI-UNAVAILABLE'));
      await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
      assert.equal(await page.locator('article:visible').count(),n);
      assert.equal(await page.locator('nav a:visible').count(),n);
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      assert.equal(await page.locator('article:visible').count(),0);
      const pdf = await page.pdf({ path:join(dir,'guide-'+n+'.pdf'), format:'A4', tagged:true, outline:true,
        displayHeaderFooter:true, headerTemplate:'<div></div>',
        footerTemplate:'<div style="font-size:10px;margin:auto">Flux · <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
      assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
    }
  }
  assert.deepEqual(errors,[]);
  console.log('Quatre publics hors ligne, recherche française, trois portées Markdown et PDF · '+out);
} finally {
  await browser.close();
}
