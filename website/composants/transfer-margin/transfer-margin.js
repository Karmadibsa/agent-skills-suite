document.querySelectorAll('[data-transfer]').forEach((section) => {
  const slider = section.querySelector('input');
  const clock = (minute) => '18:' + String(minute).padStart(2, '0');
  function render() {
    const delay = slider.valueAsNumber;
    const margin = 16 - delay - 6;
    section.querySelector('[data-delay]').textContent = delay + ' min';
    slider.setAttribute('aria-valuetext', delay + ' min');
    for (const [selector, minute] of [['[data-arrival]', delay], ['[data-walk]', delay + 6]]) {
      const time = section.querySelector(selector);
      time.textContent = clock(minute);
      time.parentElement.style.setProperty('--stop', (100 * minute / 26) + '%');
    }
    section.querySelector('[role="status"]').textContent = margin === 0
      ? 'Aucune marge' : margin > 0 ? margin + '\u00a0min de marge' : 'Départ manqué de ' + (-margin) + '\u00a0min';
  }
  slider.addEventListener('input', render);
  render();
});
