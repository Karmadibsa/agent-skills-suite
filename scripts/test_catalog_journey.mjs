// Test de la fiche du catalogue en navigation clavier, retour et interruption.
import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { inspectContrast } from '../skills/ux-fundamentals-audit/scripts/inspect-contrast.mjs';
import { observeTransition } from '../skills/ux-fundamentals-audit/scripts/observe-transition.mjs';

export async function testCatalogJourney(browser, base) {
  await testReading(browser, base);
  const installed = (await readdir(new URL('../skills/', import.meta.url), { withFileTypes: true }))
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'));
  const viewports = [{ width: 1280, height: 900 }, { width: 375, height: 812 }];
  for (const viewport of viewports) {
    for (const reducedMotion of ['no-preference', 'reduce']) {
      const page = await browser.newPage({ reducedMotion, viewport });
      page.setDefaultTimeout(6000);
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));
      try {
        await page.goto(base + '/?retours=0');
        const skills = page.locator('#skills .track-item');
        assert.equal(await skills.count(), installed.length);
        assert.equal(await skills.filter({ hasText: 'ux-fundamentals-audit' }).count(), 1);
        assert.equal(await page.locator('[data-copy*="--skill ux-fundamentals-audit"]').count(), 2);
        await page.goto(base + '/composants/?retours=0');
        const from = 'a.specimen[data-slug="seat-map"]';
        const to = '#comp-dialog';
        const link = page.locator(from);
        const dialog = page.locator(to);
        const search = page.locator('#q');
        await search.fill('aucune-fiche-de-ce-nom');
        assert.equal(await page.locator('.lib-index .empty').isVisible(), true);
        await search.fill('fauteuils');
        assert.equal(await page.locator('.lib-index .empty').isVisible(), false);
        await link.scrollIntoViewIfNeeded();
        await link.focus();
        const enter = () => link.press('Enter');
        const exit = () => page.keyboard.press('Escape');
        for (const [action, opening] of [[enter, true], [exit, false]]) {
          const { frames } = await observeTransition(page, [from, to], action, 1000);
          const effects = new Set(frames.flatMap((f) => f.animations).filter((a) => a.includes('comp-morph-stage')));
          console.log(viewport.width, reducedMotion, opening ? 'aller' : 'retour', frames.length, 'états', [...effects]);
          assert.equal(await dialog.isVisible(), opening);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), viewport.width);
          if (opening) {
            assert.equal(await dialog.getAttribute('aria-labelledby'), 'd-title');
            assert.ok(await dialog.getByRole('heading', { name: 'Plan de salle' }).isVisible());
            assert.equal(await dialog.getByRole('button', { name: 'Voir le code' }).getAttribute('aria-expanded'), 'false');
            assert.equal(await dialog.locator('.code').isVisible(), false);
          }
          assert.equal(frames.at(-1).targets[opening ? 1 : 0].focusWithin, true);
          if (reducedMotion === 'reduce') assert.equal(effects.size, 0);
          else if (await page.evaluate(() => !!document.startViewTransition)) assert.ok(effects.size);
        }
        assert.equal(await search.inputValue(), 'fauteuils');
        assert.equal(new URL(page.url()).hash, '');
        // Interrompre dès que la vue de détail entre dans la transition.
        await enter();
        await dialog.waitFor({ state: 'visible' });
        if (reducedMotion === 'no-preference' && await page.evaluate(() => !!document.startViewTransition)) {
          await page.waitForFunction(() => document.getAnimations().some((a) =>
            a.effect?.pseudoElement?.includes('comp-morph-stage') && a.playState === 'running'));
        }
        await exit();
        await dialog.waitFor({ state: 'hidden' });
        await page.waitForFunction((s) => document.activeElement.matches(s) && !location.hash, from);
        assert.equal(await search.inputValue(), 'fauteuils');
        console.log(reducedMotion, 'fermeture et retour du focus vérifiés');
        // Onglets, allers-retours rapides, puis retour via l’historique.
        const catalog = page.locator('#tab-components');
        const studio = page.locator('#tab-styles');
        const swap = async (target, key) => {
          const { frames } = await observeTransition(page, ['#panel-components', '#panel-styles'],
            () => page.keyboard.press(key), 700);
          assert.equal(await target.getAttribute('aria-selected'), 'true');
          assert.equal(await page.evaluate(() => document.activeElement.id), await target.getAttribute('id'));
          const hasMotion = frames.some((f) => f.animations.some((a) => a.includes('library-panel')));
          const expected = reducedMotion !== 'reduce' && await page.evaluate(() => !!document.startViewTransition);
          assert.equal(hasMotion, expected);
        };
        await catalog.focus();
        await swap(studio, 'ArrowRight');
        await swap(catalog, 'ArrowLeft');
        await page.keyboard.press('End');
        await page.keyboard.press('Home');
        await page.waitForFunction(() => !document.documentElement.dataset.panelDirection);
        assert.equal(await catalog.getAttribute('aria-selected'), 'true');
        assert.equal(await search.inputValue(), 'fauteuils');
        await link.focus();
        await enter();
        await dialog.waitFor({ state: 'visible' });
        await page.goBack();
        await dialog.waitFor({ state: 'hidden' });
        await page.waitForFunction((s) => document.activeElement.matches(s) && !location.hash, from);
        assert.equal(await search.inputValue(), 'fauteuils');
        await page.goForward();
        await dialog.waitFor({ state: 'visible' });
        await page.waitForFunction(() => document.activeElement.id === 'd-title');
        assert.equal(new URL(page.url()).hash, '#seat-map');
        await page.goBack();
        await dialog.waitFor({ state: 'hidden' });
        await page.waitForFunction((s) => document.activeElement.matches(s) && !location.hash, from);
        assert.equal(await search.inputValue(), 'fauteuils');
        console.log(reducedMotion, 'onglets, Précédent, Suivant et second retour vérifiés');
        // Panne locale, reprise dans la fiche et retour sans perte de filtre.
        const requestPattern = '**/seat-map/demo.html*';
        await page.route(requestPattern, async (route) => {
          const owner = await route.request().frame().frameElement();
          if (await owner.evaluate((node) => !!node.closest('#comp-dialog'))) {
            await route.fulfill({ status: 503, contentType: 'text/html', body: '<p>Indisponible</p>' });
          } else await route.continue();
        });
        await enter();
        await dialog.locator('.stage-notice').filter({ hasText: 'indisponible' }).waitFor();
        assert.equal(await dialog.locator('.stage iframe').isVisible(), false);
        await page.unroute(requestPattern);
        await dialog.getByRole('button', { name: /Rejouer/ }).click();
        await dialog.locator('.stage iframe').contentFrame().locator('[data-snippet]').waitFor();
        assert.equal(await dialog.locator('.stage-notice').isVisible(), false);
        await exit();
        await dialog.waitFor({ state: 'hidden' });
        await page.waitForFunction((s) => document.activeElement.matches(s) && !location.hash, from);
        assert.equal(await search.inputValue(), 'fauteuils');
        console.log(reducedMotion, 'reprise après erreur vérifiée');
        assert.deepEqual(errors, []);
      } finally {
        await page.close();
      }
    }
  }
}

