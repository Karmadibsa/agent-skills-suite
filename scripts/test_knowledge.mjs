import assert from 'node:assert/strict';

export async function testKnowledge(browser, base) {
  for (const [width, reducedMotion] of [[1280, 'no-preference'], [375, 'reduce'], [320, 'no-preference']]) {
    const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    const find = s => page.locator(s);
    const view = find('#lecture');
    const cascade = view;
    const titre = (texte) => page.waitForFunction((x) => { const h = document.getElementById('lecture-titre'); return document.getElementById('lecture').open && h.textContent.includes(x) && !document.documentElement.dataset.trajet; }, texte);
    const ouvrir = async (id, texte) => { await find('#' + id).click(); await titre(texte); };
    const fermer = async () => { await page.keyboard.press('Escape'); await page.waitForFunction(() => !document.getElementById('lecture').open && !document.documentElement.dataset.trajet); };
    const button = view.locator('.print-tools button');
    const reduced = reducedMotion === 'reduce';
    await page.addInitScript(() => {
      if (!sessionStorage.getItem('prepared')) {
        localStorage.setItem('ass-knowledge-lot', '{}');
        sessionStorage.setItem('prepared', '1');
      }
    });
    try {
      await page.goto(base + '/connaissances/');
      assert.equal(await find('.know-entry').count(), 51);
      assert.ok(!await find('#lecture[open]').count());
      await find('#motion-design-system').click();
      await view.locator('.know-table').waitFor({ state: 'visible' });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      // Échap ramène à la carte, même en plein trajet ; « précédent » ferme aussi ; la page derrière ne bouge pas.
      await fermer(); assert.equal(await page.evaluate(() => document.activeElement.id + location.hash), 'motion-design-system');
      await find('#motion-design-system').click(); await page.keyboard.press('Escape'); await page.waitForTimeout(700); assert.ok(!await find('#lecture[open]').count());
      await find('#motion-design-system').click(); await titre(''); const y = await page.evaluate(() => scrollY); await page.mouse.wheel(0, 400); await page.waitForTimeout(500); assert.equal(await page.evaluate(() => scrollY), y);
      await page.goBack(); await page.waitForTimeout(600); assert.ok(!await find('#lecture[open]').count());
      await page.goto(base + '/connaissances/#transition-de-vue');
      await view.locator('.know-lot-btn').waitFor(); await view.locator('.voisine').last().click(); await page.waitForTimeout(500); assert.ok(!page.url().endsWith('#transition-de-vue')); await fermer();
      await find('#know-q').fill('invitation');
      assert.equal(await find('.know-entry:visible').count(), 1);
      await find('#know-q').fill('aucune-correspondance-xyz');
      await find('#know-reset').click();
      await find('#know-q').fill('contraste');
      await find('.outils .croix').click();
      assert.equal(await find('#know-q').inputValue(), '');
      // Une situation propose trois fiches pour commencer, et une demande à copier.
      await find('[data-pour="accueillir"][aria-pressed]').click();
      assert.equal(await find('#parcours li').count(), 3);
      await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true }));
      await find('#parcours .bouton').click();
      assert.match(await find('#know-prompt').inputValue(), /accueillir un nouvel utilisateur[\s\S]*setup wizard[\s\S]*trois questions/);
      await page.keyboard.press('Escape');
      await find('.outils nav a[href="#tout"]').click();
      await find('.outils nav a[href="#sujet-mouvement"]').click();
      assert.equal(await find('.know-entry:visible').count(), 10);
      await ouvrir('transition-de-vue', 'Transition de vue');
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
      // Chaque fiche a sa demande « expliquer », avec ses sources.
      await view.locator('.demander .puce').last().click();
      assert.match(await find('#know-prompt').inputValue(), /Explique-moi cette notion[\s\S]*https:/);
      await page.keyboard.press('Escape');
      await view.locator('.know-lot-btn').click(); await fermer(); await ouvrir('entree-en-cascade', 'Entrée en cascade');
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
      await cascade.locator('.know-lot-btn').click();
      await fermer(); await page.reload();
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
      await ouvrir('transition-de-vue', 'Transition de vue');
      await button.click();
      assert.ok(await view.locator('.is-detail').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await view.locator('.know-lot-btn').click();
      await fermer(); await find('.outils nav a[href="#tout"]').click(); await ouvrir('charge-cognitive-hick', 'Hick');
      await view.locator('.know-lot-btn').click();
      // Pont vers la page des composants
      await page.evaluate(() => localStorage.setItem('ass-component-lot', JSON.stringify(['bar-chart', 'bar-chart', 'invalid', 'snackbar-undo'])));
      await page.goto(base + '/composants/');
      await find('#ouvrir-styles').click();
      await find('#styles article [data-style]').first().click();
      await find('#styles .fermer').click();
      await find('#lot-review').click();
      assert.equal(await find('#lot-items li').count(), 2);
      await find('#lot-options input').first().waitFor();
      assert.equal(await find('#lot-options input').count(), 3);
      const preview = find('#lot-preview');
      assert.match(await preview.inputValue(), /Style commun/);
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
      await find('#lot-clear').click();
      assert.ok(await find('#lot-bar').isHidden());
      await find('#q').fill('bar-chart');
      await find('.piece[href="bar-chart/demo.html"]').click();
      const dlg = find('#comp-dialog');
      await dlg.waitFor({ state: 'visible' });
      await dlg.locator('.btn-lot').click();
      await dlg.getByRole('button', { name: /Copier la demande/ }).click();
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
