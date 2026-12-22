document.querySelectorAll('[data-proof]').forEach((proof) => {
  const passes = proof.querySelectorAll('button[data-ink]');
  const describe = () => {
    const active = [...passes].filter((b) => b.getAttribute('aria-pressed') === 'true');
    proof.querySelector('[role="status"]').textContent = active.length === 2
      ? 'Le violet apparaît au croisement des deux encres.'
      : active.length ? 'Une seule passe en ' + active[0].textContent.toLowerCase() + '.'
        : 'Papier nu. Activez une encre pour imprimer.';
  };
  passes.forEach((button) => button.addEventListener('click', () => {
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    proof.querySelector('[data-pass="' + button.dataset.ink + '"]').style.opacity = on ? '1' : '0';
    describe();
  }));
});
