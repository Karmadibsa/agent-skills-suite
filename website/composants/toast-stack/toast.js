/* Pile de 3 notifications max avec pause au survol/focus et annulation. */
(() => {
  document.querySelectorAll('[data-toast-stack]').forEach((root) => {
    const stack = root.querySelector('[data-stack]');
    const triggers = [...root.querySelectorAll('[data-push]')];
    let paused = false;
    let items = [];
    let seq = 0;

    function syncOrder() {
      const n = items.length;
      items.forEach((it, i) => {
        it.el.dataset.idx = String(n - 1 - i);
      });
    }

    function remove(id) {
      const idx = items.findIndex((x) => x.id === id);
      if (idx === -1) return;
      clearTimeout(items[idx].timer);
      items[idx].el.remove();
      items.splice(idx, 1);
      syncOrder();
    }

    function schedule(item) {
      clearTimeout(item.timer);
      if (paused) return;
      item.timer = setTimeout(() => remove(item.id), 4500);
    }

    function push(msg) {
      const id = ++seq;
      if (items.length >= 3) remove(items[0].id);

      const box = document.createElement('div');
      box.className = 'ts-toast';
      box.innerHTML = `<span>${msg}</span><div class="ts-actions"><button type="button" class="ts-act">Annuler</button><button type="button" class="ts-close" aria-label="Fermer la notification">×</button></div>`;
      box.querySelector('.ts-act').addEventListener('click', () => {
        box.querySelector('span').textContent = `${msg} — annulé`;
        remove(id);
      });
      box.querySelector('.ts-close').addEventListener('click', () => remove(id));

      const item = { id, el: box, timer: null };
      items.push(item);
      stack.append(box);
      syncOrder();
      schedule(item);
    }

    stack.addEventListener('mouseenter', () => { paused = true; items.forEach((i) => clearTimeout(i.timer)); });
    stack.addEventListener('mouseleave', () => { paused = false; items.forEach(schedule); });
    stack.addEventListener('focusin', () => { paused = true; items.forEach((i) => clearTimeout(i.timer)); });
    stack.addEventListener('focusout', () => {
      if (!stack.contains(document.activeElement)) {
        paused = false;
        items.forEach(schedule);
      }
    });

    triggers.forEach((btn) => btn.addEventListener('click', () => push(btn.dataset.push)));
    push('Modification enregistrée');
  });
})();
