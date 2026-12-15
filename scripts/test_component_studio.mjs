// Exercices sur fichiers locaux, y compris l’export puis la réouverture d’une image.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const url = path => new URL('../' + path, import.meta.url);
const assets = 'skills/ux-component-library/assets/';
const studio = process.argv[2] ? pathToFileURL(process.argv[2]) : url(assets + 'atelier.html');
const component = await readFile(url(assets + 'verre-optique.js'), 'utf8');
const errors = [];
const browser = await chromium.launch(process.env.SMOKE_CHANNEL ? {channel:process.env.SMOKE_CHANNEL} : {});

async function check(width, height, reduced, colorScheme) {
  const page = await browser.newPage({viewport:{width,height},colorScheme,
    reducedMotion: reduced ? 'reduce' : 'no-preference', hasTouch: width < 500});
  page.setDefaultTimeout(6000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
  const el = selector => page.locator(selector);
  const click = selector => el(selector).click();
  const fit = async () => assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth + 1), 'Débordement à ' + width + ' px sur ' + page.url());
  const frame = () => page.evaluate(() => new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  async function download(selector) {
    const [file] = await Promise.all([
      page.waitForEvent('download', { timeout:15000 }),
      selector === '#png' && reduced ? el(selector).press('Enter') : click(selector),
    ]);
    assert.equal(file.suggestedFilename(), selector === '#png' ? 'traverse.png' : 'verre-optique.js');
    return readFile(await file.path());
  }
  async function shimmer(selector, name, expected) {
    const result = await el(selector).evaluate((bars, name) => ({
      hidden: bars.getAttribute('aria-hidden'),
      masks: getComputedStyle(bars).maskImage.match(/linear-gradient/g)?.length,
      animations: bars.getAnimations({subtree:true}).filter(a => a.animationName === name)
        .map(a => a.effect.getTiming().iterations),
    }),name);
    assert.deepEqual(result, {hidden:'true', masks:6, animations:expected ? [3] : []});
  }
  await page.goto(studio.href);
  await fit();
  const lens = el('verre-optique');
  const sample = async () => {
    await frame();
    return el('canvas').evaluate(canvas => {
      const pixels = canvas.getContext('2d').getImageData(0,0,900,900).data;
      let hash = 0;
      for (let i=0;i<pixels.length;i+=68) hash = Math.imul(hash,31) + pixels[i] | 0;
      return hash;
    });
  };
  const fabric = await sample();
  await click('#grid');
  const grid = await sample();
  assert.notEqual(fabric, grid);
  await el('[name=refraction]').fill('0');
  assert.notEqual(grid, await sample());
  await lens.press('ArrowRight');
  assert.equal(await lens.getAttribute('x'),'53');
  await click('#glass-controls summary >> nth=0');
  const sharp = await sample();
  await el('[name=blur]').fill('65');
  assert.notEqual(sharp, await sample());
  await el('[name=width]').fill('25');
  await click('#glass-controls summary >> nth=1');
  assert.match(await el('#snippet').inputValue(),/width="25".*blur="65".*x="53"/);
  await fit();
  if (width === 1360) {
    const script = await download('#source');
    assert.equal(script.toString().trim().replaceAll('\r',''), component.trim().replaceAll('\r',''));
  }
  await click('[type=reset]');
  assert.equal(await sample(),grid);
  await click('#grid');
  assert.equal(await sample(),fabric);
  const png = await download('#png');
  assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16),900);
  assert.equal(png.readUInt32BE(20),900);
  await el('#photo').setInputFiles({name:'invalid.png',mimeType:'image/png',buffer:Buffer.from('bad')});
  await page.getByText(/Image illisible/).waitFor();
  await el('#photo').setInputFiles({name:'test.png',mimeType:'image/png',buffer:png});
  await page.getByText('Votre image',{exact:true}).waitFor();
  await click('#original');
  assert.equal(fabric,await sample());

  await click('nav [href="#attente"]');
  await click('#reload');
  await shimmer('.skeleton','sweep',!reduced);
  await click('#fail');
  await el('#retry').press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id),'reload');
  await el('#period').selectOption({index:1});
  await page.getByText('3 factures · Total de 145 €').waitFor();
  assert.equal(await el('#rows').getAttribute('aria-busy'),'false');
  await fit();
  await click('#mode');
  await click('#reload');
  await shimmer('.skeleton','sweep',false);
  await click('#empty');
  await page.getByText('Aucune facture sur cette période.').waitFor();
  await click('#mode');

  await click('nav [href="#lecture"]');
  await el('#pages').selectOption('23');
  assert.equal(await el('#steps article').count(),12);
  await el('#pages').selectOption('11');
  assert.equal(await el('#left').innerText(),'Blanche');
  for (let i=2;i<=6;i++) {
    await el('#next').press('Enter');
    await frame();
    assert.equal(await el('#position').innerText(),i+' / 6','navigation à '+width+' px');
  }
  assert.equal(await el('#left').innerText(),'6');
  assert.equal(await el('#right').innerText(),'7');
  assert.ok(await el('#next').isDisabled());
  await el('#prev').press('Enter');
  await frame();
  assert.equal(await el('#position').innerText(),'5 / 6');
  await fit();
  if (width === 1360) {
    await page.evaluate(() => scrollTo(0,0));
    await frame();
    assert.equal(await el('#position').innerText(),reduced ? '5 / 6' : '1 / 6');
  }
  await page.goto(url('website/composants/skeleton-empty-states/demo.html').href);
  await shimmer('.st-skel','st-sweep',!reduced);
  await click('[data-mode=error]');
  await el('[data-action=retry]').press('Enter');
  assert.ok(await el('[data-mode=loading]').evaluate(n => n === document.activeElement));
  await el('.st-list').waitFor();
  assert.equal(await el('.st-list li').count(),3);
  await fit();
  await page.close();
  console.log(width+' px · '+colorScheme+' · mouvement '+(reduced?'réduit':'normal')+' · OK');
}

try {
  for (const args of [[1360,875,false,'light'],[375,812,false,'dark'],[320,640,true,'light'],[1360,875,true,'dark']])
    await check(...args);
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
