// Observation d'une transition dans le même document. Aucun texte ni URL collecté.
export async function observeTransition(page, selectors, action, duration = 800) {
  if (!Array.isArray(selectors) || !selectors.length || !Number.isFinite(duration) || duration <= 0) {
    throw new TypeError('Sélecteurs et durée positive requis');
  }
  const key = '__audit_' + Math.random().toString(36).slice(2);
  await page.evaluate(({ key, selectors }) => {
    const start = performance.now();
    const frames = [];
    let last = '';
    let id;
    function sample() {
      const active = document.activeElement;
      const state = {
        focus: active?.localName,
        targets: selectors.map((s) => {
          const el = document.querySelector(s);
          if (!el) return null;
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return {
            visible: !!el.getClientRects().length && style.visibility === 'visible' && Number(style.opacity) > 0,
            focusWithin: el.contains(active),
            expanded: el.getAttribute('aria-expanded'),
            opacity: Number(style.opacity).toFixed(2),
            rect: [rect.x, rect.y, rect.width, rect.height].map(Math.round),
          };
        }),
        animations: document.getAnimations().filter((a) => a.playState === 'running')
          .map((a) => a.effect?.pseudoElement || a.effect?.target?.localName || 'unknown'),
      };
      const sig = JSON.stringify(state);
      if (sig !== last) frames.push({ ms: Math.round(performance.now() - start), ...state });
      last = sig;
    }
    const tick = () => { sample(); id = requestAnimationFrame(tick); };
    tick();
    window[key] = () => {
      cancelAnimationFrame(id);
      delete window[key];
      sample();
      return { selectors, elapsed: Math.round(performance.now() - start), frames };
    };
  }, { key, selectors });
  let trace;
  try {
    await action();
    await page.waitForTimeout(duration);
  } finally {
    trace = await page.evaluate((k) => window[k]?.(), key);
  }
  if (!trace) throw new Error('Document remplacé, trace indisponible');
  return trace;
}
