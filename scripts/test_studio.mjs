import assert from 'node:assert/strict';

export async function testStudio(browser, base) {
  for (const width of [1360,375,320]) {
    const page = await browser.newPage({viewport:{width,height:820},reducedMotion:width===320?'reduce':'no-preference'});
    page.setDefaultTimeout(7500);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const find = s => page.locator(s);
    const fit = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1),'Débordement '+width+' '+page.url());
    try {
      await page.goto(base+'/?retours=0');
      const radius = () => find('.explore').evaluate(n => getComputedStyle(n).borderRadius);
      assert.equal(await radius(),'0px');
      assert.ok(await find('.edition-nav').isVisible());
      await find('#theme-toggle').press('Space');
      await page.waitForFunction(()=>document.querySelector('#theme-toggle').getAttribute('aria-checked') === 'true');
      await find('#theme-toggle').press('Space');
      await page.waitForFunction(()=>document.querySelector('#theme-toggle').getAttribute('aria-checked') === 'false');
      if (await find('#volume').isVisible()) {
        await find('#sculpture').press('ArrowRight');
        await find('.turn').click();
        await page.waitForFunction(()=> {
          const c = document.querySelector('#sculpture');
          return c.width >= c.clientWidth && c.height >= c.clientHeight;
        });
      }
      await find('[aria-controls=encres]').click();
      await find('[data-ink=blue]').click();
      assert.equal(await find('[data-ink=blue]').getAttribute('aria-pressed'),'false');
      await find('[aria-controls=lettres]').click();
      await find('#lettres input').fill('850');
      assert.equal(await find('#lettres p').evaluate(n=>getComputedStyle(n).fontWeight),'850');
      await find('.mix-open').click();
      await find('[name=shape]').selectOption('soft');
      assert.notEqual(await radius(),'0px');
      await find('[name=shape]').selectOption('');
      assert.equal(await radius(),'0px');
      const names = await find('#mix [name=palette] option').evaluateAll(ns=>ns.map(n=>n.value));
      assert.equal(names.length,7);
      for (const id of names) {
        await find('[name=palette]').selectOption(id);
        await fit();
        if (id !== 'default') assert.equal(await find('html').getAttribute('data-da-preview'),id);
      }
      await find('[name=palette]').selectOption('liquid-glass');
      await find('[name=letter]').selectOption('mono');
      await find('[name=shape]').selectOption('sharp');
      assert.equal(await radius(),'0px');
      await page.keyboard.press('Escape');
      assert.match(await find('#hero-title').evaluate(h=>getComputedStyle(h).fontFamily),/JetBrains/);
      assert.equal(await find('.cover-visual').evaluate(h=>getComputedStyle(h).borderRadius),'0px');
      assert.ok(await find('#lettres p').evaluate(n=>n.getBoundingClientRect().width <= n.parentElement.clientWidth));
      await fit();
      await find('.explore').click();
      await find('#q').waitFor();
      assert.equal(await find('html').getAttribute('data-da-preview'),'liquid-glass');
      await fit();
      await find('#q').fill('fauteuils');
      await find('[data-slug=seat-map].specimen').press('Enter');
      const frame = find('#comp-dialog .stage iframe').first();
      await frame.waitFor();
      await page.waitForFunction(()=>document.querySelector('#comp-dialog .stage iframe')?.contentDocument?.documentElement?.dataset.da === 'liquid-glass');
      assert.equal(await frame.evaluate(f=>f.contentDocument.documentElement.style.getPropertyValue('--ui-radius-s')),'0px');
      await find('#comp-dialog .btn-lot').click();
      await find('#comp-dialog .dialog-close').click();
      await find('#lot-review').click();
      assert.match(await find('#lot-preview').inputValue(),/JetBrains Mono.*Angles droits/);
      await find('#lot-format').selectOption('full');
      assert.match(await find('#lot-preview').inputValue(),/JetBrains Mono.*Angles droits/);
      assert.match(await find('#lot-preview').inputValue(),/Liquid Glass/);
      await page.keyboard.press('Escape');
      await find('.mix-open').click();
      await find('#mix [data-reset]').click();
      assert.equal(await find('html').getAttribute('data-da-preview'),null);
      assert.equal(await find('html').getAttribute('data-letter'),null);
      await page.keyboard.press('Escape');
      await page.reload();
      assert.equal(await find('html').getAttribute('data-shape'),null);
      assert.deepEqual(errors,[]);
      console.log('Studio · styles, expériences, mélange, composants, retour au thème initial · '+width+' px');
    } finally { await page.close(); }
  }
}
