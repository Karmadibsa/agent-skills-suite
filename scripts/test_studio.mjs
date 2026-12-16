import assert from 'node:assert/strict';

export async function testStudio(browser, base) {
  for (const width of [1360, 375, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion: width === 320 ? 'reduce' : 'no-preference' });
    page.setDefaultTimeout(7500);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const find = s => page.locator(s);
    const stageRadius = () => find('#comp-workbench .stage').evaluate(n => getComputedStyle(n).borderRadius);
    const fit = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Débordement ' + width + ' ' + page.url());
    try {
      await page.goto(base + '/?retours=0');
      assert.equal(await find('.topbar .mix-open').count(), 0);
      assert.ok(await find('.edition-nav').isVisible());
      await fit();

      // Vérifier le contraste de la commande CLI sur l'accueil
      const cmdStyle = await find('.home-install .cmd-text').evaluate(n => {
        const cs = getComputedStyle(n);
        const pcs = getComputedStyle(n.parentElement);
        return { bg: cs.backgroundColor, color: cs.color, parentBg: pcs.backgroundColor };
      });
      assert.equal(cmdStyle.bg, 'rgba(0, 0, 0, 0)');
      assert.notEqual(cmdStyle.color, cmdStyle.parentBg);

      // Bascule thème clavier
      await find('#theme-toggle').press('Space');
      await page.waitForFunction(() => document.querySelector('#theme-toggle').getAttribute('aria-checked') === 'true');
      await find('#theme-toggle').press('Space');
      await page.waitForFunction(() => document.querySelector('#theme-toggle').getAttribute('aria-checked') === 'false');

      // Comparateur Avant / Après : rideau par défaut, onglets & vue côte à côte
      assert.equal(await find('#sc-bunbu [data-view-curtain]').isVisible(), true);
      await find('#tab-myrte').click();
      assert.equal(await find('#sc-myrte [data-view-curtain]').isVisible(), true);
      await find('#mode-side').click();
      assert.equal(await find('#sc-myrte [data-view-side]').isVisible(), true);
      await find('#mode-curtain').click();

      // Filtres des 26 skills (4 essentiels par défaut -> 26)
      assert.equal(await find('#skills .track-item:visible').count(), 4);
      await find('[data-skill-filter="all"]').click();
      assert.equal(await find('#skills .track-item:visible').count(), 26);

      // Atelier /composants/ : réglage Typo & formes et 6 DA
      await find('.explore').click();
      await find('#q').waitFor();
      await fit();
      assert.equal(await stageRadius(), '8px');

      const mixBtn = find('.wb-style-mix');
      await mixBtn.scrollIntoViewIfNeeded();
      await mixBtn.click();
      await find('[name=shape]').selectOption('soft');
      await page.waitForFunction(() => document.documentElement.dataset.shape === 'soft');
      assert.equal(await stageRadius(), '16px');
      await find('[name=shape]').selectOption('');
      await page.waitForFunction(() => !document.documentElement.hasAttribute('data-shape'));
      assert.equal(await stageRadius(), '8px');

      const names = await find('#mix [name=palette] option').evaluateAll(ns => ns.map(n => n.value));
      assert.equal(names.length, 7);
      for (const id of names) {
        await find('[name=palette]').selectOption(id);
        await fit();
        if (id !== 'default') assert.equal(await find('html').getAttribute('data-da-preview'), id);
      }
      await find('[name=palette]').selectOption('liquid-glass');
      await find('[name=letter]').selectOption('mono');
      await find('[name=shape]').selectOption('sharp');
      assert.equal(await stageRadius(), '0px');
      await page.keyboard.press('Escape');
      assert.match(await find('.lib-head h1').evaluate(h => getComputedStyle(h).fontFamily), /JetBrains/);
      await fit();

      await find('#q').fill('fauteuils');
      await find('.wb-item[data-slug=seat-map]').click();
      const frame = find('#comp-workbench .stage iframe[data-slug=seat-map]').first();
      await frame.waitFor();
      await page.waitForFunction(() => {
        const f = document.querySelector('#comp-workbench .stage iframe[data-slug="seat-map"]');
        const doc = f?.contentDocument;
        return Boolean(doc?.querySelector('[data-snippet]') && doc.documentElement?.dataset.da === 'liquid-glass');
      });
      assert.equal(await frame.evaluate(f => f.contentDocument.documentElement.style.getPropertyValue('--ui-radius-s')), '0px');
      await find('#wb-replay').click();
      await page.waitForFunction(() => !!document.querySelector('#comp-workbench .stage iframe')?.contentDocument?.querySelector('[data-snippet]'));
      await find('#comp-workbench .btn-lot').click();
      await find('#lot-review').click();
      assert.match(await find('#lot-preview').inputValue(), /JetBrains Mono.*Angles droits/);
      await find('#lot-format').selectOption('full');
      assert.match(await find('#lot-preview').inputValue(), /JetBrains Mono.*Angles droits/);
      assert.match(await find('#lot-preview').inputValue(), /Liquid Glass/);
      await page.keyboard.press('Escape');
      await mixBtn.scrollIntoViewIfNeeded();
      await mixBtn.click();
      await find('#mix [data-reset]').click();
      assert.equal(await find('html').getAttribute('data-da-preview'), null);
      assert.equal(await find('html').getAttribute('data-letter'), null);
      await page.keyboard.press('Escape');
      await page.reload();
      assert.equal(await find('html').getAttribute('data-shape'), null);
      assert.deepEqual(errors, []);
      console.log('Accueil sobre, Atelier Typo & formes, retour au thème initial · ' + width + ' px');
    } finally { await page.close(); }
  }
}
