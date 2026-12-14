import assert from 'node:assert/strict';

export async function testKnowledge(browser, base) {
  for (const [width, reducedMotion] of [[1280,'no-preference'],[375,'reduce'],[320,'no-preference']]) {
    const page = await browser.newPage({viewport:{width,height:820},reducedMotion});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror',err => errors.push(err.message));
    const find = s => page.locator(s);
    const view = find('#transition-de-vue');
    const cascade = find('#entree-en-cascade');
    const button = view.locator('.print-tools button');
    const reduced = reducedMotion === 'reduce';
    await page.addInitScript(() => {
      if (!sessionStorage.getItem('prepared')) {
        localStorage.setItem('ass-knowledge-lot','{}');
        sessionStorage.setItem('prepared','1');
      }
    });
    try {
      await page.goto(base+'/connaissances/?retours=0#transition-de-vue');
      await find('#know-q').fill('stagger');
      assert.equal(await find('.know-entry:visible').count(),1);
      assert.equal(await find('.toc-link:not([hidden])').count(),1);
      await find('#know-q').fill('aucune-correspondance-xyz');
      await find('#know-reset').click();
      await page.getByRole('button',{name:'Mouvement',exact:true}).click();
      assert.equal(await find('.know-entry:visible').count(),2);
      if (!reduced) await view.locator('select').selectOption('4');
      await button.press('Enter');
      await view.locator('.is-detail').waitFor();
      if (!reduced) {
        await page.waitForFunction(() => document.getAnimations().some(a =>
          a.effect?.pseudoElement === '::view-transition-group(estampe)' && a.effect.getTiming().duration === 1200));
      } else assert.equal(await find('html').getAttribute('data-print-motion'),null);
      await button.press('Enter');
      await view.locator('.is-detail').waitFor({state:'detached'});
      await page.waitForFunction(() => !document.documentElement.hasAttribute('data-print-motion'));
      assert.ok(await button.evaluate(b => b === document.activeElement));
      if (!reduced) await cascade.locator('select').selectOption('4');
      await cascade.locator('.print-tools button').click();
      const timings = () => cascade.locator('.print-description').evaluate(n =>
        n.getAnimations({subtree:true}).map(a => a.effect.getTiming().delay));
      assert.deepEqual(await timings(),reduced ? [] : [0,200,400]);
      if (!reduced) {
        await cascade.locator('select').selectOption('0');
        await cascade.locator('.print-tools button').click();
        assert.deepEqual(await timings(),[]);
      }
      await view.locator('.know-lot-btn').click();
      await cascade.locator('.know-lot-btn').click();
      await page.reload();
      await find('#know-lot-open').click();
      assert.equal(await find('#know-lot-names li').count(),2);
      const prompt = await find('#know-prompt').inputValue();
      assert.match(prompt,/Transition de vue/);
      assert.match(prompt,/Entrée en cascade/);
      await page.evaluate(() => Object.defineProperty(navigator,'clipboard',{value:undefined}));
      await find('#know-lot-copy').click();
      assert.ok(await find('#know-prompt').evaluate(n => n.selectionEnd === n.value.length));
      await find('#know-lot-clear').click();
      assert.ok(await find('#know-lot-bar').isHidden());
      await page.evaluate(() => Object.defineProperty(document,'startViewTransition',{value:undefined}));
      await button.click();
      assert.ok(await view.locator('.is-detail').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1));
      assert.deepEqual(errors,[]);
      console.log('Connaissances et sélection · '+width+' px · '+reducedMotion+' · OK');
    } finally { await page.close(); }
  }
}
