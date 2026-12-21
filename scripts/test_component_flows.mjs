// Appelé par smoke_site.mjs --flows sur le même serveur local.
import assert from 'node:assert/strict';

const flows = {
  'segmented-control': async (page, act) => {
    await act('[data-value="semaine"]');
    assert.equal(await page.locator('[data-value="semaine"]').getAttribute('aria-checked'), 'true');
    assert.match(await page.locator('.seg-out').innerText(), /Semaine/);
    await act('[data-value="mois"]');
    assert.equal(await page.locator('[data-value="mois"]').getAttribute('aria-checked'), 'true');
    assert.match(await page.locator('.seg-out').innerText(), /Mois/);
  },
  'filter-chips': async (page, act) => {
    await act('[data-view="all"]');
    assert.equal(await page.locator('[data-view="all"]').getAttribute('aria-pressed'), 'true');
    const allCount = await page.locator('[data-list] li').count();
    await act('[data-view="urgent"]');
    assert.equal(await page.locator('[data-view="urgent"]').getAttribute('aria-pressed'), 'true');
    const urgentCount = await page.locator('[data-list] li').count();
    assert.ok(urgentCount <= allCount && urgentCount >= 1);
    await act('[data-clear]');
    assert.equal(await page.locator('[data-list] li').count(), allCount);
  },
  'what-if-slider': async (page) => {
    const input = page.locator('[data-wi-input]');
    await input.focus();
    await page.keyboard.press('End');
    assert.match(await page.locator('[data-wi-out]').innerText(), /600/);
    await page.waitForFunction(() => document.querySelector('[data-wi-summary]')?.textContent.includes('10 mois'));
    await page.keyboard.press('Home');
    assert.match(await page.locator('[data-wi-out]').innerText(), /50/);
  },
  'onboarding-checklist': async (page, act) => {
    const before = await page.locator('[data-count]').innerText();
    await act('[data-collapse]');
    assert.equal(await page.locator('[data-collapse]').getAttribute('aria-expanded'), 'false');
    await act('[data-collapse]');
    assert.equal(await page.locator('[data-collapse]').getAttribute('aria-expanded'), 'true');
    await act('[data-dismiss]');
    assert.equal(await page.locator('[data-restore]').isVisible(), true);
    await act('[data-restore]');
    assert.equal(await page.locator('[data-count]').innerText(), before);
  },
};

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
        const page = await context.newPage();
        await page.setViewportSize({ width, height: 812 });
        await page.emulateMedia({ reducedMotion: mode === 'click' ? 'no-preference' : 'reduce' });
        await page.goto(base + '/composants/' + slug + '/demo.html?theme=' + theme);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, slug);
        if (mode !== 'click') {
          const animations = await page.evaluate(() => document.getAnimations()
            .filter(a => a.effect?.getComputedTiming().endTime > 0.01)
            .map(a => ({
              type: a.constructor.name, nom: a.animationName || a.transitionProperty,
              duree: a.effect?.getTiming().duration,
            })));
          assert.deepEqual(animations, [], slug + ' ' + mode + ' ' + JSON.stringify(animations));
        }
        const act = async (selector) => {
          const control = page.locator(selector);
          if (mode === 'press') await control.press('Space');
          else await control[mode]();
        };
        await flow(page, act);
        await page.close();
      }
      const page = await context.newPage();
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(base + '/composants/?retours=0#' + slug);
      const dlg = page.locator('#comp-dialog');
      await dlg.waitFor({ state: 'visible' });
      await dlg.locator('.stage iframe').contentFrame().locator('[data-snippet]').waitFor();
      await dlg.getByRole('button', { name: /^Copier le prompt/ }).click();
      assert.ok((await page.evaluate(() => window.copied)).includes(slug + '/demo.html'));
      await dlg.getByRole('button', { name: 'Voir le code' }).click();
      await dlg.locator('.code-tabs button').first().waitFor({ state: 'visible' });
      for (const label of ['HTML', 'CSS', 'JS']) {
        const tab = dlg.locator('.code-tabs button', { hasText: label });
        await tab.click();
        assert.equal(await tab.getAttribute('aria-selected'), 'true');
        await dlg.locator('.code-actions button').last().click();
        assert.equal(await page.evaluate(() => window.copied), await dlg.locator('.code pre code').textContent());
      }
      await dlg.getByRole('button', { name: 'Tout en un fichier' }).click();
      const standalone = await page.evaluate(() => window.copied);
      assert.match(standalone, /<!doctype html>/i);
      const isolated = await context.newPage();
      await isolated.setContent(standalone);
      await flow(isolated, async (selector) => {
        await isolated.locator(selector).click();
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
