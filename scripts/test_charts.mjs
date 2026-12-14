import assert from 'node:assert/strict';

// Suivre la forme qui encode la donnée, même si le chiffre voisin est déjà lisible.
const marks = {
  'annotated-story': '.as-svg path',
  'bar-chart': '.bars-bar',
  'bullet-chart': '.bullet-measure,.bullet-target',
  'calendar-heatmap': '.hm-cell',
  'diverging-bars': '.dv-bar',
  'funnel-chart': '.fn-fill',
  'inline-sparkline': '.sp-path,.sp-dot',
  'intensity-zones': '.iz-seg',
  'kpi-tile': '.kpi-spark path',
  'line-chart': '.line-path,.line-end',
  'overview-detail': '[data-snippet] path',
  'percentile-strip': '.ps-iqr,.ps-dot',
  'project-timeline': '.tl-bar',
  'progress-rings': '.rings-arc,.rings-lap',
  'quota-forecast': '.qf-meter',
  'range-bar': '.rb-span,.rb-med',
  'sankey-diagram': '.sankey-node rect,.sankey-link',
  'slope-chart': '.sl-stroke',
  'small-multiples': '.sm-path',
  'stacked-bars': '.sb-stack',
  'status-history': '.sh-bar',
  'total-breakdown': '.tb-bar-fill',
  'treemap-drill': '.tm-box',
  'waffle-chart': '.wf-cell',
  'waterfall-chart': '.wf-bar',
};

export async function testCharts(browser, base) {
  const failures = [];
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const page = await browser.newPage({ reducedMotion, viewport: { width: 1280, height: 900 } });
    page.on('pageerror', (e) => failures.push(e.message));
    try {
      // Avant le premier rendu, puis à chaque création tardive des tracés SVG.
      await page.addInitScript(() => {
        window.timings = new Map();
        function record() {
          for (const a of document.getAnimations()) {
            const name = a.animationName || a.transitionProperty || 'script';
            const end = a.effect.getComputedTiming().endTime;
            if (end <= 0.01) continue; // Remise à zéro globale de demo.css en mode réduit.
            window.timings.set(name, Math.max(window.timings.get(name) || 0, end));
          }
        }
        document.addEventListener('DOMContentLoaded', record);
        document.addEventListener('animationstart', record, true);
        document.addEventListener('transitionrun', record, true);
        document.addEventListener('load', record, true);
      });
      for (const [slug, selector] of Object.entries(marks)) {
        const samples = [];
        for (let visit = 0; visit < 2; visit++) {
          if (visit) await page.reload();
          else await page.goto(base + '/composants/' + slug + '/demo.html');
          await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
          for (const part of selector.split(',')) {
            const visible = await page.locator(part).evaluateAll((els) => els.some((el) =>
              el.getClientRects().length && el.checkVisibility({ opacityProperty: true, visibilityProperty: true })));
            if (!visible) failures.push(slug + ' masqué ou absent ' + part);
          }
          samples.push(await page.evaluate(() => ({
            ...Object.fromEntries(window.timings),
            ...Object.fromEntries(document.getAnimations().filter((a) => a.effect.getComputedTiming().endTime > 0.01)
              .map((a) => [a.animationName || 'effet', a.effect.getComputedTiming().endTime])),
          })));
        }
        if (samples.some((sample) => Object.keys(sample).length)) failures.push(slug + ' ' + reducedMotion + JSON.stringify(samples));
        if (slug === 'treemap-drill') {
          await testBudget(page, reducedMotion);
        } else if (slug === 'annotated-story') {
          await page.locator('[data-next]').press('Enter');
          assert.equal(await page.locator('[data-step="1"]').getAttribute('aria-pressed'), 'true');
          assert.equal(await page.locator('.as-svg rect').evaluate((el) => !!el.getAnimations().length), reducedMotion === 'no-preference');
          await page.locator('[data-prev]').press('Enter');
          assert.equal(await page.locator('[data-step="0"]').getAttribute('aria-pressed'), 'true');
        } else if (slug === 'progress-rings') {
          await page.locator('[data-rings]').evaluate((fig) => fig.update([8000, 0, 16]));
          assert.match(await page.locator('.rings-val').last().textContent(), /200 %/);
          await page.locator('.rings-arc').nth(1).waitFor({ state: 'hidden', timeout: 1000 });
          assert.equal(await page.locator('.rings-arc').nth(1).isVisible(), false);
          assert.equal(await page.locator('.rings-lap').last().isVisible(), true);
        }
      }
    } finally { await page.close(); }
  }
  assert.deepEqual(failures, []);
  console.log(Object.keys(marks).length, 'graphiques, première visite et rechargement, mouvement normal et réduit');
}

async function testBudget(page, mode) {
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 900 });
    const mobile = width === 375;
    const view = page.locator(mobile ? '.tm-mobile-list' : '.tm-canvas');
    const branch = view.getByRole('button', { name: /Infrastructure/ });
    async function checkBars(amounts) {
      if (!mobile) return;
      const ratios = await view.locator('.tm-mob-fill').evaluateAll((bars) => bars.map((bar) =>
        bar.getBoundingClientRect().width / bar.parentElement.getBoundingClientRect().width));
      assert.equal(ratios.length, amounts.length);
      ratios.forEach((value, i) => assert.ok(Math.abs(value - amounts[i] / amounts[0]) < .001));
    }
    await checkBars([250, 110, 80, 50]);
    for (const back of ['Backspace', 'up', 'crumb']) {
      await branch.press('Enter');
      assert.equal(await page.locator('.tm-crumb :focus').textContent(), 'Infrastructure');
      assert.equal(await view.evaluate((e) => !!e.getAnimations().length), mode === 'no-preference');
      await checkBars([58, 32, 20]);
      if (back === 'Backspace') await page.keyboard.press(back);
      else await page.locator(back === 'up' ? '.tm-up' : '.tm-crumb-btn:first-child').press('Enter');
      assert.equal(await branch.evaluate((e) => e.matches(':focus')), true);
      assert.equal(await branch.evaluate((e) => !!e.getAnimations().length), mode === 'no-preference');
      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
      assert.equal(await branch.evaluate((e) => e.matches(':focus')), true);
      await checkBars([250, 110, 80, 50]);
    }
  }
  await page.setViewportSize({ width: 1280, height: 900 });
}
