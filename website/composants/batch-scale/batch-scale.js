document.querySelectorAll('[data-batch]').forEach((batch) => {
  const count = batch.querySelector('[data-count]');
  const buttons = batch.querySelectorAll('[data-step]');
  const grams = new Intl.NumberFormat('fr-FR', { style: 'unit', unit: 'gram' });
  let n = Number(count.dataset.count);
  function paint() {
    count.textContent = n === 1 ? '1 pain' : n + ' pains';
    let total = 0;
    for (const cell of batch.querySelectorAll('[data-grams]')) {
      const weight = n * Number(cell.dataset.grams);
      cell.textContent = grams.format(weight);
      total += weight;
    }
    batch.querySelector('[role="status"]').textContent = count.textContent + ' pour ' + grams.format(total) + ' de pâte';
    buttons.forEach((b) => {
      const next = n + Number(b.dataset.step);
      b.setAttribute('aria-disabled', String(next < 1 || next > 24));
    });
  }
  buttons.forEach((b) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-disabled') === 'true') return;
    n += Number(b.dataset.step);
    paint();
  }));
  paint();
});
