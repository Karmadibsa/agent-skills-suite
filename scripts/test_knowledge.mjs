import assert from 'node:assert/strict';

export async function testKnowledge(browser, base) {
  for (const [width, reducedMotion] of [[1280, 'no-preference'], [375, 'reduce'], [320, 'no-preference']]) {
    const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    const find = s => page.locator(s);
    const view = find('#transition-de-vue');
    const cascade = find('#entree-en-cascade');
    const button = view.locator('.print-tools button');
    const reduced = reducedMotion === 'reduce';
    await page.addInitScript(() => {
      if (!sessionStorage.getItem('prepared')) {
        localStorage.setItem('ass-knowledge-lot', '{}');
        sessionStorage.setItem('prepared', '1');
      }
    });
    try {
      await page.goto(base + '/connaissances/?retours=0');
      assert.equal(await find('.know-chapter[open]').count(), 0);
      await find('#motion-design-system').waitFor({ state: 'attached' });
      await find('#interfaces-agents-ia-observabilite').waitFor({ state: 'attached' });
      await find('details.know-chapter:has(#motion-design-system) > summary').click();
      await find('#motion-design-system .know-table').waitFor({ state: 'visible' });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await find('#know-toggle-all').click();
      assert.equal(await find('.know-chapter:not([open])').count(), 0);
      await find('#know-toggle-all').click();
      assert.equal(await find('.know-chapter[open]').count(), 0);
      await page.goto(base + '/connaissances/?retours=0#transition-de-vue');
      await view.locator('.know-lot-btn').waitFor();
      await find('#know-q').fill('invitation');
      assert.equal(await find('.know-entry:visible').count(), 1);
      assert.equal(await find('.toc-link:not([hidden])').count(), 1);
      await find('#know-q').fill('aucune-correspondance-xyz');
      await find('#know-reset').click();
      await page.getByRole('button', { name: 'Mouvement', exact: true }).click();
      assert.equal(await find('.know-entry:visible').count(), 10);
      if (!reduced) await view.locator('select').selectOption('4');
      await button.press('Enter');
      await view.locator('.is-detail').waitFor();
      if (!reduced) {
        await page.waitForFunction(() => document.getAnimations().some(a =>
          a.effect?.pseudoElement === '::view-transition-group(estampe)' && a.effect.getTiming().duration === 1200));
      } else assert.equal(await find('html').getAttribute('data-print-motion'), null);
      await button.press('Enter');
      await view.locator('.is-detail').waitFor({ state: 'detached' });
      await page.waitForFunction(() => !document.documentElement.hasAttribute('data-print-motion'));
      assert.ok(await button.evaluate(b => b === document.activeElement));
      if (!reduced) await cascade.locator('select').selectOption('4');
      await cascade.locator('.print-tools button').click();
      const timings = () => cascade.locator('.print-description').evaluate(n =>
        n.getAnimations({ subtree: true }).map(a => a.effect.getTiming().delay));
      assert.deepEqual(await timings(), reduced ? [] : [0, 200, 400]);
      if (!reduced) {
        await cascade.locator('select').selectOption('0');
        await cascade.locator('.print-tools button').click();
        assert.deepEqual(await timings(), []);
      }
      await view.locator('.know-lot-btn').click();
      await cascade.locator('.know-lot-btn').click();
      await page.reload();
      await find('#know-lot-open').click();
      assert.equal(await find('#know-lot-names li').count(), 2);
      const prompt = await find('#know-prompt').inputValue();
      assert.match(prompt, /Transition de vue/);
      assert.match(prompt, /Entrée en cascade/);
      await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
      await find('#know-lot-copy').click();
      assert.ok(await find('#know-prompt').evaluate(n => n.selectionEnd === n.value.length));
      await find('#know-lot-clear').click();
      assert.ok(await find('#know-lot-bar').isHidden());
      await page.evaluate(() => Object.defineProperty(document, 'startViewTransition', { value: undefined }));
      await button.click();
      assert.ok(await view.locator('.is-detail').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await view.locator('.know-lot-btn').click();
      await find('.know-chapter > summary').first().click();
      await find('.know-entry .know-lot-btn').first().click();
      // Pont vers les 109 composants de main
      await page.evaluate(() => localStorage.setItem('ass-component-lot', JSON.stringify(['bar-chart', 'bar-chart', 'invalid', 'snackbar-undo'])));
      await page.goto(base + '/composants/?retours=0');
      await find('.da-chip:not(.da-chip-default)').first().click();
      await find('#lot-review').click();
      assert.equal(await find('#lot-items li').count(), 2);
      assert.equal(await find('#lot-options input').count(), 3);
      const preview = find('#lot-preview');
      assert.match(await preview.inputValue(), /Direction artistique commune/);
      assert.doesNotMatch(await preview.inputValue(), /View Transitions/);
      await find('#lot-options input[value="transition-de-vue"]').check();
      await find('#lot-options input[value="entree-en-cascade"]').check();
      assert.match(await preview.inputValue(), /View Transitions/);
      assert.match(await preview.inputValue(), /staggered animation/);
      const compact = await preview.inputValue();
      await find('#lot-format').selectOption('full');
      const full = await preview.inputValue();
      assert.ok(compact.length < full.length);
      console.log('Sélection · compact ' + compact.length + ' · détaillé ' + full.length + ' caractères');
      await find('#lot-format').selectOption('compact');
      assert.equal(await preview.inputValue(), compact);
      await find('#lot-items button').first().click();
      assert.equal(await find('#lot-items li').count(), 1);
      assert.doesNotMatch(await preview.inputValue(), /bar-chart/);
      await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
      await find('#lot-copy').click();
      assert.ok(await preview.evaluate(n => n.selectionEnd === n.value.length));
      assert.ok(await find('#lot-editor').evaluate(n => n.scrollWidth <= n.clientWidth + 1));
      await page.keyboard.press('Escape');
      await find('#lot-clear').click();
      assert.ok(await find('#lot-bar').isHidden());
      await find('#q').fill('bar-chart');
      await find('.specimen[data-slug="bar-chart"]').click();
      const dlg = find('#comp-dialog');
      await dlg.waitFor({ state: 'visible' });
      await dlg.locator('.btn-lot').click();
      await dlg.getByRole('button', { name: /Copier le prompt/ }).click();
      assert.ok(await find('#manual-content').evaluate(n => n.selectionEnd === n.value.length && n.value.includes('bar-chart')));
      await page.keyboard.press('Escape');
      await page.keyboard.press('Escape');
      await find('#lot-review').click();
      assert.equal(await find('#lot-items li').count(), 1);
      assert.equal(await find('#lot-options input:checked').count(), 0);
      if (width <= 375) {
        await page.goto(base + '/composants/chat-layout/demo.html');
        await find('.chat-title').evaluate(n => { n.textContent = 'Conversation très longue '.repeat(8); });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        const toggle = find('.chat-top [data-chat-toggle-side]');
        await page.keyboard.press('Tab');
        assert.ok(await toggle.evaluate(b => b === document.activeElement));
        await toggle.press('Enter');
        assert.ok(await find('.chat-main').evaluate(n => n.inert));
        await page.keyboard.press('Escape');
        assert.ok(await toggle.evaluate(b => b === document.activeElement));
      }
      assert.deepEqual(errors, []);
      console.log('Connaissances et sélection · ' + width + ' px · ' + reducedMotion + ' · OK');
    } finally { await page.close(); }
  }
}
