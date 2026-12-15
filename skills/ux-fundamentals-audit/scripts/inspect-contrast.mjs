// À passer directement à locator.evaluateAll(). Aucun texte ni attribut métier en sortie.
export function inspectContrast(elements) {
  function luminance(rgb) {
    const match = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(rgb);
    if (!match) return null;
    const v = match.slice(1).map((n) => Number(n) / 255)
      .map((x) => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
  }
  function ratio(color, surface) {
    const fg = luminance(color);
    if (fg === null) return null;
    let bg = null;
    for (let node = surface; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.opacity !== '1' || style.filter !== 'none' || style.mixBlendMode !== 'normal') return null;
      if (bg !== null) continue;
      if (style.backgroundImage !== 'none') return null;
      if (style.backgroundColor === 'rgba(0, 0, 0, 0)') continue;
      bg = luminance(style.backgroundColor);
      if (bg === null) return null;
    }
    if (bg === null) return null;
    return (Math.max(fg, bg) + .05) / (Math.min(fg, bg) + .05);
  }
  return elements.map((el, index) => {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height || style.visibility !== 'visible') return { index, rendered: false };
    const result = { index, rendered: true, textRatio: ratio(style.color, el) };
    if (el.matches(':focus-visible')) {
      const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      result.focus = {
        centerHit: el.contains(hit),
        outlineRatio: parseFloat(style.outlineWidth) && parseFloat(style.outlineOffset) >= 0
          ? ratio(style.outlineColor, el.parentElement) : null,
      };
    }
    return result;
  });
}
