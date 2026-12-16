// Test de l'Atelier plein cadre en navigation clavier, transition, retour historique et reprise sur erreur.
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
        const search = page.locator('#q');
        const wb = page.locator('#comp-workbench');
        const item = page.locator('.wb-item[data-slug="seat-map"]');

        await search.fill('aucune-fiche-de-ce-nom');
        assert.equal(await page.locator('.wb-list .empty').isVisible(), true);
        await search.fill('fauteuils');
        assert.equal(await page.locator('.wb-list .empty').isVisible(), false);
        await item.scrollIntoViewIfNeeded();
        await item.focus();

        const { frames } = await observeTransition(page, ['.wb-item[data-slug="seat-map"]', '#comp-workbench'], () => item.press('Enter'), 1000);
        const effects = new Set(frames.flatMap((f) => f.animations).filter((a) => a.includes('comp-morph-stage')));
        console.log(viewport.width, reducedMotion, 'sélection', frames.length, 'états', [...effects]);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), viewport.width);
        assert.ok(await wb.getByRole('heading', { name: 'Plan de salle' }).isVisible());
        assert.equal(await wb.getByRole('button', { name: 'Voir le code' }).getAttribute('aria-expanded'), 'false');
        assert.equal(await wb.locator('.code').isVisible(), false);
        assert.equal(await page.evaluate(() => document.activeElement.id), 'd-title');
        if (reducedMotion === 'reduce') assert.equal(effects.size, 0);
        else if (await page.evaluate(() => !!document.startViewTransition)) assert.ok(effects.size);
        assert.equal(await search.inputValue(), 'fauteuils');
        assert.equal(new URL(page.url()).hash, '#seat-map');

        // Basculer sur les onglets, allers-retours rapides, puis navigation historique.
        const catalog = page.locator('#tab-components');
        const studio = page.locator('#tab-styles');
        const swap = async (target, key) => {
          const { frames: tFrames } = await observeTransition(page, ['#panel-components', '#panel-styles'],
            () => page.keyboard.press(key), 700);
          assert.equal(await target.getAttribute('aria-selected'), 'true');
          assert.equal(await page.evaluate(() => document.activeElement.id), await target.getAttribute('id'));
          const hasMotion = tFrames.some((f) => f.animations.some((a) => a.includes('library-panel')));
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

        await item.focus();
        await item.press('Enter');
        await search.fill('encres');
        await page.locator('.wb-item[data-slug="ink-proof"]').click();
        await page.waitForFunction(() => location.hash === '#ink-proof');
        await page.goBack();
        await page.waitForFunction(() => location.hash === '#seat-map' || location.hash === '');
        await page.goForward();
        await page.waitForFunction(() => location.hash === '#ink-proof');
        console.log(reducedMotion, 'onglets, Précédent, Suivant et retour vérifiés');

        // Panne locale, reprise via « ↻ Rejouer l'apparition ».
        const requestPattern = '**/seat-map/demo.html*';
        await page.route(requestPattern, (route) => route.fulfill({ status: 503, contentType: 'text/html', body: '<p>Indisponible</p>' }));
        await search.fill('fauteuils');
        await item.click();
        await wb.locator('.stage-notice').filter({ hasText: 'indisponible' }).waitFor();
        assert.equal(await wb.locator('.stage iframe').isVisible(), false);
        await page.unroute(requestPattern);
        await wb.getByRole('button', { name: /Rejouer/ }).click();
        await wb.locator('.stage iframe').contentFrame().locator('[data-snippet]').waitFor();
        assert.equal(await wb.locator('.stage-notice').isVisible(), false);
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

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(base + '/connaissances/?retours=0#loi-fitts-pouce');
    for (const width of [320, 375, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      for (const zoom of [1, 2]) {
        await page.evaluate((z) => { document.documentElement.style.fontSize = z === 2 ? '200%' : ''; }, zoom);
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const overflow = await page.evaluate(() => Math.round(document.documentElement.scrollWidth - innerWidth));
        const clipped = await page.evaluate(() => [...document.querySelectorAll('a,button,code,h1,h2,h3,p,td,th')]
          .filter((el) => {
            const s = getComputedStyle(el);
            return el.getClientRects().length && el.scrollWidth > el.clientWidth + 1 && s.overflowX === 'hidden';
          })
          .map((el) => el.textContent.trim().slice(0, 30)));
        console.log(width, `${zoom * 100}%`, overflow, 'px de débordement', clipped);
        assert.ok(overflow <= 1);
        assert.deepEqual(clipped, []);
      }
    }

    const checks = [];
    for (const theme of ['dark', 'light']) {
      await page.goto(`${base}/composants/segmented-control/demo.html?theme=${theme}`);
      await page.waitForSelector('button');
      const baseBtns = await page.locator('button').evaluateAll(inspectContrast);
      const min = Math.min(...baseBtns.map((r) => r.textRatio));
      console.log(theme, 'contraste minimal des trois textes', min.toFixed(2));
      checks.push({ theme, name: 'trois', min });
      for (const label of ['Home', 'ArrowRight', 'End']) {
        await page.locator('button').first().focus();
        await page.keyboard.press(label);
        const res = await page.locator('[aria-checked=true]').evaluateAll(inspectContrast);
        console.log(theme, label, 'contraste actif', res[0].textRatio.toFixed(2));
        checks.push({ theme, name: label, min: res[0].textRatio });
      }
    }
    const low = checks.filter((c) => c.min < 4.5);
    console.log('Contrastes à corriger', low);
    assert.deepEqual(low, []);
  } finally {
    await page.close();
  }
}
