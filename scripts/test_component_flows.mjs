// Appelé par smoke_site.mjs sur le même serveur local.
import assert from 'node:assert/strict';

const flows = {
  'ink-proof': async (page, act) => {
    await act('[data-ink="blue"]');
    await expectStatus(page, 'rouge vermillon');
    await act('[data-ink="red"]');
    await expectStatus(page, 'Papier nu');
    assert.equal(await page.locator('[aria-pressed=true]').count(), 0);
    await act('[data-ink="blue"]');
    await act('[data-ink="red"]');
    await expectStatus(page, 'violet');
  },
  'batch-scale': async (page, act) => {
    for (let i = 0; i < 4; i++) await act('[data-step="-1"]');
    await expectStatus(page, '1 pain pour 576');
    await act('[data-step="1"]');
    await expectStatus(page, '2 pains pour 1152');
  },
  'seat-map': async (page, act) => {
    assert.equal(await page.getByRole('button', { name: 'Place A2 occupée' }).isDisabled(), true);
    await act('[aria-label="Place B1"]');
    await act('[aria-label="Place B2"]');
    await expectStatus(page, 'B1, B2 pour 16');
    await act('[aria-label="Place B1"]');
    await act('[aria-label="Place B2"]');
    await expectStatus(page, 'Aucune place');
  },
  'transfer-margin': async (page, act) => {
    await act('input');
    await expectStatus(page, 'Aucune marge');
    await page.keyboard.press('End');
    await expectStatus(page, 'Départ manqué de 10');
    await page.keyboard.press('Home');
    await expectStatus(page, '10 min de marge');
  },
};

async function expectStatus(page, text) {
  const clean = (s) => s.replace(/[\u00a0\u202f]/g, '');
  const actual = await page.getByRole('status').innerText();
  assert.ok(clean(actual).includes(text), actual + ' / ' + text);
}

export async function testComponentFlows(browser, base) {
  const context = await browser.newContext({ hasTouch: true });
  const errors = [];
  context.setDefaultTimeout(5000);
  context.on('weberror', err => errors.push(err.error().message));
  // Capture isolée, ne jamais modifier le presse-papiers de la machine.
  await context.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async (s) => { window.copied = s; } },
  }));
  try {
    for (const [slug, flow] of Object.entries(flows)) {
      for (const [mode, width, theme] of [['click', 1440, 'light'], ['tap', 375, 'dark'], ['press', 320, 'light']]) {
        // Mesurer le premier rendu sans hériter de la navigation du catalogue.
        const page = await context.newPage();
        await page.setViewportSize({ width, height: 812 });
        await page.emulateMedia({ reducedMotion: mode === 'click' ? 'no-preference' : 'reduce' });
        await page.goto(base + '/composants/' + slug + '/demo.html?theme=' + theme);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, slug);
        const animations = await page.evaluate(() => document.getAnimations().map(a => ({
          type: a.constructor.name, nom: a.animationName || a.transitionProperty,
          cible: a.effect?.target?.tagName, pseudo: a.effect?.pseudoElement,
          etat: a.playState, duree: a.effect?.getTiming().duration,
        })));
        assert.deepEqual(animations, [], slug+' '+mode+' '+JSON.stringify(animations));
        const snapshot = await page.locator('main').ariaSnapshot();
        assert.match(snapshot, /button|slider/);
        assert.match(snapshot, /status/);
        if (width === 375) {
          assert.ok(await page.locator('button,input').evaluateAll((els) => els.every((e) => e.offsetWidth >= 44 && e.offsetHeight >= 44)), slug);
        }
        await page.keyboard.press('Tab');
        assert.ok(await page.evaluate(() => document.activeElement.matches('button:enabled,input') &&
          getComputedStyle(document.activeElement).outlineStyle !== 'none'), slug);
        const act = async (selector) => {
          const control = page.locator(selector);
          if (await control.getAttribute('aria-disabled') === 'true') return;
          if (mode === 'press') {
            if (selector === 'input') {
              for (let i = 0; i < 10; i++) await control.press('ArrowRight');
            } else await control.press('Space');
          } else await control[mode]();
        };
        await flow(page, act);
        await page.close();
      }
      const page = await context.newPage();
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(base + '/composants/?retours=0#' + slug);
      const dialog = page.locator('#comp-dialog');
      await dialog.locator('.stage iframe').contentFrame().locator('[data-snippet]').waitFor();
      await dialog.getByText('Copier le prompt', { exact: true }).click();
      assert.ok((await page.evaluate(() => window.copied)).includes(slug + '/demo.html'));
      const toggle = dialog.getByText('Voir le code', { exact: true });
      if (slug === 'seat-map') {
        // La première lecture du CSS échoue, l’export ne doit pas être partiel.
        await page.route('**/seat-map/seat-map.css', (r) => r.fulfill({ status: 503 }), { times: 1 });
        await toggle.click();
        await dialog.getByRole('alert').waitFor();
        assert.equal(await dialog.locator('.code-actions').count(), 0);
        await dialog.getByRole('button', { name: 'Réessayer' }).click();
      } else {
        await toggle.click();
      }
      const tabs = dialog.locator('.code-tabs button');
      await tabs.first().focus();
      for (const label of ['HTML', 'CSS', 'JS']) {
        assert.equal(await dialog.locator('.code-tabs [aria-selected=true]').textContent(), label);
        await dialog.locator('.code-actions button').last().click();
        assert.equal(await page.evaluate(() => window.copied), await dialog.locator('.code pre code').textContent());
        await dialog.locator('.code-tabs [aria-selected=true]').press('ArrowRight');
      }
      await dialog.getByText('Tout en un fichier', { exact: true }).click();
      const standalone = await page.evaluate(() => window.copied);
      assert.match(standalone, /--ui-text:/);
      const isolated = await context.newPage();
      await isolated.setContent(standalone);
      await flow(isolated, async (selector) => {
        const control = isolated.locator(selector);
        if (await control.getAttribute('aria-disabled') !== 'true') await control.click();
      });
      await isolated.close();
      await page.close();
      console.log('Parcours vérifié : ' + slug);
    }
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
}