async function testReading(browser, base) {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  try {
    await page.setContent('<section style="background:white;color:black"><b>A</b><b style="background:linear-gradient(black,white)">B</b><b hidden>C</b><b style="opacity:.5">D</b></section>');
    const sample = await page.locator('b').evaluateAll(inspectContrast);
    assert.equal(sample[0].textRatio, 21);
    assert.equal(sample[1].textRatio, null);
    assert.equal(sample[2].rendered, false);
    assert.equal(sample[3].textRatio, null);
    await page.goto(base + '/composants/?retours=0#seat-map');
    const dialog = page.locator('#comp-dialog');
    await dialog.waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 375, 1280]) {
      await page.setViewportSize({ width, height: 812 });
      for (const scale of [100, 200]) {
        await page.evaluate((scale) => { document.documentElement.style.fontSize = scale + '%'; }, scale);
        await page.waitForFunction((scale) => parseFloat(getComputedStyle(document.documentElement).fontSize)
          === 16 * scale / 100, scale, { timeout: 2500 });
        const { overflow, wide } = await dialog.evaluate((el) => {
          const right = el.getBoundingClientRect().left + el.clientWidth;
          const wide = [...el.querySelectorAll('button,a,p,h1,iframe')].filter((n) =>
            n.getBoundingClientRect().right > right + 1).map((n) => n.className || n.localName);
          return { overflow: el.scrollWidth - el.clientWidth, wide };
        });
        console.log(width, scale + '%', overflow, 'px de débordement', wide);
        assert.ok(overflow <= 1);
        assert.deepEqual(wide, []);
        assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize),
          scale === 200 ? '32px' : '16px');
      }
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = '100%'; });
    await dialog.getByRole('button', { name: 'Voir le code' }).press('Enter');
    const tabs = dialog.locator('.code-tabs button');
    await tabs.first().waitFor();
    const failures = [];
    for (const theme of ['dark', 'light']) {
      await page.evaluate((theme) => { document.documentElement.dataset.theme = theme; }, theme);
      await page.waitForFunction((theme) => {
        const color = getComputedStyle(document.querySelector('#comp-dialog')).backgroundColor;
        return color === (theme === 'light' ? 'rgb(245, 243, 238)' : 'rgb(8, 13, 16)');
      }, theme, { timeout: 2500 });
      const texts = await dialog.locator('h1, .entry-terms, .pitch-t').evaluateAll(inspectContrast);
      assert.equal(texts.length, 3);
      assert.ok(texts.every((t) => t.textRatio >= 4.5));
      console.log(theme, 'contraste minimal des trois textes', Math.min(...texts.map((t) => t.textRatio)).toFixed(2));
      await tabs.first().focus();
      for (const key of ['Home', 'ArrowRight', 'End']) {
        await page.keyboard.press(key);
        const selected = dialog.locator('.code-tabs [aria-selected=true]');
        assert.ok(await selected.evaluate((el) => el.matches(':focus-visible')));
        assert.equal(await dialog.locator('.code pre').getAttribute('aria-labelledby'), await selected.getAttribute('id'));
        await dialog.evaluate(async (el) => {
          const effects = el.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition);
          await Promise.allSettled(effects.map((a) => a.finished));
        });
        const controls = await dialog.locator('.entry-actions button, .dialog-close, .stage-bar button, .code button')
          .evaluateAll(inspectContrast);
        const active = await selected.evaluateAll(inspectContrast);
        assert.equal(active.length, 1);
        assert.equal(active[0].focus?.centerHit, true);
        assert.ok(active[0].focus.outlineRatio >= 3);
        console.log(theme, key, 'contraste actif', active[0].textRatio.toFixed(2));
        for (const control of controls) {
          if (control.rendered && !(control.textRatio >= 4.5)) failures.push({ theme, key, control });
        }
      }
    }
    console.log('Contrastes à corriger', [...new Set(failures)]);
    assert.deepEqual(failures, []);
  } finally {
    await page.close();
  }
}
